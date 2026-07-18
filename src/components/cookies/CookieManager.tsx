'use client';

import { CookieConsentBanner } from './CookieConsentBanner';
import { CookieSettingsModal } from './CookieSettingsModal';
import { GoogleAnalytics } from './GoogleAnalytics';

export function CookieManager() {
  return (
    <>
      <CookieConsentBanner />
      <CookieSettingsModal />
      <GoogleAnalytics />
    </>
  );
}