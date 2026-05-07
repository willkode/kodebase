import { createClientFromRequest } from 'npm:@base44/sdk@0.8.27';

Deno.serve(async (req) => {
    try {
        const base44 = createClientFromRequest(req);
        const user = await base44.auth.me();

        if (!user) {
            return Response.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const { eventId, eventTitle, eventDate, userEmail } = await req.json();

        // Validate required fields
        if (!eventId || !eventTitle || !eventDate) {
            return Response.json({ error: 'eventId, eventTitle, and eventDate are required' }, { status: 400 });
        }

        // Validate date format
        const parsedDate = new Date(eventDate);
        if (isNaN(parsedDate.getTime())) {
            return Response.json({ error: 'Invalid eventDate format' }, { status: 400 });
        }

        // Only allow setting reminders for own email (security fix)
        const reminderEmail = user.email;

        // Check if reminder already exists
        const existing = await base44.entities.EventReminder.filter({
            event_id: eventId,
            user_email: reminderEmail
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
            event_title: String(eventTitle).slice(0, 200),
            event_date: eventDate,
            user_email: reminderEmail,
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