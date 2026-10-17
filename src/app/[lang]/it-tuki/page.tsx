import { Metadata } from 'next';
import { getLanguageFromCode, t } from '@/lib/i18n';
import { serviceCategories, getServicePackagesByCategory } from '@/data/servicePackages';
import { ServiceCategorySection } from '@/components/services/ServiceCategorySection';
import Link from 'next/link';
import { localizedAlternates } from '@/lib/seo';

interface PageProps {
  params: Promise<{
    lang: string;
  }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang } = await params;
  const language = getLanguageFromCode(lang);

  return {
    alternates: localizedAlternates(lang, 'it-tuki'),
    title: t('itpage.meta.title', language),
    description: t('itpage.meta.desc', language),
  };
}

export default async function ITSupportLandingPage({ params }: PageProps) {
  const { lang } = await params;
  const language = getLanguageFromCode(lang);
  const tx = (key: string) => t(`itpage.${key}`, language);

  const category = serviceCategories.find(cat => cat.id === 'it-infrastructure')!;
  const packages = getServicePackagesByCategory('it-infrastructure');

  return (
    <main className="flex min-h-screen flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-brand-600 via-brand-700 to-brand-800 text-white py-20 px-4 relative overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" fill="currentColor" viewBox="0 0 100 100">
            <defs>
              <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                <path d="M 10 0 L 0 0 0 10" fill="none" stroke="currentColor" strokeWidth="0.5"/>
              </pattern>
            </defs>
            <rect width="100" height="100" fill="url(#grid)" />
          </svg>
        </div>

        <div className="container mx-auto max-w-6xl relative z-10">
          <div className="text-center">
            {/* Trust Indicators */}
            <div className="inline-flex items-center bg-white/20 backdrop-blur-sm text-white px-6 py-2 rounded-full text-sm font-medium mb-6">
              <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
              </svg>
              {tx('hero.badge')}
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black mb-6 leading-tight">
              {tx('hero.title')}
            </h1>

            {/* Sub-headline */}
            <p className="text-xl md:text-2xl mb-8 text-brand-100 max-w-4xl mx-auto leading-relaxed">
              {tx('hero.subtitle')}
            </p>

            {/* Primary CTA */}
            <div className="space-y-4">
              <Link
                href={`/${language.toLowerCase()}/yhteystiedot?service=it-support&source=tourism-landing`}
                className="inline-block bg-brand-300 hover:bg-brand-200 text-black font-black py-4 px-12 rounded-lg text-xl transition-all duration-200 transform hover:scale-105 shadow-2xl hover:shadow-3xl"
              >
                {tx('hero.cta')}
              </Link>
              <p className="text-brand-200 text-sm">
                {tx('note')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pain Points & Solutions Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
              {tx('pain.title')}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {tx('pain.subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <div className="flex items-start">
                <div className="w-12 h-12 bg-brand-100 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                  <svg className="w-6 h-6 text-brand-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{tx('pain.p1.title')}</h3>
                  <p className="text-gray-600 mb-4">{tx('pain.p1.problem')}</p>
                  <p className="text-brand-700 font-semibold">{tx('pain.p1.solution')}</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-lg">
              <div className="flex items-start">
                <div className="w-12 h-12 bg-brand-100 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                  <svg className="w-6 h-6 text-brand-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{tx('pain.p2.title')}</h3>
                  <p className="text-gray-600 mb-4">{tx('pain.p2.problem')}</p>
                  <p className="text-brand-700 font-semibold">{tx('pain.p2.solution')}</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-lg">
              <div className="flex items-start">
                <div className="w-12 h-12 bg-brand-100 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                  <svg className="w-6 h-6 text-brand-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{tx('pain.p3.title')}</h3>
                  <p className="text-gray-600 mb-4">{tx('pain.p3.problem')}</p>
                  <p className="text-brand-700 font-semibold">{tx('pain.p3.solution')}</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-lg">
              <div className="flex items-start">
                <div className="w-12 h-12 bg-brand-100 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                  <svg className="w-6 h-6 text-brand-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{tx('pain.p4.title')}</h3>
                  <p className="text-gray-600 mb-4">{tx('pain.p4.problem')}</p>
                  <p className="text-brand-700 font-semibold">{tx('pain.p4.solution')}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Offerings Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
              {tx('services.title')}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {tx('services.subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {/* Tourism Operations Technology */}
            <div className="bg-brand-50 p-6 rounded-lg">
              <div className="w-12 h-12 bg-brand-500 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-3">{tx('services.c1.title')}</h3>
              <ul className="text-sm text-gray-600 space-y-2">
                <li>• {tx('services.c1.i1')}</li>
                <li>• {tx('services.c1.i2')}</li>
                <li>• {tx('services.c1.i3')}</li>
                <li>• {tx('services.c1.i4')}</li>
                <li>• {tx('services.c1.i5')}</li>
              </ul>
            </div>

            {/* Core IT Infrastructure */}
            <div className="bg-brand-50 p-6 rounded-lg">
              <div className="w-12 h-12 bg-brand-500 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-3">{tx('services.c2.title')}</h3>
              <ul className="text-sm text-gray-600 space-y-2">
                <li>• {tx('services.c2.i1')}</li>
                <li>• {tx('services.c2.i2')}</li>
                <li>• {tx('services.c2.i3')}</li>
                <li>• {tx('services.c2.i4')}</li>
                <li>• {tx('services.c2.i5')}</li>
              </ul>
            </div>

            {/* Security & Compliance */}
            <div className="bg-brand-50 p-6 rounded-lg">
              <div className="w-12 h-12 bg-brand-600 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-3">{tx('services.c3.title')}</h3>
              <ul className="text-sm text-gray-600 space-y-2">
                <li>• {tx('services.c3.i1')}</li>
                <li>• {tx('services.c3.i2')}</li>
                <li>• {tx('services.c3.i3')}</li>
                <li>• {tx('services.c3.i4')}</li>
                <li>• {tx('services.c3.i5')}</li>
              </ul>
            </div>

            {/* Strategic Technology */}
            <div className="bg-brand-50 p-6 rounded-lg">
              <div className="w-12 h-12 bg-brand-500 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-3">{tx('services.c4.title')}</h3>
              <ul className="text-sm text-gray-600 space-y-2">
                <li>• {tx('services.c4.i1')}</li>
                <li>• {tx('services.c4.i2')}</li>
                <li>• {tx('services.c4.i3')}</li>
                <li>• {tx('services.c4.i4')}</li>
                <li>• {tx('services.c4.i5')}</li>
              </ul>
            </div>
          </div>

          <div className="text-center">
            <Link
              href={`/${language.toLowerCase()}/yhteystiedot?service=it-support&source=services`}
              className="inline-block bg-brand-600 hover:bg-brand-700 text-white font-bold py-3 px-8 rounded-lg transition-colors"
            >
              {tx('services.cta')}
            </Link>
          </div>
        </div>
      </section>

      {/* Unique Differentiators Section */}
      <section className="py-20 bg-brand-50">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
              {tx('why.title')}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-brand-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{tx('why.f1.title')}</h3>
              <p className="text-gray-600">{tx('why.f1.desc')}</p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-brand-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{tx('why.f2.title')}</h3>
              <p className="text-gray-600">{tx('why.f2.desc')}</p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-brand-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{tx('why.f3.title')}</h3>
              <p className="text-gray-600">{tx('why.f3.desc')}</p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-brand-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{tx('why.f4.title')}</h3>
              <p className="text-gray-600">{tx('why.f4.desc')}</p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-brand-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{tx('why.f5.title')}</h3>
              <p className="text-gray-600">{tx('why.f5.desc')}</p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-brand-400 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM21 5a2 2 0 00-2-2h-4a2 2 0 00-2 2v12a4 4 0 004 4 4 4 0 004-4V5z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{tx('why.f6.title')}</h3>
              <p className="text-gray-600">{tx('why.f6.desc')}</p>
            </div>
          </div>
        </div>
      </section>


      {/* Seasonal Readiness Section */}
      <section className="py-20 bg-gradient-to-br from-brand-600 via-brand-700 to-brand-800 text-white">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              {tx('season.title')}
            </h2>
            <p className="text-xl text-brand-100 max-w-3xl mx-auto">
              {tx('season.subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {/* Pre-Winter Preparation */}
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-lg">
              <div className="w-12 h-12 bg-brand-500 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-4">{tx('season.s1.title')}</h3>
              <ul className="text-brand-100 space-y-2 text-sm">
                <li>• {tx('season.s1.i1')}</li>
                <li>• {tx('season.s1.i2')}</li>
                <li>• {tx('season.s1.i3')}</li>
                <li>• {tx('season.s1.i4')}</li>
                <li>• {tx('season.s1.i5')}</li>
              </ul>
            </div>

            {/* High Season Support */}
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-lg">
              <div className="w-12 h-12 bg-brand-600 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-4">{tx('season.s2.title')}</h3>
              <ul className="text-brand-100 space-y-2 text-sm">
                <li>• {tx('season.s2.i1')}</li>
                <li>• {tx('season.s2.i2')}</li>
                <li>• {tx('season.s2.i3')}</li>
                <li>• {tx('season.s2.i4')}</li>
                <li>• {tx('season.s2.i5')}</li>
              </ul>
            </div>

            {/* Improvement Phase */}
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-lg">
              <div className="w-12 h-12 bg-brand-500 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-4">{tx('season.s3.title')}</h3>
              <ul className="text-brand-100 space-y-2 text-sm">
                <li>• {tx('season.s3.i1')}</li>
                <li>• {tx('season.s3.i2')}</li>
                <li>• {tx('season.s3.i3')}</li>
                <li>• {tx('season.s3.i4')}</li>
                <li>• {tx('season.s3.i5')}</li>
              </ul>
            </div>
          </div>

          <div className="text-center">
            <Link
              href={`/${language.toLowerCase()}/yhteystiedot?service=it-support&seasonal=true`}
              className="inline-block bg-brand-300 hover:bg-brand-200 text-black font-bold py-3 px-8 rounded-lg transition-colors"
            >
              {tx('season.cta')}
            </Link>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="packages" className="py-20 bg-gray-50">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
              {tx('pricing.title')}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {tx('pricing.subtitle')}
            </p>
          </div>
          
          <ServiceCategorySection
            category={category}
            packages={packages}
            language={language}
            showAll={true}
          />

          <div className="mt-12 text-center">
            <div className="bg-brand-50 p-8 rounded-lg max-w-4xl mx-auto">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">{tx('pricing.custom.title')}</h3>
              <p className="text-lg text-gray-600 mb-6">
                {tx('pricing.custom.desc')}
              </p>
              <Link
                href={`/${language.toLowerCase()}/yhteystiedot?service=it-support&package=custom`}
                className="inline-block bg-brand-600 hover:bg-brand-700 text-white font-bold py-3 px-8 rounded-lg transition-colors"
              >
                {tx('pricing.custom.cta')}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Primary Call-to-Action Section */}
      <section className="py-16 bg-brand-300">
        <div className="container mx-auto max-w-4xl px-4 text-center">
          <div className="bg-white rounded-lg p-8 shadow-2xl">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              {tx('cta.title')}
            </h2>
            
            <p className="text-lg text-gray-600 mb-6">
              {tx('cta.desc')}
            </p>
            
            <Link
              href={`/${language.toLowerCase()}/yhteystiedot?service=it-support&source=assessment`}
              className="inline-block bg-brand-600 hover:bg-brand-700 text-white font-black py-4 px-12 rounded-lg text-xl transition-all duration-200 transform hover:scale-105 shadow-lg"
            >
              {tx('cta.button')}
            </Link>
            
            <p className="text-sm text-gray-500 mt-4">
              {tx('note')}
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto max-w-4xl px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              {tx('faq.title')}
            </h2>
          </div>

          <div className="space-y-4">
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">{tx('faq.q1.q')}</h3>
              <p className="text-gray-600">{tx('faq.q1.a')}</p>
            </div>
            
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">{tx('faq.q2.q')}</h3>
              <p className="text-gray-600">{tx('faq.q2.a')}</p>
            </div>
            
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">{tx('faq.q3.q')}</h3>
              <p className="text-gray-600">{tx('faq.q3.a')}</p>
            </div>
            
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">{tx('faq.q4.q')}</h3>
              <p className="text-gray-600">{tx('faq.q4.a')}</p>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">{tx('faq.q5.q')}</h3>
              <p className="text-gray-600">{tx('faq.q5.a')}</p>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">{tx('faq.q6.q')}</h3>
              <p className="text-gray-600">{tx('faq.q6.a')}</p>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">{tx('faq.q7.q')}</h3>
              <p className="text-gray-600">{tx('faq.q7.a')}</p>
            </div>
          </div>
        </div>
      </section>

      

      {/* Final CTA Section */}
      <section className="py-20 bg-gradient-to-br from-brand-600 via-brand-700 to-brand-800 text-white">
        <div className="container mx-auto max-w-4xl px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            {tx('final.title')}
          </h2>
          <p className="text-xl text-brand-100 mb-8 max-w-2xl mx-auto">
            {tx('final.desc')}
          </p>
          
          <div className="space-y-4">
            <Link
              href={`/${language.toLowerCase()}/yhteystiedot?service=it-support&source=final-cta`}
              className="inline-block bg-brand-300 hover:bg-brand-200 text-black font-black py-4 px-12 rounded-lg text-xl transition-all duration-200 transform hover:scale-105 shadow-2xl"
            >
              {tx('final.button')}
            </Link>
            
            <p className="text-brand-200 text-sm">
              {tx('final.note')}
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}