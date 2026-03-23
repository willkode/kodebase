Deno.serve(async (req) => {
  return new Response(
    `importScripts('https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js');`,
    {
      status: 200,
      headers: {
        'Content-Type': 'application/javascript',
        'Service-Worker-Allowed': '/',
      },
    }
  );
});