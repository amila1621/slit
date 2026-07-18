'use client';

import { Language } from '@/types/database';
import { t } from '@/lib/i18n';

interface ContactInfoProps {
  language: Language;
}

export function ContactInfo({ language }: ContactInfoProps) {
  return (
    <div className="space-y-8">
      {/* Contact Information */}
      <div className="bg-gradient-to-br from-gray-50 to-white rounded-xl border border-gray-200 p-8 shadow-sm">
        <h3 className="text-2xl font-bold text-gray-900 mb-6">
          {t('contact.info.title', language)}
        </h3>
        
        <div className="space-y-6">
          <div className="flex items-start">
            <div className="flex-shrink-0">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
            </div>
            <div className="ml-4">
              <h4 className="text-lg font-semibold text-gray-900">Email</h4>
              <p className="text-gray-600">
                <a href={`mailto:${t('contact.info.email', language)}`} className="hover:text-blue-600 transition-colors">
                  {t('contact.info.email', language)}
                </a>
              </p>
            </div>
          </div>

          <div className="flex items-start">
            <div className="flex-shrink-0">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
            </div>
            <div className="ml-4">
              <h4 className="text-lg font-semibold text-gray-900">
                {t('form.phone', language)}
              </h4>
              <p className="text-gray-600">
                <a href={`tel:${t('contact.info.phone', language)}`} className="hover:text-blue-600 transition-colors">
                  {t('contact.info.phone', language)}
                </a>
              </p>
            </div>
          </div>

          <div className="flex items-start">
            <div className="flex-shrink-0">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
            </div>
            <div className="ml-4">
              <h4 className="text-lg font-semibold text-gray-900">Location</h4>
              <p className="text-gray-600">{t('contact.info.address', language)}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Business Hours */}
      <div className="bg-gradient-to-br from-gray-50 to-white rounded-xl border border-gray-200 p-8 shadow-sm">
        <div className="flex items-center mb-6">
          <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mr-4">
            <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 className="text-2xl font-bold text-gray-900">
            {t('contact.hours.title', language) || 'Business Hours'}
          </h3>
        </div>
        
        <div className="space-y-4">
          <div className="flex justify-between items-center py-2 border-b border-gray-100">
            <span className="text-gray-600 font-medium">
              {t('contact.hours.weekdays', language) || 'Monday - Friday'}
            </span>
            <span className="text-gray-900 font-bold">9:00 - 17:00</span>
          </div>
          <div className="flex justify-between items-center py-2">
            <span className="text-gray-600 font-medium">
              {t('contact.hours.weekend', language) || 'Weekend'}
            </span>
            <span className="text-gray-900 font-bold">
              {t('contact.hours.closed', language) || 'Closed'}
            </span>
          </div>
        </div>
        
        <div className="mt-6 pt-6 border-t border-gray-200">
          <p className="text-gray-600">
            {t('contact.hours.note', language) || 'We typically respond to emails within 24 hours during business days.'}
          </p>
        </div>
      </div>

      {/* Response Time */}
      <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl border border-green-200 p-8 shadow-sm">
        <div className="flex items-start">
          <div className="flex-shrink-0">
            <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
          </div>
          <div className="ml-4">
            <h3 className="text-2xl font-bold text-green-900 mb-3">
              {t('contact.response.title', language) || 'Quick Response'}
            </h3>
            <p className="text-green-800 text-lg">
              {t('contact.response.description', language) || 'We aim to respond to all inquiries within 24 hours. For urgent matters, please call us directly.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}