import { createClientFromRequest } from 'npm:@base44/sdk@0.8.20';
import { Resend } from 'npm:resend';

const resend = new Resend(Deno.env.get("RESEND_API_KEY"));

Deno.serve(async (req) => {
    try {
        const base44 = createClientFromRequest(req);
        
        // Try to get authenticated user, but don't fail if not logged in
        let user = null;
        try {
            user = await base44.auth.me();
        } catch (e) {
            // User not authenticated - will check via service role for Admin-only emails
        }

        const { to, subject, html, body, from } = await req.json();

        if (!to || !subject || (!html && !body)) {
            return Response.json({ error: 'to, subject, and html (or body) are required' }, { status: 400 });
        }

        // Allow sending to admin, user's own email (if authenticated), or verified domains
        const allowedEmails = ['will@kodeagency.us'];
        const allowedDomains = ['kodebase.us', 'kodeagency.us'];
        const recipientDomain = to.split('@')[1];
        
        // Check if recipient is allowed
        const isAllowed = allowedEmails.includes(to) || 
                         allowedDomains.includes(recipientDomain) ||
                         (user && to === user.email);
        
        if (!isAllowed) {
            return Response.json({ error: 'Recipient not allowed' }, { status: 403 });
        }

        // Support both html and plain text body
        const emailPayload = {
            from: from || 'KodeBase <noreply@kodebase.us>',
            to: to,
            subject: String(subject).slice(0, 200),
        };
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