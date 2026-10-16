import { Metadata } from 'next';
import { getLanguageFromCode, t } from '@/lib/i18n';
import { ContactForm } from '@/components/forms/ContactForm';
import { ContactInfo } from '@/components/layout/ContactInfo';
import { site } from '@/config/site';
import { localizedAlternates } from '@/lib/seo';

interface PageProps {
  params: Promise<{
    lang: string;
  }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { lang } = await params;
  const language = getLanguageFromCode(lang);
  
  return {
    alternates: localizedAlternates(lang, 'yhteystiedot'),
    title: t('nav.contact', language),
    description: t('contact.page.description', language),
  };
}

export default async function ContactPage({ params }: PageProps) {
  const { lang } = await params;
  const language = getLanguageFromCode(lang);

  return (
    <main className="flex min-h-screen flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-brand-50 to-brand-100 py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center">
            {/* Breadcrumb */}
            <nav className="text-sm text-gray-600 mb-8">
              <a href={`/${language.toLowerCase()}`} className="hover:text-brand-600">
                {t('nav.home', language)}
              </a>
              <span className="mx-2">/</span>
              <span className="text-gray-900">{t('nav.contact', language)}</span>
            </nav>

            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              {t('contact.hero.title', language)}
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-700 mb-8 max-w-4xl mx-auto">
              {t('contact.hero.subtitle', language)}
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {t('contact.main.title', language)}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t('contact.main.subtitle', language)}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div id="lomake" className="bg-gradient-to-br from-gray-50 to-white rounded-xl border border-gray-200 p-8 shadow-sm scroll-mt-24">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                {t('contact.form.title', language)}
              </h3>
              <ContactForm language={language} />
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              <ContactInfo language={language} />
              
              {/* Consultation Offer */}
              <div className="bg-gradient-to-br from-brand-50 to-brand-100 rounded-xl p-8 border border-brand-200">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-brand-600 rounded-lg flex items-center justify-center mr-4">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-brand-600">
                    {t('contact.consultation.title', language)}
                  </h3>
                </div>
                <p className="text-brand-800 mb-6 text-lg">
                  {t('contact.consultation.description', language)}
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <div className="w-2 h-2 rounded-full bg-brand-600 mt-2 mr-3 flex-shrink-0"></div>
                    <span className="text-brand-700">{t('contact.consultation.item1', language)}</span>
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 rounded-full bg-brand-600 mt-2 mr-3 flex-shrink-0"></div>
                    <span className="text-brand-700">{t('contact.consultation.item2', language)}</span>
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 rounded-full bg-brand-600 mt-2 mr-3 flex-shrink-0"></div>
                    <span className="text-brand-700">{t('contact.consultation.item3', language)}</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Contact Us Section */}
      <section className="py-20 px-8 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              {t('contact.why.title', language)}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t('contact.why.subtitle', language)}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-brand-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-brand-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">{t('contact.why.fast_response.title', language)}</h3>
              <p className="text-gray-600 text-sm">{t('contact.why.fast_response.desc', language)}</p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-brand-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-brand-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">{t('contact.why.no_pressure.title', language)}</h3>
              <p className="text-gray-600 text-sm">{t('contact.why.no_pressure.desc', language)}</p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-brand-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-brand-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C20.832 18.477 19.246 18 17.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">{t('contact.why.strategic.title', language)}</h3>
              <p className="text-gray-600 text-sm">{t('contact.why.strategic.desc', language)}</p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-brand-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-brand-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">{t('contact.why.partnership.title', language)}</h3>
              <p className="text-gray-600 text-sm">{t('contact.why.partnership.desc', language)}</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-8 bg-gradient-to-r from-brand-600 to-brand-800">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            {t('contact.cta.title', language)}
          </h2>
          <p className="text-xl text-brand-100 mb-8 max-w-2xl mx-auto">
            {t('contact.cta.subtitle', language)}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {/* Only real contact details from src/config/site.ts; otherwise point to the form above. */}
            {site.email ? (
              <a
                href={`mailto:${site.email}`}
                className="bg-white text-brand-600 font-semibold py-3 px-8 rounded-lg hover:bg-gray-100 transition-colors"
              >
                {t('contact.cta.email_button', language)}
              </a>
            ) : (
              <a
                href="#lomake"
                className="bg-white text-brand-600 font-semibold py-3 px-8 rounded-lg hover:bg-gray-100 transition-colors"
              >
                {t('contact.cta.form_button', language)}
              </a>
            )}
            {site.phone && (
              <a
                href={`tel:${site.phone.replace(/\s/g, '')}`}
                className="bg-brand-500 hover:bg-brand-400 text-white font-semibold py-3 px-8 rounded-lg transition-colors border-2 border-brand-400"
              >
                {t('contact.cta.phone_button', language)}
              </a>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}