import { Metadata } from 'next';
import { getLanguageFromCode, t } from '@/lib/i18n';
import { prisma } from '@/lib/prisma';
import { ContentCard } from '@/components/content/ContentCard';

interface PageProps {
  params: Promise<{
    lang: string;
  }>;
}

async function getServices(language: string) {
  const services = await prisma.content.findMany({
    where: {
      language,
      status: 'PUBLISHED',
      type: {
        name: 'service',
      },
    },
    include: {
      type: true,
      author: {
        select: {
          name: true,
        },
      },
    },
    orderBy: {
      publishedAt: 'desc',
    },
  });

  return services;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { lang } = await params;
  const language = getLanguageFromCode(lang);
  
  return {
    title: t('nav.services', language),
    description: t('services.page.description', language) || 'Explore our comprehensive digital services designed to transform your business.',
  };
}

export default async function ServicesPage({ params }: PageProps) {
  const { lang } = await params;
  const language = getLanguageFromCode(lang);

  const services = await getServices(language);

  return (
    <main className="flex min-h-screen flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-indigo-100 py-16 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            {t('nav.services', language)}
          </h1>
          <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
            {t('services.hero.subtitle', language) || 'Comprehensive digital solutions tailored to your business needs'}
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          {services.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service) => (
                <ContentCard
                  key={service.id}
                  content={service}
                  language={language}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                {t('services.no_services', language) || 'No services available yet'}
              </h3>
              <p className="text-gray-600">
                {t('services.coming_soon', language) || 'We\'re working on adding our services. Check back soon!'}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-gray-900 text-white py-16 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            {t('services.cta.title', language) || 'Need a Custom Solution?'}
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            {t('services.cta.description', language) || 'Every business is unique. Let\'s create something amazing together.'}
          </p>
          <a
            href={`/${language.toLowerCase()}/yhteystiedot`}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg transition-colors"
          >
            {t('services.cta.contact', language) || 'Get in Touch'}
          </a>
        </div>
      </section>
    </main>
  );
}