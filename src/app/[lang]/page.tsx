import { Metadata } from 'next';
import { getLanguageFromCode, t } from '@/lib/i18n';
import { HeroSection } from '@/components/layout/HeroSection';
import { YourStoryMattersSection } from '@/components/sections/YourStoryMattersSection';
import { ConnectMethodSection } from '@/components/sections/ConnectMethodSection';
import { SuccessStoriesPreviewSection } from '@/components/sections/SuccessStoriesPreviewSection';
import { WhyChooseConnectSection } from '@/components/sections/WhyChooseConnectSection';
import { ReadyToConnectSection } from '@/components/sections/ReadyToConnectSection';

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
    description: "The Finnish digital agency where software engineering meets storytelling. Transforming solo entrepreneurs and small businesses into digital leaders.",
  };
}

export default async function HomePage({ params }: PageProps) {
  const { lang } = await params;
  const language = getLanguageFromCode(lang);

  return (
    <main className="flex min-h-screen flex-col">
      {/* Hero Section */}
      <HeroSection language={language} />
      
      {/* Section 2: Your Story Matters */}
      <YourStoryMattersSection language={language} />

       {/* Section 5: Why Finnish Businesses Choose Connect */}
      <WhyChooseConnectSection language={language} />
      
      {/* Section 3: The Connect Method */}
      <ConnectMethodSection language={language} />
      
      {/* Section 4: Success Stories Preview */}
      <SuccessStoriesPreviewSection language={language} />
      
     
      
      {/* Section 6: Ready to Connect? */}
      <ReadyToConnectSection language={language} />
    </main>
  );
}