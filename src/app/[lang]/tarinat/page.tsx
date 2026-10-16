import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { getLanguageFromCode, t } from '@/lib/i18n';
import { caseStudies, hasCaseStudies, localize } from '@/data/caseStudies';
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
    alternates: localizedAlternates(lang, 'tarinat'),
    title: t('stories.meta.title', language),
    description: t('stories.meta.description', language),
  };
}

export default async function SuccessStoriesPage({ params }: PageProps) {
  // Only real, published client projects are shown. With none yet, there is no page.
  if (!hasCaseStudies) notFound();

  const { lang } = await params;
  const language = getLanguageFromCode(lang);
  const langPrefix = language.toLowerCase();

  return (
    <main className="flex min-h-screen flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-brand-50 to-brand-100 py-20 px-4">
        <div className="container mx-auto max-w-6xl text-center">
          <nav className="flex items-center justify-center text-sm text-gray-600 mb-6">
            <Link href={`/${langPrefix}`} className="hover:text-brand-600">
              {t('nav.home', language)}
            </Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900">{t('nav.stories', language)}</span>
          </nav>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            {t('stories.title', language)}
          </h1>
          <p className="text-xl md:text-2xl text-gray-700 max-w-4xl mx-auto">
            {t('stories.subtitle', language)}
          </p>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto max-w-7xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {caseStudies.map((study) => (
            <article
              key={study.slug}
              className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden"
            >
              {study.image && (
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={study.image}
                    alt={study.company}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
              )}

              <div className="p-8 space-y-4">
                <div>
                  <p className="text-sm text-gray-600">
                    <span className="font-semibold">{study.company}</span> · {localize(study.industry, language)}
                  </p>
                  <h2 className="text-2xl font-bold text-gray-900 mt-2">
                    {localize(study.title, language)}
                  </h2>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">{t('stories.challenge', language)}</h3>
                  <p className="text-gray-700 text-sm">{localize(study.challenge, language)}</p>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">{t('stories.solution', language)}</h3>
                  <p className="text-gray-700 text-sm">{localize(study.solution, language)}</p>
                </div>

                {study.results.length > 0 && (
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">{t('stories.results', language)}</h3>
                    <ul className="list-disc pl-5 text-gray-700 text-sm space-y-1">
                      {study.results.map((result, index) => (
                        <li key={index}>{localize(result, language)}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {study.url && (
                  <a
                    href={study.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-brand-600 hover:text-brand-700 font-medium"
                  >
                    {t('stories.visit', language)} →
                  </a>
                )}
              </div>

              {study.testimonial && (
                <figure className="bg-gray-50 px-8 py-6">
                  <blockquote className="text-gray-700 italic mb-3">
                    &quot;{localize(study.testimonial.quote, language)}&quot;
                  </blockquote>
                  <figcaption className="text-sm text-gray-600">
                    <span className="font-semibold text-gray-900">{study.testimonial.author}</span>,{' '}
                    {localize(study.testimonial.authorTitle, language)}, {study.company}
                  </figcaption>
                </figure>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-gradient-to-r from-brand-600 to-brand-800 py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            {t('stories.cta.title', language)}
          </h2>
          <Link
            href={`/${langPrefix}/yhteystiedot`}
            className="inline-block bg-white text-brand-600 font-semibold py-3 px-8 rounded-lg hover:bg-gray-100 transition-colors"
          >
            {t('ready.cta.primary', language)}
          </Link>
        </div>
      </section>
    </main>
  );
}
