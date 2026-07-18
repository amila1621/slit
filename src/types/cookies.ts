export interface CookieConsent {
  essential: boolean;
  analytics: boolean;
  marketing: boolean;
  functional: boolean;
}

export interface ConsentData {
  consent: CookieConsent;
  timestamp: string;
  version: string;
  hasConsented: boolean;
}

export type CookieCategory = keyof CookieConsent;

export interface CookieInfo {
  name: string;
  description: string;
  required: boolean;
  examples: string[];
}

export const COOKIE_CATEGORIES: Record<CookieCategory, CookieInfo> = {
  essential: {
    name: 'Essential Cookies',
    description: 'These cookies are necessary for the website to function and cannot be switched off.',
    required: true,
    examples: ['Session management', 'Security', 'Language preferences']
  },
  analytics: {
    name: 'Analytics Cookies',
    description: 'These cookies help us understand how visitors interact with our website.',
    required: false,
    examples: ['Google Analytics', 'Page views', 'User behavior tracking']
  },
  marketing: {
    name: 'Marketing Cookies',
    description: 'These cookies are used to track visitors and show relevant advertisements.',
    required: false,
    examples: ['Social media tracking', 'Advertisement targeting', 'Conversion tracking']
  },
  functional: {
    name: 'Functional Cookies',
    description: 'These cookies enable enhanced functionality and personalization.',
    required: false,
    examples: ['Preference storage', 'Form pre-filling', 'Chat widgets']
  }
};

export const CONSENT_VERSION = '1.0';
export const CONSENT_KEY = 'connect_cookie_consent';