import { Metadata } from 'next';
import { getLanguageFromCode, t } from '@/lib/i18n';
import { HeroSection } from '@/components/layout/HeroSection';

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
    title: t('home.hero.title', language),
    description: t('home.hero.subtitle', language),
  };
}

export default async function HomePage({ params }: PageProps) {
  const { lang } = await params;
  const language = getLanguageFromCode(lang);

  return (
    <main className="flex min-h-screen flex-col">
      <HeroSection />
      
      {/* Temporary content to show the routing is working */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-2xl font-bold mb-4">
            {t('home.hero.title', language)}
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            {t('home.hero.subtitle', language)}
          </p>
          <p className="text-base text-gray-500">
            Language: {language} | Current route: /{lang}
          </p>
        </div>
      </section>
    </main>
  );
}