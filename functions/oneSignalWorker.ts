// Serves the OneSignal Service Worker script
// OneSignal requires this file to be accessible for push notification support

Deno.serve(async (req) => {
  const workerScript = `importScripts('https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js');`;

  return new Response(workerScript, {
    status: 200,
    headers: {
      'Content-Type': 'application/javascript',
      'Service-Worker-Allowed': '/',
      'Cache-Control': 'public, max-age=86400',
    },
  });
});