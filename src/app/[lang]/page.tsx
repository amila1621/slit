import { Metadata } from 'next';
import { getLanguageFromCode, t } from '@/lib/i18n';
import { HeroSection } from '@/components/layout/HeroSection';
import { YourStoryMattersSection } from '@/components/sections/YourStoryMattersSection';
import { ConnectMethodSection } from '@/components/sections/ConnectMethodSection';
import { SuccessStoriesPreviewSection } from '@/components/sections/SuccessStoriesPreviewSection';
import { WhyChooseConnectSection } from '@/components/sections/WhyChooseConnectSection';
import { ReadyToConnectSection } from '@/components/sections/ReadyToConnectSection';
import { PageLoadAnimation, SectionLoadAnimation } from '@/components/layout/PageLoadAnimation';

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
    title: "We build more than websites - we build the bridge between your authentic business story and the customers who need to hear it",
    description: "The digital agency where software engineering meets storytelling. Transforming solo entrepreneurs and small businesses into digital leaders.",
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

         {/* Section 5: Why Finnish Businesses Choose Connect */}
        <SectionLoadAnimation delay={1000} direction="up">
          <WhyChooseConnectSection language={language} />
        </SectionLoadAnimation>
        
        {/* Section 3: The Connect Method */}
        <SectionLoadAnimation delay={1400} direction="up">
          <ConnectMethodSection language={language} />
        </SectionLoadAnimation>
        
        {/* Section 4: Success Stories Preview */}
        <SectionLoadAnimation delay={1800} direction="up">
          <SuccessStoriesPreviewSection language={language} />
        </SectionLoadAnimation>
        
        {/* Section 6: Ready to Connect? */}
        <SectionLoadAnimation delay={2200} direction="up">
          <ReadyToConnectSection language={language} />
        </SectionLoadAnimation>
      </main>
    </PageLoadAnimation>
  );
}