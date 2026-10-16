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
    ...(site.url && {
      alternates: {
        canonical: `${site.url}/${lang}`,
        languages: { fi: `${site.url}/fi`, en: `${site.url}/en`, sv: `${site.url}/sv` },
      },
    }),
    openGraph: {
      title,
      description,
      ...(site.url && { url: `${site.url}/${lang}` }),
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