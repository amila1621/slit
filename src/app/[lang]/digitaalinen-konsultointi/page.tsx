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
    title: t('consulting.meta.title', language),
    description: t('consulting.meta.description', language),
  };
}

export default async function DigitalConsultingPage({ params }: PageProps) {
  const { lang } = await params;
  const language = getLanguageFromCode(lang);

  const category = serviceCategories.find(cat => cat.id === 'digital-consulting')!;
  const packages = getServicePackagesByCategory('digital-consulting');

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
              <span className="text-gray-900">{t('consulting.hero.title', language)}</span>
            </nav>

            <div className="flex items-center justify-center mb-6">
              <div className="mr-4 text-brand-600">
                <ServiceIcon iconSvg={category.icon} className="w-16 h-16" />
              </div>
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900">
                {t('consulting.hero.title', language)}
              </h1>
            </div>
            
            <p className="text-xl md:text-2xl text-gray-700 mb-8 max-w-4xl mx-auto">
              {t('consulting.hero.subtitle', language)}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href={`/${language.toLowerCase()}/digitaalinen-konsultointi`}
                className="bg-brand-600 hover:bg-brand-700 text-white font-semibold py-3 px-8 rounded-lg transition-colors"
              >
                {t('consulting.hero.cta.packages', language)}
              </Link>
              <Link
                href={`/${language.toLowerCase()}/yhteystiedot?service=consulting`}
                className="border border-brand-600 text-brand-600 hover:bg-brand-50 font-semibold py-3 px-8 rounded-lg transition-colors"
              >
                {t('consulting.hero.cta.assessment', language)}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Why Digital Consulting */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              {t('consulting.why.title', language)}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t('consulting.why.subtitle', language)}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            <div className="text-center p-6 border border-gray-200 rounded-lg">
              <div className="w-16 h-16 bg-brand-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-brand-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">{t('consulting.benefits.planning.title', language)}</h3>
              <p className="text-gray-600">{t('consulting.benefits.planning.desc', language)}</p>
            </div>

            <div className="text-center p-6 border border-gray-200 rounded-lg">
              <div className="w-16 h-16 bg-brand-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-brand-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">{t('consulting.benefits.optimization.title', language)}</h3>
              <p className="text-gray-600">{t('consulting.benefits.optimization.desc', language)}</p>
            </div>

            <div className="text-center p-6 border border-gray-200 rounded-lg">
              <div className="w-16 h-16 bg-brand-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-brand-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">{t('consulting.benefits.advantage.title', language)}</h3>
              <p className="text-gray-600">{t('consulting.benefits.advantage.desc', language)}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Digital Consulting Packages */}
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

      {/* Our Consulting Approach */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              {t('consulting.approach.title', language)}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t('consulting.approach.subtitle', language)}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">{t('consulting.approach.different.title', language)}</h3>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-brand-500 mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-gray-700"><strong>{t('consulting.approach.market.title', language)}</strong> {t('consulting.approach.market.desc', language)}</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-brand-500 mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-gray-700"><strong>{t('consulting.approach.practical.title', language)}</strong> {t('consulting.approach.practical.desc', language)}</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-brand-500 mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-gray-700"><strong>{t('consulting.approach.longterm.title', language)}</strong> {t('consulting.approach.longterm.desc', language)}</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-brand-500 mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-gray-700"><strong>{t('consulting.approach.support.title', language)}</strong> {t('consulting.approach.support.desc', language)}</span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">{t('consulting.process.title', language)}</h3>
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold mr-4 mt-1">1</div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">{t('consulting.process.audit.title', language)}</h4>
                    <p className="text-gray-600 text-sm">{t('consulting.process.audit.desc', language)}</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold mr-4 mt-1">2</div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">{t('consulting.process.strategy.title', language)}</h4>
                    <p className="text-gray-600 text-sm">{t('consulting.process.strategy.desc', language)}</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold mr-4 mt-1">3</div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">{t('consulting.process.planning.title', language)}</h4>
                    <p className="text-gray-600 text-sm">{t('consulting.process.planning.desc', language)}</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold mr-4 mt-1">4</div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">{t('consulting.process.ongoing.title', language)}</h4>
                    <p className="text-gray-600 text-sm">{t('consulting.process.ongoing.desc', language)}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Common Digital Challenges */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              {t('consulting.challenges.title', language)}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t('consulting.challenges.subtitle', language)}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-4">{t('consulting.challenges.integration.title', language)}</h3>
              <p className="text-gray-600 mb-4">{t('consulting.challenges.integration.problem', language)}</p>
              <p className="text-brand-600 font-semibold">{t('consulting.challenges.integration.solution', language)}</p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-4">{t('consulting.challenges.skills.title', language)}</h3>
              <p className="text-gray-600 mb-4">{t('consulting.challenges.skills.problem', language)}</p>
              <p className="text-brand-600 font-semibold">{t('consulting.challenges.skills.solution', language)}</p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-4">{t('consulting.challenges.budget.title', language)}</h3>
              <p className="text-gray-600 mb-4">{t('consulting.challenges.budget.problem', language)}</p>
              <p className="text-brand-600 font-semibold">{t('consulting.challenges.budget.solution', language)}</p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-4">{t('consulting.challenges.compliance.title', language)}</h3>
              <p className="text-gray-600 mb-4">{t('consulting.challenges.compliance.problem', language)}</p>
              <p className="text-brand-600 font-semibold">{t('consulting.challenges.compliance.solution', language)}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-gray-900 text-white py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            {t('consulting.cta.title', language)}
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            {t('consulting.cta.subtitle', language)}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href={`/${language.toLowerCase()}/yhteystiedot?service=consulting`}
              className="bg-brand-600 hover:bg-brand-700 text-white font-semibold py-3 px-8 rounded-lg transition-colors"
            >
              {t('consulting.cta.start', language)}
            </Link>
            <Link
              href={`/${language.toLowerCase()}/digitaalinen-konsultointi`}
              className="border border-white text-white hover:bg-white hover:text-gray-900 font-semibold py-3 px-8 rounded-lg transition-colors"
            >
              {t('consulting.cta.compare', language)}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}