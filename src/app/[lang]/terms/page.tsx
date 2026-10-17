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

const P = 'legal.terms.';

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang } = await params;
  const language = getLanguageFromCode(lang);

  return {
    alternates: localizedAlternates(lang, 'terms'),
    title: t(`${P}meta.title`, language),
    description: t(`${P}meta.desc`, language).replace('{name}', site.name),
  };
}

export default async function TermsOfServicePage({ params }: PageProps) {
  const { lang } = await params;
  const language = getLanguageFromCode(lang);
  const tx = (key: string) => t(P + key, language).replace('{name}', site.name);
  const items = (prefix: string, count: number) =>
    Array.from({ length: count }, (_, i) => <li key={i}>{tx(`${prefix}.i${i + 1}`)}</li>);
  // Numbered subsection: heading plus one paragraph
  const sub = (id: string) => (
    <>
      <h3>{tx(`${id}.h`)}</h3>
      <p>{tx(`${id}.p`)}</p>
    </>
  );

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
            {sub('s3_1')}
            {sub('s3_2')}
            {sub('s3_3')}

            <h2>{tx('s4.h')}</h2>
            {sub('s4_1')}
            {sub('s4_2')}
            {sub('s4_3')}

            <h2>{tx('s5.h')}</h2>
            <h3>{tx('s5_1.h')}</h3>
            <p>{tx('s5_1.intro')}</p>
            <ul>{items('s5_1', 3)}</ul>
            {sub('s5_2')}

            <h2>{tx('s6.h')}</h2>
            {sub('s6_1')}
            {sub('s6_2')}
            {sub('s6_3')}

            <h2>{tx('s7.h')}</h2>
            <p>{tx('s7.p')}</p>

            <h2>{tx('s8.h')}</h2>
            {sub('s8_1')}
            {sub('s8_2')}

            <h2>{tx('s9.h')}</h2>
            <p>{tx('s9.p')}</p>

            <h2>{tx('s10.h')}</h2>
            <h3>{tx('s10_1.h')}</h3>
            <p>{tx('s10_1.intro')}</p>
            <ul>{items('s10_1', 4)}</ul>

            <h2>{tx('s11.h')}</h2>
            <p>{tx('s11.p')}</p>

            <h2>{tx('s12.h')}</h2>
            <p>{tx('s12.p')}</p>

            <h2>{tx('s13.h')}</h2>
            <p>{tx('s13.p')}</p>

            <h2>{tx('s14.h')}</h2>
            <p>{tx('s14.p')}</p>

            <h2>{tx('s15.h')}</h2>
            <p>{tx('s15.intro')}</p>
            <LegalContact language={language} />

          </div>
        </div>
      </section>
    </main>
  );
}
