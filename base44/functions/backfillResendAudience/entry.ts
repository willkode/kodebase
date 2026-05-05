// Admin-only backfill: pushes all existing Users + NewsletterSubscribers into the Resend "KodeBase" audience.
// Safe to run multiple times.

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

    const stats = { users_processed: 0, subscribers_added: 0, resend_synced: 0, resend_failed: 0, errors: [] };

    // 1) Make sure every User has a NewsletterSubscriber row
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
    }

    // 2) Push every NewsletterSubscriber into Resend
    const allSubs = await base44.asServiceRole.entities.NewsletterSubscriber.list('-created_date', 10000);
    for (const sub of allSubs) {
      try {
        const email = String(sub.email).trim().toLowerCase();
        const unsubscribed = sub.status !== 'subscribed';
        const r = await upsertContact(email, sub.first_name, unsubscribed);
        if (r.ok) stats.resend_synced++;
        else {
          stats.resend_failed++;
          stats.errors.push({ email, status: r.status });
        }
      } catch (e) {
        stats.resend_failed++;
        stats.errors.push({ email: sub.email, error: e.message });
      }
    }

    return Response.json({ ok: true, stats });
  } catch (error) {
    console.error('backfillResendAudience error', error);
    return Response.json({ error: error.message }, { status: 500 });
  }
});