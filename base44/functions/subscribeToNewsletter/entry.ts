import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

const RESEND_API_KEY = Deno.env.get('RESEND_API_KEY');
const AUDIENCE_ID = Deno.env.get('RESEND_KODEBASE_AUDIENCE_ID');

async function pushToResend(email, firstName, unsubscribed) {
  if (!RESEND_API_KEY || !AUDIENCE_ID) return;
  try {
    const createRes = await fetch(`https://api.resend.com/audiences/${AUDIENCE_ID}/contacts`, {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, first_name: firstName || '', unsubscribed: !!unsubscribed }),
    });
    if (createRes.ok) return;
    await fetch(`https://api.resend.com/audiences/${AUDIENCE_ID}/contacts/${encodeURIComponent(email)}`, {
      method: 'PATCH',
      headers: { 'Authorization': `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ first_name: firstName || '', unsubscribed: !!unsubscribed }),
    });
  } catch (e) {
    console.error('Resend push failed', e);
  }
}

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const { email, first_name, source } = await req.json();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      return Response.json({ error: 'Valid email is required' }, { status: 400 });
    }

    const cleanEmail = String(email).trim().toLowerCase();

    // Check if already subscribed
    const existing = await base44.asServiceRole.entities.NewsletterSubscriber.filter({ email: cleanEmail });
    if (existing && existing.length > 0) {
      const sub = existing[0];
      if (sub.status === 'subscribed') {
        return Response.json({ success: true, already_subscribed: true });
      }
      // Re-subscribe
      await base44.asServiceRole.entities.NewsletterSubscriber.update(sub.id, {
        status: 'subscribed',
        subscribed_at: new Date().toISOString(),
        unsubscribed_at: null,
      });
      await pushToResend(cleanEmail, sub.first_name, false);
      return Response.json({ success: true, resubscribed: true });
    }

    const cleanFirstName = String(first_name || '').slice(0, 80);
    await base44.asServiceRole.entities.NewsletterSubscriber.create({
      email: cleanEmail,
      first_name: cleanFirstName,
      source: String(source || 'popup').slice(0, 40),
      status: 'subscribed',
      subscribed_at: new Date().toISOString(),
    });
    await pushToResend(cleanEmail, cleanFirstName, false);

    return Response.json({ success: true });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});