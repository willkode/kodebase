import { createClientFromRequest } from 'npm:@base44/sdk@0.8.4';
import { Resend } from 'npm:resend';

const resend = new Resend(Deno.env.get("RESEND_API_KEY"));

Deno.serve(async (req) => {
    try {
        const base44 = createClientFromRequest(req);
        const user = await base44.auth.me();

        if (!user) {
            return Response.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const { to, subject, html, from } = await req.json();

        // Validate required fields
        if (!to || !subject || !html) {
            return Response.json({ error: 'to, subject, and html are required' }, { status: 400 });
        }

        // Rate limiting check - max 10 emails per hour per user
        // Note: This is a simple check, production should use Redis or similar
        const rateLimitKey = `email_rate_${user.id}`;
        // TODO: Implement proper rate limiting with external store

        // Only allow sending to verified domains or user's own email
        const allowedDomains = ['kodebase.us'];
        const recipientDomain = to.split('@')[1];
        
        if (to !== user.email && !allowedDomains.includes(recipientDomain)) {
            return Response.json({ error: 'You can only send emails to your own address or verified domains' }, { status: 403 });
        }

        const { data, error } = await resend.emails.send({
            from: from || 'KodeBase <noreply@kodebase.us>',
            to: to,
            subject: String(subject).slice(0, 200),
            html: html,
        });

        if (error) {
            return Response.json({ error: error.message }, { status: 400 });
        }

        return Response.json({ success: true, id: data.id });
    } catch (error) {
        return Response.json({ error: error.message }, { status: 500 });
    }
});