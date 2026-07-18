'use client';

import Link from 'next/link';
import { t } from '@/lib/i18n';
import { useCookieConsent } from '@/contexts/CookieConsentContext';
import type { Language } from '@/types/database';

interface FooterProps {
  language: Language;
}

export function Footer({ language }: FooterProps) {
  const currentYear = new Date().getFullYear();
  const langPrefix = language.toLowerCase();
  const { openSettings } = useCookieConsent();

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto max-w-7xl px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="mb-6">
              <h3 className="text-2xl font-bold text-white mb-2">Silt Digital</h3>
              <p className="text-gray-400 leading-relaxed">
                {t('footer.description', language)}
              </p>
            </div>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                </svg>
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z"/>
                </svg>
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.097.118.112.222.085.343-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.758-1.378l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.624 0 11.99-5.367 11.99-11.99C24.007 5.367 18.641.001.012.001z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-6">{t('footer.services', language)}</h4>
            <ul className="space-y-3">
              <li>
                <Link href={`/${langPrefix}/brandi`} className="text-gray-400 hover:text-white transition-colors">
                  {t('footer.services.branding', language)}
                </Link>
              </li>
              <li>
                <Link href={`/${langPrefix}/verkkosivut`} className="text-gray-400 hover:text-white transition-colors">
                  {t('footer.services.websites', language)}
                </Link>
              </li>
              <li>
                <Link href={`/${langPrefix}/digitaalinen-konsultointi`} className="text-gray-400 hover:text-white transition-colors">
                  {t('footer.services.consulting', language)}
                </Link>
              </li>
              <li>
                <Link href={`/${langPrefix}/metodimme`} className="text-gray-400 hover:text-white transition-colors">
                  {t('footer.services.method', language)}
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-6">{t('footer.company', language)}</h4>
            <ul className="space-y-3">
              <li>
                <Link href={`/${langPrefix}/tietoa`} className="text-gray-400 hover:text-white transition-colors">
                  {t('footer.company.about', language)}
                </Link>
              </li>
              <li>
                <Link href={`/${langPrefix}/tarinat`} className="text-gray-400 hover:text-white transition-colors">
                  {t('footer.company.stories', language)}
                </Link>
              </li>
              <li>
                <Link href={`/${langPrefix}/yhteystiedot`} className="text-gray-400 hover:text-white transition-colors">
                  {t('footer.company.contact', language)}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-6">{t('footer.contact.title', language)}</h4>
            <div className="space-y-4">
              <div>
                <p className="text-gray-400 mb-2">{t('footer.contact.email', language)}</p>
                <a href={`mailto:${t('contact.info.email', language)}`} className="text-white hover:text-blue-400 transition-colors">
                  {t('contact.info.email', language)}
                </a>
              </div>
              <div>
                <p className="text-gray-400 mb-2">{t('footer.contact.phone', language)}</p>
                <a href={`tel:${t('contact.info.phone', language)}`} className="text-white hover:text-blue-400 transition-colors">
                  {t('contact.info.phone', language)}
                </a>
              </div>
              <div>
                <p className="text-gray-400 mb-2">{t('footer.contact.location', language)}</p>
                <p className="text-white">
                  {t('contact.info.address', language)}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="max-w-md">
            <h4 className="text-lg font-semibold text-white mb-4">{t('footer.newsletter.title', language)}</h4>
            <p className="text-gray-400 mb-4">{t('footer.newsletter.description', language)}</p>
            <div className="flex">
              <input
                type="email"
                placeholder={t('footer.newsletter.placeholder', language)}
                className="flex-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded-l-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500"
              />
              <button className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-r-lg transition-colors">
                {t('footer.newsletter.subscribe', language)}
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="text-gray-400 text-sm">
            © {currentYear} Silt Digital. {t('footer.copyright', language)}
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-2 mt-4 md:mt-0">
            <Link href={`/${langPrefix}/privacy`} className="text-gray-400 hover:text-white text-sm transition-colors">
              {t('footer.legal.privacy', language)}
            </Link>
            <Link href={`/${langPrefix}/terms`} className="text-gray-400 hover:text-white text-sm transition-colors">
              {t('footer.legal.terms', language)}
            </Link>
            <Link href={`/${langPrefix}/cookies`} className="text-gray-400 hover:text-white text-sm transition-colors">
              {t('footer.legal.cookies', language)}
            </Link>
            <button 
              onClick={openSettings}
              className="text-gray-400 hover:text-white text-sm transition-colors"
            >
              {t('footer.legal.cookie_settings', language)}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}