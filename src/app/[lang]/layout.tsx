import { Metadata } from 'next';
import { getLanguageFromCode, t } from '@/lib/i18n';
import { site } from '@/config/site';
import { LanguageProvider } from '@/contexts/LanguageContext';
import { CookieConsentProvider } from '@/contexts/CookieConsentContext';
import { Navigation } from '@/components/layout/Navigation';
import { Footer } from '@/components/layout/Footer';
import { CookieManager } from '@/components/cookies/CookieManager';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const language = getLanguageFromCode(lang);
  
  const title = `${site.name} – ${t('meta.tagline', language)}`;
  const description = t('meta.description', language);

  return {
    title: {
      default: title,
      template: `%s | ${site.name}`,
    },
    description,
    // No canonical/hreflang or og:url here: the layout cannot know the current path.
    // Each page sets them with localizedAlternates() from '@/lib/seo'.
    openGraph: {
      title,
      description,
      siteName: site.name,
      locale: language === 'FI' ? 'fi_FI' : language === 'SV' ? 'sv_FI' : 'en_US',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function LocalizedLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const language = getLanguageFromCode(lang);

  return (
    <LanguageProvider language={language}>
      <CookieConsentProvider>
        <Navigation />
        {children}
        <Footer language={language} />
        <CookieManager />
      </CookieConsentProvider>
    </LanguageProvider>
  );
}