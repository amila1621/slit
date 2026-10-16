'use client';

import { Language, ContentFields } from '@/types/database';
import { t } from '@/lib/i18n';
import { sanitizeHtml } from '@/lib/sanitize';
import Link from 'next/link';

interface ContentData {
  id: string;
  slug: string;
  title: string;
  data: string;
  language: string;
  status: string;
  publishedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
  type: {
    id: string;
    name: string;
    description: string | null;
  };
  author: {
    name: string;
  };
}

interface ServiceRendererProps {
  content: ContentData;
  data: ContentFields;
  language: Language;
}

export function ServiceRenderer({ content, data, language }: ServiceRendererProps) {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-brand-50 to-brand-100 py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              {content.title}
            </h1>
            
            {data.subtitle && (
              <p className="text-xl md:text-2xl text-gray-700 mb-8 max-w-3xl mx-auto">
                {data.subtitle}
              </p>
            )}
            
            {data.heroDescription && (
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                {data.heroDescription}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Service Overview */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          {data.overview && (
            <div className="mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                {data.overview.title || t('service.overview', language) || 'Service Overview'}
              </h2>
              <div 
                className="prose prose-lg max-w-none text-center"
                dangerouslySetInnerHTML={{ __html: sanitizeHtml(data.overview.content) }}
              />
            </div>
          )}

          {/* Features/Benefits */}
          {data.features && data.features.length > 0 && (
            <div className="mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
                {data.featuresTitle || t('service.features', language) || 'What We Offer'}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {data.features.map((feature, index) => (
                  <div key={index} className="bg-white rounded-lg shadow-lg p-6">
                    {feature.icon && (
                      <div className="w-12 h-12 bg-brand-100 rounded-lg flex items-center justify-center mb-4">
                        <div dangerouslySetInnerHTML={{ __html: sanitizeHtml(feature.icon) }} />
                      </div>
                    )}
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600">
                      {feature.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Process/Steps */}
          {data.process && data.process.length > 0 && (
            <div className="mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
                {data.processTitle || t('service.process', language) || 'Our Process'}
              </h2>
              <div className="space-y-8">
                {data.process.map((step, index) => (
                  <div key={index} className="flex items-start">
                    <div className="flex-shrink-0 w-12 h-12 bg-brand-600 text-white rounded-full flex items-center justify-center font-bold text-lg mr-6">
                      {index + 1}
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">
                        {step.title}
                      </h3>
                      <p className="text-gray-600">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Pricing */}
          {data.pricing && (
            <div className="mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
                {data.pricingTitle || t('service.pricing', language) || 'Pricing'}
              </h2>
              <div className="bg-brand-50 rounded-lg p-8 text-center">
                {data.pricing.type === 'custom' ? (
                  <div>
                    <h3 className="text-2xl font-bold text-brand-600 mb-4">
                      {t('service.custom_pricing', language) || 'Custom Pricing'}
                    </h3>
                    <p className="text-brand-800 mb-6">
                      {data.pricing.description}
                    </p>
                  </div>
                ) : (
                  <div>
                    <div className="text-4xl font-bold text-brand-600 mb-2">
                      {data.pricing.price}
                    </div>
                    <div className="text-brand-700 mb-4">
                      {data.pricing.period}
                    </div>
                    <p className="text-brand-800 mb-6">
                      {data.pricing.description}
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-gray-900 text-white py-16 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            {data.cta?.title || t('service.cta.title', language) || 'Ready to Get Started?'}
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            {data.cta?.description || t('service.cta.description', language) || 'Let\'s discuss how we can help transform your business.'}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href={`/${language.toLowerCase()}/yhteystiedot`}
              className="bg-brand-600 hover:bg-brand-700 text-white font-semibold py-3 px-8 rounded-lg transition-colors"
            >
              {t('service.cta.contact', language) || 'Contact Us'}
            </Link>
            {data.cta?.secondaryButton && (
              <Link
                href={data.cta.secondaryButton.link}
                className="border border-white text-white hover:bg-white hover:text-gray-900 font-semibold py-3 px-8 rounded-lg transition-colors"
              >
                {data.cta.secondaryButton.text}
              </Link>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}