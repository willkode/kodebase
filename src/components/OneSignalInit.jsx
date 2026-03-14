import { useEffect } from 'react';

export default function OneSignalInit() {
  useEffect(() => {
    if (document.getElementById('onesignal-sdk')) return;

    const sdk = document.createElement('script');
    sdk.id = 'onesignal-sdk';
    sdk.src = 'https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.page.js';
    sdk.defer = true;
    document.head.appendChild(sdk);

    window.OneSignalDeferred = window.OneSignalDeferred || [];
    window.OneSignalDeferred.push(async function (OneSignal) {
      await OneSignal.init({
        appId: "adef2f40-e856-416d-832e-27a665deeae5",
        safari_web_id: "web.onesignal.auto.1150f274-be67-4412-813c-e6f1ba6adf3e",
        notifyButton: {
          enable: true,
        },
        serviceWorkerParam: { scope: '/' },
      });
    });
  }, []);

  return null;
}