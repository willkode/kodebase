import { createClientFromRequest } from 'npm:@base44/sdk@0.8.20';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    
    if (!user) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { startDate, endDate, sessionMinutes } = await req.json();
    
    if (!startDate || !endDate || !sessionMinutes) {
      return Response.json({ error: 'Missing required parameters' }, { status: 400 });
    }

    // Get Google Calendar access
    const { accessToken } = await base44.asServiceRole.connectors.getConnection('googlecalendar');

    // Fetch events from Google Calendar
    const response = await fetch(`https://www.googleapis.com/calendar/v3/calendars/primary/events?timeMin=${startDate}&timeMax=${endDate}&singleEvents=true&orderBy=startTime`, {
      headers: { Authorization: `Bearer ${accessToken}` }
    });

    if (!response.ok) {
      throw new Error(`Google Calendar API error: ${response.statusText}`);
    }

    const { items: events = [] } = await response.json();

    // Parse busy times
    const busySlots = events
      .filter(e => !e.transparency || e.transparency !== 'transparent')
      .map(e => ({
        start: new Date(e.start.dateTime || e.start.date),
        end: new Date(e.end.dateTime || e.end.date)
      }));

    // Generate available slots (9am-3pm CST, Monday-Friday, 1-hour increments)
    const available = [];
    const current = new Date(startDate);
    const end = new Date(endDate);

    while (current < end) {
      const slotStart = new Date(current);
      const slotEnd = new Date(slotStart.getTime() + sessionMinutes * 60000);

      // Monday-Friday (1-5), 9am-3pm CST (15:00-21:00 UTC)
      if (slotStart.getUTCDay() >= 1 && slotStart.getUTCDay() <= 5 && 
          slotStart.getUTCHours() >= 15 && slotStart.getUTCHours() < 21) {
        
        // Check for conflicts
        const hasConflict = busySlots.some(busy => 
          (slotStart < busy.end && slotEnd > busy.start)
        );

        if (!hasConflict) {
          available.push({
            start: slotStart.toISOString(),
            end: slotEnd.toISOString(),
            display: slotStart.toLocaleString('en-US', { 
              month: 'short', 
              day: 'numeric', 
              hour: '2-digit', 
              minute: '2-digit',
              timeZone: 'America/Chicago'
            })
          });
        }
      }

      current.setUTCHours(current.getUTCHours() + 1);
    }

    return Response.json({ available });
  } catch (error) {
    console.error('Error:', error.message);
    return Response.json({ error: error.message }, { status: 500 });
  }
});