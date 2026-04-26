import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

// Creates a Google Calendar event with a Meet link, invites the buyer,
// and stores an OnboardingBooking record.
//
// Payload: { service_order_id, start_time (ISO), end_time (ISO), notes? }
// Response: { booking, meet_link }

function safeParseJSON(s) { try { return JSON.parse(s || '{}'); } catch (_e) { return {}; } }

Deno.serve(async (req) => {
    try {
        const base44 = createClientFromRequest(req);
        const user = await base44.auth.me();
        if (!user) return Response.json({ error: 'Unauthorized' }, { status: 401 });

        const { service_order_id, start_time, end_time, notes } = await req.json();
        if (!service_order_id || !start_time || !end_time) {
            return Response.json({ error: 'service_order_id, start_time, end_time are required' }, { status: 400 });
        }

        const orders = await base44.asServiceRole.entities.ServiceOrder.filter({ id: service_order_id });
        const order = orders[0];
        if (!order) return Response.json({ error: 'Order not found' }, { status: 404 });
        const buyerEmail = (order.email || '').toLowerCase();
        if (user.role !== 'admin' && buyerEmail !== (user.email || '').toLowerCase()) {
            return Response.json({ error: 'Forbidden' }, { status: 403 });
        }
        if (order.payment_status !== 'paid') {
            return Response.json({ error: 'Order is not paid' }, { status: 403 });
        }
        const meta = safeParseJSON(order.notes);
        const isSetup = meta?.mode === 'setup' || /done-?for-?you setup/i.test(order.package_name || '');
        if (!isSetup) {
            return Response.json({ error: 'This order is not a Done-For-You setup' }, { status: 400 });
        }

        const startMs = new Date(start_time).getTime();
        const endMs = new Date(end_time).getTime();
        if (!Number.isFinite(startMs) || !Number.isFinite(endMs) || endMs <= startMs) {
            return Response.json({ error: 'Invalid times' }, { status: 400 });
        }
        if (startMs < Date.now()) {
            return Response.json({ error: 'Cannot book a time in the past' }, { status: 400 });
        }

        // Prevent duplicate booking for the same order.
        const existingForOrder = await base44.asServiceRole.entities.OnboardingBooking.filter({
            service_order_id,
            status: 'confirmed',
        });
        if (existingForOrder.length > 0) {
            return Response.json({ error: 'You already have an onboarding call booked for this order. Reply to the confirmation email if you need to reschedule.' }, { status: 409 });
        }

        // Last-mile conflict check against the calendar.
        const { accessToken } = await base44.asServiceRole.connectors.getConnection('googlecalendar');
        const fbRes = await fetch('https://www.googleapis.com/calendar/v3/freeBusy', {
            method: 'POST',
            headers: { Authorization: `Bearer ${accessToken}`, 'Content-Type': 'application/json' },
            body: JSON.stringify({
                timeMin: new Date(startMs).toISOString(),
                timeMax: new Date(endMs).toISOString(),
                timeZone: 'UTC',
                items: [{ id: 'primary' }],
            }),
        });
        const fbJson = await fbRes.json();
        if (!fbRes.ok) {
            console.error('freeBusy error:', JSON.stringify(fbJson));
            return Response.json({ error: 'Calendar lookup failed' }, { status: 502 });
        }
        if ((fbJson.calendars?.primary?.busy || []).length > 0) {
            return Response.json({ error: 'That time was just taken — please pick another slot.' }, { status: 409 });
        }

        // Create the calendar event with Google Meet.
        const summary = `KodeBase Onboarding — ${order.package_name || 'Done-For-You Setup'}`;
        const description = [
            `Done-For-You setup onboarding call with ${order.full_name || buyerEmail}.`,
            `Package: ${order.package_name || ''}`,
            `Order ID: ${order.id}`,
            notes ? `\nNotes from buyer:\n${notes}` : '',
        ].filter(Boolean).join('\n');

        const eventBody = {
            summary,
            description,
            start: { dateTime: new Date(startMs).toISOString() },
            end: { dateTime: new Date(endMs).toISOString() },
            attendees: [{ email: buyerEmail }],
            conferenceData: {
                createRequest: {
                    requestId: `onboarding-${order.id}-${Date.now()}`,
                    conferenceSolutionKey: { type: 'hangoutsMeet' },
                },
            },
        };

        const evRes = await fetch(
            'https://www.googleapis.com/calendar/v3/calendars/primary/events?conferenceDataVersion=1&sendUpdates=all',
            {
                method: 'POST',
                headers: { Authorization: `Bearer ${accessToken}`, 'Content-Type': 'application/json' },
                body: JSON.stringify(eventBody),
            }
        );
        const evJson = await evRes.json();
        if (!evRes.ok) {
            console.error('calendar event create failed:', JSON.stringify(evJson));
            return Response.json({ error: evJson.error?.message || 'Could not create calendar event' }, { status: 502 });
        }

        const meetLink = evJson.hangoutLink
            || evJson.conferenceData?.entryPoints?.find((p) => p.entryPointType === 'video')?.uri
            || '';

        const booking = await base44.asServiceRole.entities.OnboardingBooking.create({
            service_order_id,
            package_name: order.package_name || '',
            full_name: order.full_name || '',
            email: buyerEmail,
            start_time: new Date(startMs).toISOString(),
            end_time: new Date(endMs).toISOString(),
            google_event_id: evJson.id || '',
            meet_link: meetLink,
            notes: notes || '',
            status: 'confirmed',
        });

        // Confirmation email to the buyer.
        try {
            const whenStr = new Date(startMs).toLocaleString('en-US', {
                timeZone: 'America/Chicago',
                weekday: 'long', month: 'long', day: 'numeric',
                hour: 'numeric', minute: '2-digit', timeZoneName: 'short',
            });
            await base44.asServiceRole.integrations.Core.SendEmail({
                to: buyerEmail,
                subject: `Onboarding Call Booked — ${order.package_name || 'Done-For-You Setup'}`,
                body: `Hi ${order.full_name || 'there'},\n\nYour onboarding call is booked for ${whenStr}.\n\n${meetLink ? `Google Meet link: ${meetLink}\n\n` : ''}You'll also see this on your calendar invite.\n\nIf you need to reschedule, just reply to this email.\n\nTalk soon,\nWill Kode\nKodeBase`,
            });
        } catch (emailErr) {
            console.error('booking confirmation email failed:', emailErr.message);
        }

        return Response.json({ booking, meet_link: meetLink });
    } catch (error) {
        console.error('createOnboardingBooking error:', error.message);
        return Response.json({ error: error.message }, { status: 500 });
    }
});