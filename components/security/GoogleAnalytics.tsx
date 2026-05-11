'use client';

import { useEffect, useState } from 'react';
import Script from 'next/script';
import { getCookie } from 'cookies-next';

type CookieConsent = {
  analytics?: boolean;
};

export default function GoogleAnalytics() {
  const measurementId = process.env.NEXT_PUBLIC_GA_ID;
  const [hasAnalyticsConsent, setHasAnalyticsConsent] = useState(false);

  useEffect(() => {
    const syncConsent = () => {
    const consent = getCookie('cookie_consent');
    if (!consent || typeof consent !== 'string') return;

    try {
      const parsed = JSON.parse(consent) as CookieConsent;
      setHasAnalyticsConsent(Boolean(parsed.analytics));
    } catch {
      setHasAnalyticsConsent(false);
    }
    };

    syncConsent();
    window.addEventListener('cookie-consent-updated', syncConsent);
    return () => window.removeEventListener('cookie-consent-updated', syncConsent);
  }, []);

  if (!measurementId || !hasAnalyticsConsent) return null;

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`} strategy="afterInteractive" />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${measurementId}', { anonymize_ip: true });
        `}
      </Script>
    </>
  );
}
