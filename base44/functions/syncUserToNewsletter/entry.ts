// Entity automation handler: when a User is created, ensure they're added to the NewsletterSubscriber list.
// The NewsletterSubscriber → Resend automation will handle the Resend sync.

import { createClientFromRequest } from 'npm:@base44/sdk@0.8.27';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    // Authenticated user calls this once after login; we read their identity server-side.
    const me = await base44.auth.me();
    if (!me?.email) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const email = String(me.email).trim().toLowerCase();
    const firstName = (me.full_name || '').split(' ')[0] || '';

    // Check existing
    const existing = await base44.asServiceRole.entities.NewsletterSubscriber.filter({ email });
    if (existing && existing.length > 0) {
      const sub = existing[0];
      if (sub.status !== 'subscribed') {
        await base44.asServiceRole.entities.NewsletterSubscriber.update(sub.id, {
          status: 'subscribed',
          subscribed_at: new Date().toISOString(),
          unsubscribed_at: null,
        });
        return Response.json({ ok: true, action: 'resubscribed' });
      }
      return Response.json({ ok: true, action: 'already_subscribed' });
    }

    await base44.asServiceRole.entities.NewsletterSubscriber.create({
      email,
      first_name: firstName.slice(0, 80),
      source: 'user_signup',
      status: 'subscribed',
      subscribed_at: new Date().toISOString(),
    });

    return Response.json({ ok: true, action: 'created' });
  } catch (error) {
    console.error('syncUserToNewsletter error', error);
    return Response.json({ error: error.message }, { status: 500 });
  }
});