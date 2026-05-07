import { createClientFromRequest } from 'npm:@base44/sdk@0.8.27';
import { Resend } from 'npm:resend';

const resend = new Resend(Deno.env.get("RESEND_API_KEY"));

Deno.serve(async (req) => {
    try {
        const base44 = createClientFromRequest(req);
        const user = await base44.auth.me();
        if (!user) {
            return Response.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const { to, subject, html, body, from } = await req.json();

        if (!to || !subject || (!html && !body)) {
            return Response.json({ error: 'to, subject, and html (or body) are required' }, { status: 400 });
        }

        // Allow sending to admin, user's own email, or verified domains
        const allowedEmails = ['will@kodeagency.us', 'iamwillkode@gmail.com'];
        const allowedDomains = ['kodebase.us', 'kodeagency.us'];
        const recipientDomain = to.split('@')[1];
        
        if (!allowedEmails.includes(to) && !allowedDomains.includes(recipientDomain)) {
            return Response.json({ error: 'Recipient not allowed' }, { status: 403 });
        }

        const emailPayload = {
            from: from || 'KodeBase <noreply@kodebase.us>',
            to: to,
            subject: String(subject).slice(0, 200),
        };

        // Mirror all admin notifications to personal inbox
        if (to === 'will@kodeagency.us') {
            emailPayload.bcc = 'iamwillkode@gmail.com';
        }
        
        if (html) {
            emailPayload.html = html;
        } else {
            emailPayload.html = body.replace(/\n/g, '<br>');
        }

        const { data, error } = await resend.emails.send(emailPayload);

        if (error) {
            return Response.json({ error: error.message }, { status: 400 });
        }

        return Response.json({ success: true, id: data.id });
    } catch (error) {
        return Response.json({ error: error.message }, { status: 500 });
    }
});