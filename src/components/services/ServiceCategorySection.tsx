'use client';

import { ServiceCategory, ServicePackage } from '@/data/servicePackages';
import { ServicePackageCard } from './ServicePackageCard';
import { ServiceIcon } from '@/components/ui/ServiceIcon';
import { Language } from '@/types/database';
import { t } from '@/lib/i18n';
import Link from 'next/link';

interface ServiceCategorySectionProps {
  category: ServiceCategory;
  packages: ServicePackage[];
  language: Language;
  showAll?: boolean;
}

export function ServiceCategorySection({ 
  category, 
  packages, 
  language, 
  showAll = false 
}: ServiceCategorySectionProps) {
  const displayPackages = showAll ? packages : packages.slice(0, 3);
  const hasMorePackages = packages.length > 3 && !showAll;

  return (
    <section className="py-16 border-b border-gray-100 last:border-b-0">
      <div className="container mx-auto max-w-7xl px-4">
        {/* Category Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <div className="mr-4 text-blue-600">
              <ServiceIcon iconSvg={category.icon} className="w-12 h-12" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              {t(`category.${category.id}.name`, language)}
            </h2>
          </div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t(`category.${category.id}.description`, language)}
          </p>
        </div>

        {/* Package Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
          {displayPackages.map((pkg) => (
            <ServicePackageCard
              key={pkg.id}
              package={pkg}
              language={language}
              categorySlug={category.slug}
            />
          ))}
        </div>

        {/* View All Link */}
        {hasMorePackages && (
          <div className="text-center">
            <Link
              href={`/${language.toLowerCase()}/${category.slug === 'website-development' ? 'verkkosivut' : category.slug === 'brand-positioning' ? 'brandi' : 'digitaalinen-konsultointi'}`}
              className="inline-flex items-center px-6 py-3 border border-blue-600 text-blue-600 hover:bg-blue-50 rounded-lg font-medium transition-colors"
            >
              {t('category.view_all_packages', language).replace('{name}', t(`category.${category.id}.name`, language))}
              <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}