import { createClientFromRequest } from 'npm:@base44/sdk@0.8.20';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    
    if (!user) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { startTime, endTime, customerEmail, customerName, sessionType } = await req.json();
    
    if (!startTime || !endTime || !customerEmail || !customerName) {
      return Response.json({ error: 'Missing required parameters' }, { status: 400 });
    }

    // Get Google Calendar access
    const { accessToken } = await base44.asServiceRole.connectors.getConnection('googlecalendar');

    // Create calendar event
    const event = {
      summary: `Kode Session: ${customerName} (${sessionType})`,
      description: `Customer: ${customerName}\nEmail: ${customerEmail}\nSession Type: ${sessionType}`,
      start: { dateTime: startTime },
      end: { dateTime: endTime },
      attendees: [{ email: customerEmail }],
      conferenceData: {
        createRequest: {
          requestId: `kode-session-${Date.now()}`,
          conferenceSolutionKey: { type: 'hangoutsMeet' }
        }
      }
    };

    const response = await fetch('https://www.googleapis.com/calendar/v3/calendars/primary/events?conferenceDataVersion=1', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(event)
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`Google Calendar API error: ${error}`);
    }

    const createdEvent = await response.json();

    return Response.json({ 
      event_id: createdEvent.id,
      meeting_link: createdEvent.conferenceData?.entryPoints?.[0]?.uri,
      calendar_link: createdEvent.htmlLink
    });
  } catch (error) {
    console.error('Error:', error.message);
    return Response.json({ error: error.message }, { status: 500 });
  }
});