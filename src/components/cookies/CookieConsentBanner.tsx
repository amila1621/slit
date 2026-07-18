'use client';

import { useCookieConsent } from '@/contexts/CookieConsentContext';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function CookieConsentBanner() {
  const { showBanner, acceptAll, rejectAll, openSettings } = useCookieConsent();
  const pathname = usePathname();
  
  // Extract language from pathname
  const language = pathname.split('/')[1] || 'en';

  if (!showBanner) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 shadow-lg">
      <div className="container mx-auto max-w-7xl px-4 py-6">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
          {/* Content */}
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              We value your privacy
            </h3>
            <p className="text-gray-700 text-sm leading-relaxed">
              We use cookies to enhance your browsing experience, analyze site traffic, and provide personalized content. 
              Some cookies are essential for the site to function, while others help us improve our services.{' '}
              <Link 
                href={`/${language}/cookies`}
                className="text-blue-600 hover:text-blue-800 underline"
              >
                Learn more about our cookie policy
              </Link>
            </p>
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 lg:ml-6">
            <button
              onClick={openSettings}
              className="px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium"
            >
              Customize
            </button>
            <button
              onClick={rejectAll}
              className="px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium"
            >
              Reject All
            </button>
            <button
              onClick={acceptAll}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
            >
              Accept All
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}