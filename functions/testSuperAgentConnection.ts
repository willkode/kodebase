import { createClientFromRequest } from 'npm:@base44/sdk@0.8.20';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();

    if (!user || user.role !== 'admin') {
      return Response.json(
        { error: 'Unauthorized: Admin access required' },
        { status: 403 }
      );
    }

    const { baseUrl, agentId, apiKey } = await req.json();

    if (!baseUrl || !agentId || !apiKey) {
      return Response.json(
        { error: 'Missing required fields: baseUrl, agentId, apiKey' },
        { status: 400 }
      );
    }

    const url = `${baseUrl}/${agentId}/conversations`;
    const options = {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'api_key': apiKey
      }
    };

    console.log('[testSuperAgentConnection] Testing connection to:', url);

    const res = await fetch(url, options);
    const data = await res.json();

    if (!res.ok) {
      console.error('[testSuperAgentConnection] Connection failed:', res.status, data);
      return Response.json(
        {
          success: false,
          status: res.status,
          message: 'Connection failed',
          details: data
        },
        { status: res.status }
      );
    }

    console.log('[testSuperAgentConnection] Connection successful');
    return Response.json({
      success: true,
      status: res.status,
      message: 'Connection successful!',
      data
    });
  } catch (error) {
    console.error('[testSuperAgentConnection] Error:', error);
    return Response.json(
      {
        success: false,
        error: error.message,
        type: 'connection_error'
      },
      { status: 500 }
    );
  }
});