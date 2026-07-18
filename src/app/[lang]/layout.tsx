import { Metadata } from 'next';
import { getLanguageFromCode, t } from '@/lib/i18n';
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
  
  return {
    title: {
      default: 'Silt Digital - ' + t('home.hero.description', language),
      template: '%s | Silt Digital'
    },
    description: t('home.hero.subtitle', language),
    keywords: language === 'FI' ? 
      'digitaalinen toimisto, web-suunnittelu, Helsinki, Suomi, verkkosivut' :
      'digital agency, web design, Helsinki, Finland, websites',
    openGraph: {
      title: 'Silt Digital - ' + t('home.hero.description', language),
      description: t('home.hero.subtitle', language),
      url: `https://connect.fi/${lang}`,
      siteName: 'Silt Digital',
      locale: language === 'FI' ? 'fi_FI' : language === 'SV' ? 'sv_SE' : 'en_US',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: 'Silt Digital - ' + t('home.hero.description', language),
      description: t('home.hero.subtitle', language),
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