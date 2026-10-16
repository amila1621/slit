import { Metadata } from 'next';
import { getLanguageFromCode, t } from '@/lib/i18n';
import { HeroSection } from '@/components/layout/HeroSection';
import { YourStoryMattersSection } from '@/components/sections/YourStoryMattersSection';
import { ServicesOverviewSection } from '@/components/sections/ServicesOverviewSection';
import { ConnectMethodSection } from '@/components/sections/ConnectMethodSection';
import { WhyChooseConnectSection } from '@/components/sections/WhyChooseConnectSection';
import { ReadyToConnectSection } from '@/components/sections/ReadyToConnectSection';
import { PageLoadAnimation, SectionLoadAnimation } from '@/components/layout/PageLoadAnimation';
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
    alternates: localizedAlternates(lang, ''),
    // Absolute so the home title is not suffixed by the layout template.
    title: { absolute: `${t('meta.home.title', language)}` },
    description: t('meta.description', language),
  };
}

export default async function HomePage({ params }: PageProps) {
  const { lang } = await params;
  const language = getLanguageFromCode(lang);

  return (
    <PageLoadAnimation>
      <main className="flex min-h-screen flex-col">
        {/* Hero Section */}
        <SectionLoadAnimation delay={200} direction="scale">
          <HeroSection language={language} />
        </SectionLoadAnimation>
        
        {/* Section 2: Your Story Matters */}
        <SectionLoadAnimation delay={600} direction="up">
          <YourStoryMattersSection language={language} />
        </SectionLoadAnimation>

        {/* Section 3: Services */}
        <SectionLoadAnimation delay={1000} direction="up">
          <ServicesOverviewSection language={language} />
        </SectionLoadAnimation>

        {/* Section 4: Common pitfalls */}
        <SectionLoadAnimation delay={1400} direction="up">
          <WhyChooseConnectSection language={language} />
        </SectionLoadAnimation>
        
        {/* Section 5: The 4C method */}
        <SectionLoadAnimation delay={1800} direction="up">
          <ConnectMethodSection language={language} />
        </SectionLoadAnimation>
        
        {/* Section 6: Call to action */}
        <SectionLoadAnimation delay={2200} direction="up">
          <ReadyToConnectSection language={language} />
        </SectionLoadAnimation>
      </main>
    </PageLoadAnimation>
  );
}