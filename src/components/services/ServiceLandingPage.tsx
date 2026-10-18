import Link from 'next/link';
import { t } from '@/lib/i18n';
import { serviceCategories, getServicePackagesByCategory } from '@/data/servicePackages';
import { ServiceCategorySection } from '@/components/services/ServiceCategorySection';
import type { Language } from '@/types/database';

interface ServiceLandingPageProps {
  language: Language;
  /** Category id in src/data/servicePackages.ts */
  categoryId: string;
  /**
   * i18n key prefix. The page reads `${prefix}.hero.title`, `.hero.subtitle`, `.hero.cta`,
   * `.why.title`, `.why.{1-3}.title|desc`, `.faq.title`, `.faq.{1-4}.q|a`, `.cta.title` and `.cta.subtitle`.
   */
  keyPrefix: string;
  /** Value passed to the contact form as ?service= */
  contactService: string;
  /** Show a free-offer callout under the hero, read from `${prefix}.offer.badge|title|desc|cta`. */
  showOffer?: boolean;
}

const benefitIcons = [
  'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z',
  'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z',
  'M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z',
];

// Shared layout for a single-service page: hero, three benefits, packages, FAQ and a closing CTA.
export function ServiceLandingPage({ language, categoryId, keyPrefix, contactService, showOffer = false }: ServiceLandingPageProps) {
  const category = serviceCategories.find((cat) => cat.id === categoryId);
  if (!category) throw new Error(`Unknown service category: ${categoryId}`);

  const packages = getServicePackagesByCategory(categoryId);
  const langPrefix = language.toLowerCase();
  const contactHref = `/${langPrefix}/yhteystiedot?service=${contactService}`;
  const k = (key: string) => t(`${keyPrefix}.${key}`, language);

  return (
    <main className="flex min-h-screen flex-col">
      {/* Hero */}
      <section className="bg-gradient-to-br from-brand-50 to-brand-100 py-20 px-4">
        <div className="container mx-auto max-w-6xl text-center">
          <nav className="flex items-center justify-center text-sm text-gray-600 mb-6">
            <Link href={`/${langPrefix}`} className="hover:text-brand-600">
              {t('nav.home', language)}
            </Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900">{k('hero.title')}</span>
          </nav>

          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">{k('hero.title')}</h1>

          <p className="text-xl md:text-2xl text-gray-700 mb-8 max-w-4xl mx-auto">{k('hero.subtitle')}</p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href={contactHref}
              className="bg-brand-600 hover:bg-brand-700 text-white font-semibold py-3 px-8 rounded-lg transition-colors"
            >
              {k('hero.cta')}
            </Link>
            <a
              href="#paketit"
              className="border border-brand-600 text-brand-600 hover:bg-brand-50 font-semibold py-3 px-8 rounded-lg transition-colors"
            >
              {t('service.see_packages', language)}
            </a>
          </div>
        </div>
      </section>

      {/* Free offer */}
      {showOffer && (
        <section className="px-4 py-12 md:py-16 bg-white">
          <div className="container mx-auto max-w-5xl">
            <div className="flex flex-col md:flex-row items-center gap-6 md:gap-10 rounded-2xl border-2 border-brand-200 bg-brand-50 p-6 md:p-10 text-center md:text-left">
              <div className="w-16 h-16 md:w-20 md:h-20 shrink-0 bg-brand-600 rounded-2xl flex items-center justify-center">
                <svg className="w-8 h-8 md:w-10 md:h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <div className="flex-1">
                <span className="inline-block px-3 py-1 mb-3 bg-brand-600 text-white rounded-full text-xs font-semibold uppercase tracking-wide">
                  {k('offer.badge')}
                </span>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">{k('offer.title')}</h2>
                <p className="text-gray-700 leading-relaxed">{k('offer.desc')}</p>
              </div>
              <Link
                href={contactHref}
                className="shrink-0 bg-brand-600 hover:bg-brand-700 text-white font-semibold py-3 px-8 rounded-lg transition-colors"
              >
                {k('offer.cta')}
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Benefits */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">{k('why.title')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {benefitIcons.map((iconPath, index) => (
              <div key={index} className="text-center p-6">
                <div className="w-16 h-16 bg-brand-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-brand-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={iconPath} />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{k(`why.${index + 1}.title`)}</h3>
                <p className="text-gray-600">{k(`why.${index + 1}.desc`)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Packages */}
      <section id="paketit" className="py-16 px-4 bg-gray-50 scroll-mt-20">
        <div className="container mx-auto max-w-7xl">
          <ServiceCategorySection category={category} packages={packages} language={language} showAll={true} />
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-10 text-center">{k('faq.title')}</h2>
          <dl className="space-y-8">
            {[1, 2, 3, 4].map((n) => (
              <div key={n}>
                <dt className="text-lg font-semibold text-gray-900 mb-2">{k(`faq.${n}.q`)}</dt>
                <dd className="text-gray-700 leading-relaxed">{k(`faq.${n}.a`)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gray-900 text-white py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">{k('cta.title')}</h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">{k('cta.subtitle')}</p>
          <Link
            href={contactHref}
            className="inline-block bg-brand-600 hover:bg-brand-700 text-white font-semibold py-3 px-8 rounded-lg transition-colors"
          >
            {k('hero.cta')}
          </Link>
        </div>
      </section>
    </main>
  );
}
