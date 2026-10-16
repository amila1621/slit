import Link from 'next/link';
import { t } from '@/lib/i18n';
import { serviceCategories, coreCategoryIds, categoryRoutes, getStartingPrice } from '@/data/servicePackages';
import { formatStartingPrice } from '@/lib/formatPackage';
import { ServiceIcon } from '@/components/ui/ServiceIcon';
import type { Language } from '@/types/database';

interface ServicesOverviewSectionProps {
  language: Language;
}

// The four core services with their starting prices (read from the package data).
export function ServicesOverviewSection({ language }: ServicesOverviewSectionProps) {
  const langPrefix = language.toLowerCase();

  return (
    <section id="palvelut" className="py-20 px-4 bg-gray-50 scroll-mt-20">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            {t('overview.title', language)}
          </h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">{t('overview.subtitle', language)}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {coreCategoryIds.map((id) => {
            const category = serviceCategories.find((cat) => cat.id === id);
            if (!category) return null;
            const startingPrice = getStartingPrice(id);

            return (
              <Link
                key={id}
                href={`/${langPrefix}/${categoryRoutes[id]}`}
                className="group bg-white rounded-xl border border-gray-200 p-8 shadow-sm hover:shadow-lg transition-shadow flex flex-col"
              >
                <div className="flex items-center mb-4">
                  <div className="text-brand-600 mr-3">
                    <ServiceIcon iconSvg={category.icon} className="w-10 h-10" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 group-hover:text-brand-600 transition-colors">
                    {t(`category.${id}.name`, language)}
                  </h3>
                </div>
                <p className="text-gray-700 mb-6 flex-1">{t(`overview.${id}.desc`, language)}</p>
                <div className="flex items-center justify-between">
                  {startingPrice !== null && (
                    <span className="text-gray-900 font-semibold">{formatStartingPrice(startingPrice, language)}</span>
                  )}
                  <span className="text-brand-600 font-semibold ml-auto">{t('overview.read_more', language)} →</span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
