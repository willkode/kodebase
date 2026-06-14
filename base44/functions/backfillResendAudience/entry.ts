// Admin-only backfill: pushes all existing Users + NewsletterSubscribers into the Resend "KodeBase" audience.
// Safe to run multiple times. Supports a `skip` param to resume from a given offset and a `mode` param.
// mode: 'all' (default) | 'subscribers_only' (skip the User → NewsletterSubscriber backfill)

import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

const RESEND_API_KEY = Deno.env.get('RESEND_API_KEY');
const AUDIENCE_ID = Deno.env.get('RESEND_KODEBASE_AUDIENCE_ID');

async function resendFetch(path, options = {}) {
  const res = await fetch(`https://api.resend.com${path}`, {
    ...options,
    headers: {
      'Authorization': `Bearer ${RESEND_API_KEY}`,
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
  });
  const text = await res.text();
  let body;
  try { body = text ? JSON.parse(text) : {}; } catch { body = { raw: text }; }
  return { ok: res.ok, status: res.status, body };
}

async function upsertContact(email, firstName, unsubscribed) {
  const createRes = await resendFetch(`/audiences/${AUDIENCE_ID}/contacts`, {
    method: 'POST',
    body: JSON.stringify({ email, first_name: firstName || '', unsubscribed: !!unsubscribed }),
  });
  if (createRes.ok) return { ok: true, action: 'created' };

  const updateRes = await resendFetch(`/audiences/${AUDIENCE_ID}/contacts/${encodeURIComponent(email)}`, {
    method: 'PATCH',
    body: JSON.stringify({ first_name: firstName || '', unsubscribed: !!unsubscribed }),
  });
  return { ok: updateRes.ok, action: 'updated', status: updateRes.status };
}

Deno.serve(async (req) => {
  try {
    if (!RESEND_API_KEY || !AUDIENCE_ID) {
      return Response.json({ error: 'Resend not configured' }, { status: 500 });
    }

    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    if (!user || user.role !== 'admin') {
      return Response.json({ error: 'Forbidden: Admin access required' }, { status: 403 });
    }

    let body = {};
    try { body = await req.json(); } catch {}
    const skip = Number(body.skip) || 0;
    const limit = Number(body.limit) || 100;
    const mode = body.mode || 'all';

    const stats = { users_processed: 0, subscribers_added: 0, resend_synced: 0, resend_failed: 0, errors: [], skip, limit, mode };

    // 1) Ensure every User has a NewsletterSubscriber row (skipped in subscribers_only mode)
    if (mode === 'all') {
      const allUsers = await base44.asServiceRole.entities.User.list('-created_date', 5000);
      for (const u of allUsers) {
        stats.users_processed++;
        if (!u.email) continue;
        const email = String(u.email).trim().toLowerCase();
        const existing = await base44.asServiceRole.entities.NewsletterSubscriber.filter({ email });
        if (!existing || existing.length === 0) {
          const firstName = (u.full_name || '').split(' ')[0] || '';
          await base44.asServiceRole.entities.NewsletterSubscriber.create({
            email,
            first_name: firstName.slice(0, 80),
            source: 'user_backfill',
            status: 'subscribed',
            subscribed_at: new Date().toISOString(),
          });
          stats.subscribers_added++;
        }
        // Pace entity operations to avoid platform rate limits
        await new Promise(res => setTimeout(res, 150));
      }
    }

    // 2) Push a batch of NewsletterSubscribers into Resend
    const allSubs = await base44.asServiceRole.entities.NewsletterSubscriber.list('-created_date', 10000);
    stats.total_subscribers = allSubs.length;
    const batch = allSubs.slice(skip, skip + limit);
    stats.batch_size = batch.length;

    for (const sub of batch) {
      try {
        const email = String(sub.email).trim().toLowerCase();
        const unsubscribed = sub.status !== 'subscribed';
        let r = await upsertContact(email, sub.first_name, unsubscribed);
        if (!r.ok && r.status === 429) {
          await new Promise(res => setTimeout(res, 2500));
          r = await upsertContact(email, sub.first_name, unsubscribed);
        }
        if (r.ok) stats.resend_synced++;
        else {
          stats.resend_failed++;
          stats.errors.push({ email, status: r.status });
        }
      } catch (e) {
        stats.resend_failed++;
        stats.errors.push({ email: sub.email, error: e.message });
      }
      // Throttle Resend calls — 600ms between calls
      await new Promise(res => setTimeout(res, 600));
    }

    stats.next_skip = skip + batch.length;
    stats.has_more = stats.next_skip < allSubs.length;

    return Response.json({ ok: true, stats });
  } catch (error) {
    console.error('backfillResendAudience error', error);
    return Response.json({ error: error.message }, { status: 500 });
  }
});