import { Metadata } from 'next';
import { getLanguageFromCode, t } from '@/lib/i18n';
import { serviceCategories, getServicePackagesByCategory } from '@/data/servicePackages';
import { ServiceCategorySection } from '@/components/services/ServiceCategorySection';
import { ServiceIcon } from '@/components/ui/ServiceIcon';
import Link from 'next/link';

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
    title: t('websites.meta.title', language),
    description: t('websites.meta.description', language),
  };
}

export default async function WebsiteDevelopmentPage({ params }: PageProps) {
  const { lang } = await params;
  const language = getLanguageFromCode(lang);

  const category = serviceCategories.find(cat => cat.id === 'website-development')!;
  const packages = getServicePackagesByCategory('website-development');

  return (
    <main className="flex min-h-screen flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-brand-50 to-brand-100 py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center">
            <nav className="flex items-center justify-center text-sm text-gray-600 mb-6">
              <Link href={`/${language.toLowerCase()}`} className="hover:text-brand-600">
                {t('nav.home', language)}
              </Link>
              <span className="mx-2">/</span>
              <span className="text-gray-900">{t('websites.hero.title', language)}</span>
            </nav>

            <div className="flex items-center justify-center mb-6">
              <div className="mr-4 text-brand-600">
                <ServiceIcon iconSvg={category.icon} className="w-16 h-16" />
              </div>
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900">
                {t('websites.hero.title', language)}
              </h1>
            </div>
            
            <p className="text-xl md:text-2xl text-gray-700 mb-8 max-w-4xl mx-auto">
              {t('websites.hero.subtitle', language)}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href={`/${language.toLowerCase()}/verkkosivut`}
                className="bg-brand-600 hover:bg-brand-700 text-white font-semibold py-3 px-8 rounded-lg transition-colors"
              >
                {t('websites.hero.cta.packages', language)}
              </Link>
              <Link
                href={`/${language.toLowerCase()}/yhteystiedot?service=website`}
                className="border border-brand-600 text-brand-600 hover:bg-brand-50 font-semibold py-3 px-8 rounded-lg transition-colors"
              >
                {t('websites.hero.cta.quote', language)}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Our Website Development */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              {t('websites.why.title', language)}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t('websites.why.subtitle', language)}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-brand-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-brand-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">{t('websites.features.story.title', language)}</h3>
              <p className="text-gray-600">{t('websites.features.story.desc', language)}</p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-brand-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-brand-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">{t('websites.features.quality.title', language)}</h3>
              <p className="text-gray-600">{t('websites.features.quality.desc', language)}</p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-brand-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-brand-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">{t('websites.features.technical.title', language)}</h3>
              <p className="text-gray-600">{t('websites.features.technical.desc', language)}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Website Packages */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="container mx-auto max-w-7xl">
          <ServiceCategorySection
            category={category}
            packages={packages}
            language={language}
            showAll={true}
          />
        </div>
      </section>

      {/* Technical Excellence */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              {t('websites.technical.title', language)}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t('websites.technical.subtitle', language)}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">{t('websites.technical.stack.title', language)}</h3>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-brand-500 mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-gray-700">{t('websites.technical.stack.nextjs', language)}</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-brand-500 mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-gray-700">{t('websites.technical.stack.typescript', language)}</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-brand-500 mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-gray-700">{t('websites.technical.stack.responsive', language)}</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-brand-500 mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-gray-700">{t('websites.technical.stack.seo', language)}</span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">{t('websites.technical.security.title', language)}</h3>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-brand-500 mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-gray-700">{t('websites.technical.security.ssl', language)}</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-brand-500 mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-gray-700">{t('websites.technical.security.optimization', language)}</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-brand-500 mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-gray-700">{t('websites.technical.security.updates', language)}</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-brand-500 mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-gray-700">{t('websites.technical.security.uptime', language)}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-gray-900 text-white py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            {t('websites.cta.title', language)}
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            {t('websites.cta.subtitle', language)}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href={`/${language.toLowerCase()}/yhteystiedot?service=website`}
              className="bg-brand-600 hover:bg-brand-700 text-white font-semibold py-3 px-8 rounded-lg transition-colors"
            >
              {t('websites.cta.start', language)}
            </Link>
            <Link
              href={`/${language.toLowerCase()}/verkkosivut`}
              className="border border-white text-white hover:bg-white hover:text-gray-900 font-semibold py-3 px-8 rounded-lg transition-colors"
            >
              {t('websites.cta.compare', language)}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}