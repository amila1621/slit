'use client';

import Link from 'next/link';
import { ServicePackage } from '@/data/servicePackages';
import { Language } from '@/types/database';
import { t } from '@/lib/i18n';
import { formatInvestment, formatOngoingOption, formatTimeline } from '@/lib/formatPackage';

interface ServicePackageCardProps {
  package: ServicePackage;
  language: Language;
  categorySlug: string;
}

export function ServicePackageCard({ package: pkg, language }: ServicePackageCardProps) {
  const formatFeatures = (features: string[]) => {
    return features;
  };

  const getPriorityBadge = (priority: number) => {
    switch (priority) {
      case 1:
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-brand-100 text-brand-800">
            {t('package.priority.starter', language)}
          </span>
        );
      case 2:
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-brand-100 text-brand-800">
            {t('package.priority.popular', language)}
          </span>
        );
      case 3:
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-brand-100 text-brand-800">
            {t('package.priority.premium', language)}
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden group">
      {/* Header */}
      <div className="p-6 pb-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-xl font-bold text-gray-900 group-hover:text-brand-600 transition-colors">
            {t(`package.${pkg.id}.name`, language) || pkg.name}
          </h3>
          {getPriorityBadge(pkg.priority)}
        </div>
        
        <div className="space-y-2 mb-4">
          <div className="flex items-center text-sm text-gray-600">
            <span className="font-medium text-brand-600">{t('package.investment', language)}</span>
            <span className="ml-2">{formatInvestment(pkg.investment, language)}</span>
          </div>
          <div className="flex items-center text-sm text-gray-600">
            <span className="font-medium text-brand-600">{t('package.timeline', language)}</span>
            <span className="ml-2">{formatTimeline(pkg.timeline, language)}</span>
          </div>
          <div className="flex items-center text-sm text-gray-600">
            <span className="font-medium text-brand-600">{t('package.perfect_for', language)}</span>
            <span className="ml-2">{t(`package.${pkg.id}.perfect_for`, language) || pkg.perfectFor}</span>
          </div>
        </div>

        <p className="text-gray-700 text-sm leading-relaxed mb-4">
          {t(`package.${pkg.id}.description`, language) || pkg.description}
        </p>
      </div>

      {/* Features */}
      <div className="px-6 pb-6">
        <h4 className="font-semibold text-gray-900 mb-3 text-sm">{t('package.key_features', language)}</h4>
        <ul className="space-y-2">
          {formatFeatures(pkg.features).map((feature, index) => (
            <li key={index} className="flex items-start text-sm text-gray-600">
              <svg className="w-4 h-4 text-brand-500 mt-0.5 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              {t(`package.${pkg.id}.features.${index}`, language) || feature}
            </li>
          ))}
        </ul>

        {pkg.ongoingOption && (
          <div className="mt-4 p-3 bg-gray-50 rounded-lg">
            <p className="text-xs text-gray-600">
              <span className="font-medium">{t('package.ongoing_option', language)}</span> {formatOngoingOption(pkg.ongoingOption, language)}
            </p>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="px-6 py-4 bg-gray-50 border-t border-gray-100">
        <div className="flex flex-col sm:flex-row gap-3">
          <Link
            href={`/${language.toLowerCase()}/yhteystiedot?service=${pkg.slug}`}
            className="flex-1 bg-brand-600 hover:bg-brand-700 text-white text-center px-4 py-2 rounded-lg font-medium transition-colors text-sm"
          >
            {t('package.learn_more', language)}
          </Link>
          <Link
            href={`/${language.toLowerCase()}/yhteystiedot?service=${pkg.slug}`}
            className="flex-1 border border-brand-600 text-brand-600 hover:bg-brand-50 text-center px-4 py-2 rounded-lg font-medium transition-colors text-sm"
          >
            {t('package.get_quote', language)}
          </Link>
        </div>
      </div>
    </div>
  );
}