import { Metadata } from 'next';
import { getLanguageFromCode, t } from '@/lib/i18n';
import { localizedAlternates } from '@/lib/seo';

// The page itself is a client component, so its metadata lives here.
export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const language = getLanguageFromCode(lang);

  return {
    title: t('nav.about', language),
    alternates: localizedAlternates(lang, 'tietoa'),
  };
}

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
