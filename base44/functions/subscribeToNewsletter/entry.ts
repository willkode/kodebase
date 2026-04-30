import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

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
      return Response.json({ success: true, resubscribed: true });
    }

    await base44.asServiceRole.entities.NewsletterSubscriber.create({
      email: cleanEmail,
      first_name: String(first_name || '').slice(0, 80),
      source: String(source || 'popup').slice(0, 40),
      status: 'subscribed',
      subscribed_at: new Date().toISOString(),
    });

    return Response.json({ success: true });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});