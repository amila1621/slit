'use client';

import { useCookieConsent } from '@/contexts/CookieConsentContext';
import Link from 'next/link';
import { useLanguage } from '@/contexts/LanguageContext';

export function CookieConsentBanner() {
  const { showBanner, acceptAll, rejectAll, openSettings } = useCookieConsent();
  const { language, t } = useLanguage();
  const langPrefix = language.toLowerCase();

  if (!showBanner) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 shadow-lg">
      <div className="container mx-auto max-w-7xl px-4 py-6">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
          {/* Content */}
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              {t('cookie.banner.title')}
            </h3>
            <p className="text-gray-700 text-sm leading-relaxed">
              {t('cookie.banner.text')}{' '}
              <Link 
                href={`/${langPrefix}/cookies`}
                className="text-brand-600 hover:text-brand-800 underline"
              >
                {t('cookie.banner.learn_more')}
              </Link>
            </p>
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 lg:ml-6">
            <button
              onClick={openSettings}
              className="px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium"
            >
              {t('cookie.customize')}
            </button>
            <button
              onClick={rejectAll}
              className="px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium"
            >
              {t('cookie.reject_all')}
            </button>
            <button
              onClick={acceptAll}
              className="px-6 py-2 bg-brand-600 text-white rounded-lg hover:bg-brand-700 transition-colors text-sm font-medium"
            >
              {t('cookie.accept_all')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}