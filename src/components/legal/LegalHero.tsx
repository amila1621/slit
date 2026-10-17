import Link from 'next/link';
import { t } from '@/lib/i18n';
import type { Language } from '@/types/database';

const dateLocales: Record<Language, string> = {
  FI: 'fi-FI',
  EN: 'en-US',
  SV: 'sv-SE',
};

interface LegalHeroProps {
  language: Language;
  title: string;
}

// Breadcrumb, title and "last updated" line shared by the privacy, terms and cookie pages.
export function LegalHero({ language, title }: LegalHeroProps) {
  const updated = new Date().toLocaleDateString(dateLocales[language], { year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <section className="bg-gradient-to-br from-gray-50 to-gray-100 py-20 px-4">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center">
          <nav className="flex items-center justify-center text-sm text-gray-600 mb-6">
            <Link href={`/${language.toLowerCase()}`} className="hover:text-brand-600">
              {t('nav.home', language)}
            </Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900">{title}</span>
          </nav>

          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            {title}
          </h1>

          <p className="text-xl text-gray-700 mb-4">
            {t('legal.updated', language)} {updated}
          </p>
        </div>
      </div>
    </section>
  );
}
