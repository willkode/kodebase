// This page serves the OneSignal Service Worker script
// Accessed via /OneSignalSDKWorker route to provide the service worker to browsers

export default function OneSignalSDKWorker() {
  const workerScript = `importScripts('https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js');`;
  
  // Return as text/javascript with proper headers
  return (
    <pre style={{ whiteSpace: 'pre-wrap', wordWrap: 'break-word' }}>
      {workerScript}
    </pre>
  );
}