import { Metadata } from 'next';
import { getLanguageFromCode, t } from '@/lib/i18n';
import { site } from '@/config/site';
import { LegalContact } from '@/components/legal/LegalContact';
import { LegalHero } from '@/components/legal/LegalHero';
import { localizedAlternates } from '@/lib/seo';

interface PageProps {
  params: Promise<{
    lang: string;
  }>;
}

const P = 'legal.cookies.';

const browsers = [
  { name: 'Chrome', key: 'browser.chrome' },
  { name: 'Firefox', key: 'browser.firefox' },
  { name: 'Safari', key: 'browser.safari' },
  { name: 'Edge', key: 'browser.edge' },
];

const optOutLinks = [
  { href: 'https://tools.google.com/dlpage/gaoptout', key: 'optout.ga' },
  { href: 'https://www.aboutads.info/choices/', key: 'optout.daa' },
  { href: 'https://www.youronlinechoices.com/', key: 'optout.edaa' },
];

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang } = await params;
  const language = getLanguageFromCode(lang);

  return {
    alternates: localizedAlternates(lang, 'cookies'),
    title: t(`${P}meta.title`, language),
    description: t(`${P}meta.desc`, language).replace('{name}', site.name),
  };
}

export default async function CookiePolicyPage({ params }: PageProps) {
  const { lang } = await params;
  const language = getLanguageFromCode(lang);
  const tx = (key: string) => t(P + key, language).replace('{name}', site.name);
  const items = (prefix: string, count: number) =>
    Array.from({ length: count }, (_, i) => <li key={i}>{tx(`${prefix}.i${i + 1}`)}</li>);
  // List items with a bold label, e.g. "Session cookies: Maintain your session…"
  const labelledItems = (prefix: string, count: number) =>
    Array.from({ length: count }, (_, i) => (
      <li key={i}>
        <strong>{tx(`${prefix}.i${i + 1}.label`)}</strong> {tx(`${prefix}.i${i + 1}.text`)}
      </li>
    ));

  return (
    <main className="flex min-h-screen flex-col">
      <LegalHero language={language} title={tx('title')} />

      {/* Content */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto max-w-4xl">
          <div className="prose prose-lg max-w-none">

            <h2>{tx('s1.h')}</h2>
            <p>{tx('s1.p')}</p>

            <h2>{tx('s2.h')}</h2>
            <p>{tx('s2.intro')}</p>
            <ul>{items('s2', 5)}</ul>

            <h2>{tx('s3.h')}</h2>

            <h3>{tx('s3_1.h')}</h3>
            <p>{tx('s3_1.intro')}</p>
            <ul>{labelledItems('s3_1', 3)}</ul>

            <h3>{tx('s3_2.h')}</h3>
            <p>{tx('s3_2.intro')}</p>
            <ul>{labelledItems('s3_2', 3)}</ul>

            <h3>{tx('s3_3.h')}</h3>
            <p>{tx('s3_3.intro')}</p>
            <ul>{labelledItems('s3_3', 2)}</ul>

            <h3>{tx('s3_4.h')}</h3>
            <p>{tx('s3_4.intro')}</p>
            <ul>{labelledItems('s3_4', 3)}</ul>

            <h2>{tx('s4.h')}</h2>
            <p>{tx('s4.intro')}</p>

            <div className="bg-gray-50 p-6 rounded-lg mb-6">
              <h4>{tx('ga.h')}</h4>
              <p>{tx('ga.p')}</p>
              <p><strong>{tx('ga.data_label')}</strong> {tx('ga.data')}</p>
              <p><strong>{tx('ga.policy_label')}</strong> <a href="https://policies.google.com/privacy" className="text-brand-600 hover:underline">{tx('ga.policy_link')}</a></p>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg mb-6">
              <h4>{tx('social.h')}</h4>
              <p>{tx('social.p')}</p>
              <p><strong>{tx('social.platforms_label')}</strong> {tx('social.platforms')}</p>
              <p><strong>{tx('social.purpose_label')}</strong> {tx('social.purpose')}</p>
            </div>

            <h2>{tx('s5.h')}</h2>
            <p>{tx('s5.intro')}</p>
            <ul>{labelledItems('s5', 3)}</ul>

            <h2>{tx('s6.h')}</h2>

            <h3>{tx('s6_1.h')}</h3>
            <p>{tx('s6_1.intro')}</p>
            <ul>{labelledItems('s6_1', 4)}</ul>

            <h3>{tx('s6_2.h')}</h3>
            <div className="grid md:grid-cols-2 gap-4 my-6">
              {browsers.map((browser) => (
                <div key={browser.name} className="bg-gray-50 p-4 rounded">
                  <h5>{browser.name}</h5>
                  <p className="text-sm">{tx(browser.key)}</p>
                </div>
              ))}
            </div>

            <h3>{tx('s6_3.h')}</h3>
            <ul>
              {optOutLinks.map((link) => (
                <li key={link.href}><a href={link.href} className="text-brand-600 hover:underline">{tx(link.key)}</a></li>
              ))}
            </ul>

            <h2>{tx('s7.h')}</h2>
            <p>{tx('s7.intro')}</p>
            <ul>{items('s7', 4)}</ul>

            <h2>{tx('s8.h')}</h2>
            <p>{tx('s8.intro')}</p>
            <ul>{labelledItems('s8', 3)}</ul>

            <h2>{tx('s9.h')}</h2>
            <p>{tx('s9.p')}</p>

            <h2>{tx('s10.h')}</h2>
            <p>{tx('s10.intro')}</p>
            <LegalContact language={language} />

          </div>
        </div>
      </section>
    </main>
  );
}
