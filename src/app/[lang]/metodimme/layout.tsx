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
    title: t('nav.method', language),
    alternates: localizedAlternates(lang, 'metodimme'),
  };
}

export default function MethodLayout({ children }: { children: React.ReactNode }) {
  return children;
}
