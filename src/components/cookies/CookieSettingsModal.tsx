'use client';

import { useState, useEffect } from 'react';
import { useCookieConsent } from '@/contexts/CookieConsentContext';
import { CookieConsent, COOKIE_CATEGORIES, CookieCategory } from '@/types/cookies';
import Link from 'next/link';
import { useLanguage } from '@/contexts/LanguageContext';

export function CookieSettingsModal() {
  const { 
    showSettings, 
    consent, 
    closeSettings, 
    updateConsent, 
    acceptAll, 
    rejectAll 
  } = useCookieConsent();
  
  const { language, t } = useLanguage();
  const langPrefix = language.toLowerCase();
  
  const [localConsent, setLocalConsent] = useState<CookieConsent>(consent);

  useEffect(() => {
    setLocalConsent(consent);
  }, [consent]);

  if (!showSettings) return null;

  const handleToggle = (category: CookieCategory) => {
    if (category === 'essential') return; // Essential cookies cannot be disabled
    
    setLocalConsent(prev => ({
      ...prev,
      [category]: !prev[category]
    }));
  };

  const handleSaveSettings = () => {
    updateConsent(localConsent);
  };

  const handleAcceptAll = () => {
    acceptAll();
  };

  const handleRejectAll = () => {
    rejectAll();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black bg-opacity-50 transition-opacity"
        onClick={closeSettings}
      />
      
      {/* Modal */}
      <div className="flex min-h-full items-center justify-center p-4">
        <div className="relative bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
          {/* Header */}
          <div className="px-6 py-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-900">
                {t('cookie.settings.title')}
              </h2>
              <button
                onClick={closeSettings}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <p className="text-gray-600 mt-2">
              {t('cookie.settings.intro')}
            </p>
          </div>

          {/* Content */}
          <div className="px-6 py-4">
            <div className="space-y-6">
              {Object.entries(COOKIE_CATEGORIES).map(([key, info]) => {
                const category = key as CookieCategory;
                const isEnabled = localConsent[category];
                const isRequired = info.required;

                return (
                  <div key={category} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-lg font-semibold text-gray-900">
                            {t(`cookie.cat.${category}.name`)}
                          </h3>
                          {isRequired && (
                            <span className="px-2 py-1 text-xs font-medium bg-gray-100 text-gray-700 rounded">
                              {t('cookie.settings.required')}
                            </span>
                          )}
                        </div>
                        <p className="text-gray-600 mb-3">
                          {t(`cookie.cat.${category}.desc`)}
                        </p>
                        <div className="text-sm text-gray-500">
                          <span className="font-medium">{t('cookie.settings.examples')} </span>
                          {t(`cookie.cat.${category}.examples`)}
                        </div>
                      </div>
                      
                      <div className="flex-shrink-0 ml-4">
                        <button
                          onClick={() => handleToggle(category)}
                          disabled={isRequired}
                          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 ${
                            isEnabled 
                              ? 'bg-brand-600' 
                              : 'bg-gray-300'
                          } ${
                            isRequired 
                              ? 'opacity-50 cursor-not-allowed' 
                              : 'cursor-pointer'
                          }`}
                        >
                          <span
                            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                              isEnabled ? 'translate-x-6' : 'translate-x-1'
                            }`}
                          />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Additional Info */}
            <div className="mt-6 p-4 bg-brand-50 rounded-lg">
              <h4 className="text-sm font-medium text-brand-900 mb-2">
                {t('cookie.settings.more_info')}
              </h4>
              <p className="text-sm text-brand-800">
                <Link href={`/${langPrefix}/cookies`} className="underline hover:no-underline">
                  {t('footer.legal.cookies')}
                </Link>
                {' · '}
                <Link href={`/${langPrefix}/privacy`} className="underline hover:no-underline">
                  {t('footer.legal.privacy')}
                </Link>
              </p>
            </div>
          </div>

          {/* Footer */}
          <div className="px-6 py-4 border-t border-gray-200 bg-gray-50">
            <div className="flex flex-col sm:flex-row gap-3 justify-end">
              <button
                onClick={handleRejectAll}
                className="px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium"
              >
                {t('cookie.reject_all')}
              </button>
              <button
                onClick={handleAcceptAll}
                className="px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium"
              >
                {t('cookie.accept_all')}
              </button>
              <button
                onClick={handleSaveSettings}
                className="px-6 py-2 bg-brand-600 text-white rounded-lg hover:bg-brand-700 transition-colors text-sm font-medium"
              >
                {t('cookie.settings.save')}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}