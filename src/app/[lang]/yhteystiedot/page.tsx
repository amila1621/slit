import { Metadata } from 'next';
import { getLanguageFromCode, t } from '@/lib/i18n';
import { ContactForm } from '@/components/forms/ContactForm';
import { ContactInfo } from '@/components/layout/ContactInfo';

interface PageProps {
  params: Promise<{
    lang: string;
  }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { lang } = await params;
  const language = getLanguageFromCode(lang);
  
  return {
    title: t('nav.contact', language),
    description: t('contact.page.description', language),
  };
}

export default async function ContactPage({ params }: PageProps) {
  const { lang } = await params;
  const language = getLanguageFromCode(lang);

  return (
    <main className="flex min-h-screen flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-indigo-100 py-16 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            {t('contact.hero.title', language)}
          </h1>
          <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
            {t('contact.hero.subtitle', language)}
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-white rounded-lg shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                {t('contact.form.title', language)}
              </h2>
              <ContactForm language={language} />
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              <ContactInfo language={language} />
              
              {/* Consultation Offer */}
              <div className="bg-blue-50 rounded-lg p-6">
                <h3 className="text-xl font-semibold text-blue-900 mb-4">
                  {t('contact.consultation.title', language)}
                </h3>
                <p className="text-blue-800 mb-4">
                  {t('contact.consultation.description', language)}
                </p>
                <ul className="list-disc list-inside text-blue-700 space-y-2">
                  <li>{t('contact.consultation.item1', language)}</li>
                  <li>{t('contact.consultation.item2', language)}</li>
                  <li>{t('contact.consultation.item3', language)}</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}