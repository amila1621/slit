'use client';

import { useEffect } from 'react';
import Script from 'next/script';
import { useCookieConsent } from '@/contexts/CookieConsentContext';

const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? '';
// Skip GA entirely until a real measurement ID is configured (not the G-XXXXXXXXXX placeholder).
const GA_ENABLED = /^G-[A-Z0-9]+$/.test(GA_MEASUREMENT_ID) && !GA_MEASUREMENT_ID.includes('XXXX');

export function GoogleAnalytics() {
  const { consent, hasConsented } = useCookieConsent();

  useEffect(() => {
    if (GA_ENABLED && hasConsented && typeof window !== 'undefined' && window.gtag) {
      // Configure Google Analytics based on consent
      window.gtag('consent', 'update', {
        analytics_storage: consent.analytics ? 'granted' : 'denied',
        ad_storage: consent.marketing ? 'granted' : 'denied',
      });

      // Send page view if analytics consent is given
      if (consent.analytics) {
        window.gtag('config', GA_MEASUREMENT_ID, {
          page_title: document.title,
          page_location: window.location.href,
        });
      }
    }
  }, [consent, hasConsented]);

  // Don't load Google Analytics at all if user hasn't consented
  if (!GA_ENABLED || !hasConsented) {
    return null;
  }

  return (
    <>
      {/* Google Analytics Global Site Tag */}
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        strategy="afterInteractive"
      />
      <Script
        id="google-analytics"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            // Set default consent mode
            gtag('consent', 'default', {
              analytics_storage: '${consent.analytics ? 'granted' : 'denied'}',
              ad_storage: '${consent.marketing ? 'granted' : 'denied'}',
              wait_for_update: 500,
            });

            gtag('config', '${GA_MEASUREMENT_ID}', {
              anonymize_ip: true,
              allow_google_signals: ${consent.marketing},
              allow_ad_personalization_signals: ${consent.marketing}
            });
          `,
        }}
      />
    </>
  );
}

// Helper function to track events (only if consent given)
export function trackEvent(eventName: string, parameters?: Record<string, unknown>) {
  if (typeof window !== 'undefined' && window.gtag) {
    // Get current consent from localStorage
    const consentData = localStorage.getItem('connect_cookie_consent');
    if (consentData) {
      try {
        const { consent } = JSON.parse(consentData);
        if (consent.analytics) {
          window.gtag('event', eventName, parameters);
        }
      } catch (error) {
        console.error('Error checking analytics consent:', error);
      }
    }
  }
}