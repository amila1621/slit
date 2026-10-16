import { Metadata } from 'next';
import Link from 'next/link';
import { getLanguageFromCode, t } from '@/lib/i18n';
import { serviceCategories, categoryRoutes } from '@/data/servicePackages';
import { ServiceIcon } from '@/components/ui/ServiceIcon';
import { localizedAlternates } from '@/lib/seo';

interface PageProps {
  params: Promise<{
    lang: string;
  }>;
}

// Services we offer but do not lead with. Categories with their own page link there;
// the rest go straight to the contact form.
const otherCategoryIds = ['it-infrastructure', 'digital-consulting', 'system-design', 'app-development'];

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang } = await params;
  const language = getLanguageFromCode(lang);

  return {
    alternates: localizedAlternates(lang, 'muut-palvelut'),
    title: t('other.meta.title', language),
    description: t('other.meta.description', language),
  };
}

export default async function OtherServicesPage({ params }: PageProps) {
  const { lang } = await params;
  const language = getLanguageFromCode(lang);
  const langPrefix = language.toLowerCase();

  const categories = otherCategoryIds
    .map((id) => serviceCategories.find((cat) => cat.id === id))
    .filter((cat) => cat !== undefined);

  return (
    <main className="flex min-h-screen flex-col">
      <section className="bg-gradient-to-br from-brand-50 to-brand-100 py-20 px-4">
        <div className="container mx-auto max-w-6xl text-center">
          <nav className="flex items-center justify-center text-sm text-gray-600 mb-6">
            <Link href={`/${langPrefix}`} className="hover:text-brand-600">
              {t('nav.home', language)}
            </Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900">{t('other.title', language)}</span>
          </nav>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">{t('other.title', language)}</h1>
          <p className="text-xl md:text-2xl text-gray-700 max-w-3xl mx-auto">{t('other.subtitle', language)}</p>
        </div>
      </section>

      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-8">
          {categories.map((category) => {
            const route = categoryRoutes[category.id];
            const href = route
              ? `/${langPrefix}/${route}`
              : `/${langPrefix}/yhteystiedot?service=${category.id}`;

            return (
              <div key={category.id} className="border border-gray-200 rounded-xl p-8 flex flex-col">
                <div className="text-brand-600 mb-4">
                  <ServiceIcon iconSvg={category.icon} className="w-10 h-10" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-3">{t(`other.${category.id}.title`, language)}</h2>
                <p className="text-gray-700 mb-6 flex-1">{t(`other.${category.id}.desc`, language)}</p>
                <Link href={href} className="text-brand-600 hover:text-brand-700 font-semibold">
                  {t(route ? 'other.read_more' : 'other.ask', language)} →
                </Link>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
