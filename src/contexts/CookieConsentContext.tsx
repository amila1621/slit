'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { CookieConsent, ConsentData, CONSENT_VERSION, CONSENT_KEY } from '@/types/cookies';

interface CookieConsentContextType {
  consent: CookieConsent;
  hasConsented: boolean;
  showBanner: boolean;
  showSettings: boolean;
  acceptAll: () => void;
  rejectAll: () => void;
  updateConsent: (consent: Partial<CookieConsent>) => void;
  openSettings: () => void;
  closeSettings: () => void;
  withdrawConsent: () => void;
}

const defaultConsent: CookieConsent = {
  essential: true,
  analytics: false,
  marketing: false,
  functional: false,
};

const CookieConsentContext = createContext<CookieConsentContextType | undefined>(undefined);

export function useCookieConsent() {
  const context = useContext(CookieConsentContext);
  if (context === undefined) {
    throw new Error('useCookieConsent must be used within a CookieConsentProvider');
  }
  return context;
}

interface CookieConsentProviderProps {
  children: React.ReactNode;
}

export function CookieConsentProvider({ children }: CookieConsentProviderProps) {
  const [consent, setConsent] = useState<CookieConsent>(defaultConsent);
  const [hasConsented, setHasConsented] = useState(false);
  const [showBanner, setShowBanner] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  // Load consent from localStorage on mount
  useEffect(() => {
    const savedConsent = localStorage.getItem(CONSENT_KEY);
    if (savedConsent) {
      try {
        const data: ConsentData = JSON.parse(savedConsent);
        // Check if the consent version matches current version
        if (data.version === CONSENT_VERSION) {
          setConsent(data.consent);
          setHasConsented(data.hasConsented);
          setShowBanner(false);
        } else {
          // Version mismatch, show banner again
          setShowBanner(true);
        }
      } catch (error) {
        console.error('Error parsing cookie consent:', error);
        setShowBanner(true);
      }
    } else {
      setShowBanner(true);
    }
  }, []);

  // Save consent to localStorage whenever it changes
  const saveConsent = (newConsent: CookieConsent, consented: boolean) => {
    const data: ConsentData = {
      consent: newConsent,
      timestamp: new Date().toISOString(),
      version: CONSENT_VERSION,
      hasConsented: consented,
    };
    localStorage.setItem(CONSENT_KEY, JSON.stringify(data));
    setConsent(newConsent);
    setHasConsented(consented);
    setShowBanner(false);
    setShowSettings(false);

    // Trigger Google Analytics based on consent
    updateGoogleAnalytics(newConsent.analytics);
  };

  const updateGoogleAnalytics = (analyticsConsent: boolean) => {
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('consent', 'update', {
        analytics_storage: analyticsConsent ? 'granted' : 'denied',
        ad_storage: analyticsConsent ? 'granted' : 'denied',
      });
    }
  };

  const acceptAll = () => {
    const allAccepted: CookieConsent = {
      essential: true,
      analytics: true,
      marketing: true,
      functional: true,
    };
    saveConsent(allAccepted, true);
  };

  const rejectAll = () => {
    const onlyEssential: CookieConsent = {
      essential: true,
      analytics: false,
      marketing: false,
      functional: false,
    };
    saveConsent(onlyEssential, true);
  };

  const updateConsent = (newConsent: Partial<CookieConsent>) => {
    const updatedConsent: CookieConsent = {
      ...consent,
      ...newConsent,
      essential: true, // Always keep essential cookies enabled
    };
    saveConsent(updatedConsent, true);
  };

  const openSettings = () => {
    setShowSettings(true);
  };

  const closeSettings = () => {
    setShowSettings(false);
  };

  const withdrawConsent = () => {
    localStorage.removeItem(CONSENT_KEY);
    setConsent(defaultConsent);
    setHasConsented(false);
    setShowBanner(true);
    setShowSettings(false);
    
    // Revoke Google Analytics consent
    updateGoogleAnalytics(false);
  };

  const value: CookieConsentContextType = {
    consent,
    hasConsented,
    showBanner,
    showSettings,
    acceptAll,
    rejectAll,
    updateConsent,
    openSettings,
    closeSettings,
    withdrawConsent,
  };

  return (
    <CookieConsentContext.Provider value={value}>
      {children}
    </CookieConsentContext.Provider>
  );
}

// Extend Window interface for TypeScript
declare global {
  interface Window {
    gtag: (...args: unknown[]) => void;
  }
}