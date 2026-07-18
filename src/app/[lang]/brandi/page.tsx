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
    title: t('brand.meta.title', language),
    description: t('brand.meta.description', language),
  };
}

export default async function BrandPositioningPage({ params }: PageProps) {
  const { lang } = await params;
  const language = getLanguageFromCode(lang);

  const category = serviceCategories.find(cat => cat.id === 'brand-positioning')!;
  const packages = getServicePackagesByCategory('brand-positioning');

  return (
    <main className="flex min-h-screen flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-orange-50 to-yellow-100 py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center">
            <nav className="flex items-center justify-center text-sm text-gray-600 mb-6">
              <Link href={`/${language.toLowerCase()}`} className="hover:text-blue-600">
                {t('brand.hero.breadcrumb.home', language)}
              </Link>
              <span className="mx-2">/</span>
              <span className="text-gray-900">{t('brand.hero.title', language)}</span>
            </nav>

            <div className="flex items-center justify-center mb-6">
              <div className="mr-4 text-orange-600">
                <ServiceIcon iconSvg={category.icon} className="w-16 h-16" />
              </div>
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900">
                {t('brand.hero.title', language)}
              </h1>
            </div>
            
            <p className="text-xl md:text-2xl text-gray-700 mb-8 max-w-4xl mx-auto">
              {t('brand.hero.subtitle', language)}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href={`/${language.toLowerCase()}/brandi`}
                className="bg-orange-600 hover:bg-orange-700 text-white font-semibold py-3 px-8 rounded-lg transition-colors"
              >
                {t('brand.hero.cta.packages', language)}
              </Link>
              <Link
                href={`/${language.toLowerCase()}/yhteystiedot?service=brand`}
                className="border border-orange-600 text-orange-600 hover:bg-orange-50 font-semibold py-3 px-8 rounded-lg transition-colors"
              >
                {t('brand.hero.cta.assessment', language)}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Why Brand Positioning Matters */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              {t('brand.why.title', language)}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t('brand.why.subtitle', language)}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">{t('brand.benefits.communication.title', language)}</h3>
              <p className="text-gray-600 text-sm">{t('brand.benefits.communication.desc', language)}</p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">{t('brand.benefits.differentiation.title', language)}</h3>
              <p className="text-gray-600 text-sm">{t('brand.benefits.differentiation.desc', language)}</p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">{t('brand.benefits.loyalty.title', language)}</h3>
              <p className="text-gray-600 text-sm">{t('brand.benefits.loyalty.desc', language)}</p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">{t('brand.benefits.growth.title', language)}</h3>
              <p className="text-gray-600 text-sm">{t('brand.benefits.growth.desc', language)}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Positioning Packages */}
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

      {/* The Finnish Advantage */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              {t('brand.advantage.title', language)}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t('brand.advantage.subtitle', language)}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">{t('brand.values.title', language)}</h3>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-green-500 mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-gray-700">{t('brand.values.reliability', language)}</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-green-500 mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-gray-700">{t('brand.values.quality', language)}</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-green-500 mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-gray-700">{t('brand.values.innovation', language)}</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-green-500 mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-gray-700">{t('brand.values.sustainability', language)}</span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">{t('brand.process.title', language)}</h3>
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-orange-600 text-white rounded-full flex items-center justify-center text-sm font-bold mr-4 mt-1">1</div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">{t('brand.process.discovery', language)}</h4>
                    <p className="text-gray-600 text-sm">{t('brand.process.discovery.desc', language)}</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-orange-600 text-white rounded-full flex items-center justify-center text-sm font-bold mr-4 mt-1">2</div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">{t('brand.process.analysis', language)}</h4>
                    <p className="text-gray-600 text-sm">{t('brand.process.analysis.desc', language)}</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-orange-600 text-white rounded-full flex items-center justify-center text-sm font-bold mr-4 mt-1">3</div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">{t('brand.process.definition', language)}</h4>
                    <p className="text-gray-600 text-sm">{t('brand.process.definition.desc', language)}</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-orange-600 text-white rounded-full flex items-center justify-center text-sm font-bold mr-4 mt-1">4</div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">{t('brand.process.implementation', language)}</h4>
                    <p className="text-gray-600 text-sm">{t('brand.process.implementation.desc', language)}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-gray-900 text-white py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            {t('brand.cta.title', language)}
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            {t('brand.cta.subtitle', language)}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href={`/${language.toLowerCase()}/yhteystiedot?service=brand`}
              className="bg-orange-600 hover:bg-orange-700 text-white font-semibold py-3 px-8 rounded-lg transition-colors"
            >
              {t('brand.cta.start', language)}
            </Link>
            <Link
              href={`/${language.toLowerCase()}/brandi`}
              className="border border-white text-white hover:bg-white hover:text-gray-900 font-semibold py-3 px-8 rounded-lg transition-colors"
            >
              {t('brand.cta.compare', language)}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}