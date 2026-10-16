import { Metadata } from 'next';
import { getLanguageFromCode, t } from '@/lib/i18n';
import { ServiceLandingPage } from '@/components/services/ServiceLandingPage';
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
    alternates: localizedAlternates(lang, 'tekoaly'),
    title: t('ai.meta.title', language),
    description: t('ai.meta.description', language),
  };
}

export default async function BusinessAiPage({ params }: PageProps) {
  const { lang } = await params;
  const language = getLanguageFromCode(lang);

  return (
    <ServiceLandingPage
      language={language}
      categoryId="ai-integration"
      keyPrefix="ai"
      contactService="ai"
    />
  );
}
