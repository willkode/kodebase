import { createClientFromRequest } from 'npm:@base44/sdk@0.8.4';

Deno.serve(async (req) => {
    try {
        const base44 = createClientFromRequest(req);
        const user = await base44.auth.me();

        if (!user) {
            return Response.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const { eventId, eventTitle, eventDate, userEmail } = await req.json();

        // Check if reminder already exists
        const existing = await base44.entities.EventReminder.filter({
            event_id: eventId,
            user_email: userEmail || user.email
        });

        if (existing.length > 0) {
            return Response.json({ 
                success: true, 
                message: 'Reminder already set',
                reminder: existing[0]
            });
        }

        // Create new reminder
        const reminder = await base44.entities.EventReminder.create({
            event_id: eventId,
            event_title: eventTitle,
            event_date: eventDate,
            user_email: userEmail || user.email,
            day_before_sent: false,
            hour_before_sent: false,
            five_min_before_sent: false,
            live_sent: false
        });

        return Response.json({ 
            success: true, 
            message: 'Reminder set successfully',
            reminder 
        });
    } catch (error) {
        return Response.json({ error: error.message }, { status: 500 });
    }
});