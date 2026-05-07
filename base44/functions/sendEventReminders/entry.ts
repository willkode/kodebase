import { createClientFromRequest } from 'npm:@base44/sdk@0.8.27';
import { Resend } from 'npm:resend@4.0.0';

const resend = new Resend(Deno.env.get('RESEND_API_KEY'));

Deno.serve(async (req) => {
    try {
        const base44 = createClientFromRequest(req);
        const user = await base44.auth.me();
        if (user?.role !== 'admin') {
            return Response.json({ error: 'Forbidden: Admin access required' }, { status: 403 });
        }

        // Get all pending reminders
        const reminders = await base44.asServiceRole.entities.EventReminder.list();
        const now = new Date();
        const results = [];

        // Process reminders in parallel with concurrency limit
        const emailPromises = [];
        const maxConcurrent = 5;
        
        for (let i = 0; i < reminders.length; i += maxConcurrent) {
            const batch = reminders.slice(i, i + maxConcurrent);
            const batchPromises = batch.map(async (reminder) => {
                const eventDate = new Date(reminder.event_date);
                const timeDiff = eventDate - now;
                const dayInMs = 24 * 60 * 60 * 1000;
                const hourInMs = 60 * 60 * 1000;
                const fiveMinInMs = 5 * 60 * 1000;

                let updated = false;
                let emailSent = false;

                try {

            // Day before (22-26 hours before)
            if (!reminder.day_before_sent && timeDiff > 22 * hourInMs && timeDiff < 26 * hourInMs) {
                await resend.emails.send({
                    from: 'KodeBase <noreply@kodebase.us>',
                    to: reminder.user_email,
                    subject: `Reminder: ${reminder.event_title} Tomorrow!`,
                    html: `
                        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                            <h2 style="color: #ef4444;">📅 Event Reminder</h2>
                            <p>Hey there!</p>
                            <p>Just a friendly reminder that <strong>${reminder.event_title}</strong> is happening tomorrow!</p>
                            <p>Mark your calendar and we'll see you there.</p>
                            <p style="color: #666; font-size: 14px;">Event time: ${eventDate.toLocaleString()}</p>
                        </div>
                    `
                });
                
                await base44.asServiceRole.entities.EventReminder.update(reminder.id, {
                    day_before_sent: true
                });
                updated = true;
                emailSent = true;
            }

            // 1 hour before (55-65 min before)
            if (!reminder.hour_before_sent && timeDiff > 55 * 60 * 1000 && timeDiff < 65 * 60 * 1000) {
                await resend.emails.send({
                    from: 'KodeBase <noreply@kodebase.us>',
                    to: reminder.user_email,
                    subject: `Starting Soon: ${reminder.event_title}`,
                    html: `
                        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                            <h2 style="color: #ef4444;">⏰ Starting in 1 Hour!</h2>
                            <p>Get ready!</p>
                            <p><strong>${reminder.event_title}</strong> starts in about an hour.</p>
                            <p>Don't miss out - set up your workspace and get comfortable!</p>
                            <a href="https://kodebase.us" style="display: inline-block; background: #ef4444; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; margin-top: 16px;">Join Event</a>
                        </div>
                    `
                });
                
                await base44.asServiceRole.entities.EventReminder.update(reminder.id, {
                    hour_before_sent: true
                });
                updated = true;
                emailSent = true;
            }

            // 5 minutes before (4-6 min before)
            if (!reminder.five_min_before_sent && timeDiff > 4 * 60 * 1000 && timeDiff < 6 * 60 * 1000) {
                await resend.emails.send({
                    from: 'KodeBase <noreply@kodebase.us>',
                    to: reminder.user_email,
                    subject: `Starting NOW: ${reminder.event_title}`,
                    html: `
                        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                            <h2 style="color: #ef4444;">🔴 LIVE in 5 Minutes!</h2>
                            <p><strong>${reminder.event_title}</strong> is starting in just 5 minutes!</p>
                            <p>Click below to join now:</p>
                            <a href="https://kodebase.us" style="display: inline-block; background: #ef4444; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; margin-top: 16px; font-weight: bold;">JOIN NOW</a>
                        </div>
                    `
                });
                
                await base44.asServiceRole.entities.EventReminder.update(reminder.id, {
                    five_min_before_sent: true
                });
                updated = true;
                emailSent = true;
            }

            // Live (0-5 min after start)
            if (!reminder.live_sent && timeDiff < 0 && timeDiff > -5 * 60 * 1000) {
                await resend.emails.send({
                    from: 'KodeBase <noreply@kodebase.us>',
                    to: reminder.user_email,
                    subject: `🔴 LIVE NOW: ${reminder.event_title}`,
                    html: `
                        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                            <h2 style="color: #ef4444;">🔴 WE'RE LIVE!</h2>
                            <p><strong>${reminder.event_title}</strong> is live right now!</p>
                            <p>Don't miss a second - join us now:</p>
                            <a href="https://kodebase.us" style="display: inline-block; background: #ef4444; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; margin-top: 16px; font-weight: bold;">JOIN LIVE STREAM</a>
                        </div>
                    `
                });
                
                await base44.asServiceRole.entities.EventReminder.update(reminder.id, {
                    live_sent: true
                });
                updated = true;
                emailSent = true;
            }

                // Delete reminders for past events (more than 1 hour old)
                if (timeDiff < -hourInMs) {
                    await base44.asServiceRole.entities.EventReminder.delete(reminder.id);
                    return { 
                        action: 'deleted', 
                        reminder: reminder.id,
                        reason: 'Event passed'
                    };
                } else if (emailSent) {
                    return { 
                        action: 'sent', 
                        reminder: reminder.id,
                        email: reminder.user_email
                    };
                }
                return null;
                } catch (error) {
                    console.error(`Error processing reminder ${reminder.id}:`, error.message);
                    return { action: 'error', reminder: reminder.id, error: error.message };
                }
            });
            
            const batchResults = await Promise.all(batchPromises);
            results.push(...batchResults.filter(r => r !== null));
        }

        return Response.json({ 
            success: true,
            processed: reminders.length,
            results
        });
    } catch (error) {
        return Response.json({ error: error.message }, { status: 500 });
    }
});