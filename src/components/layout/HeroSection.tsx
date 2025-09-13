'use client';

import { useTranslation } from '@/contexts/LanguageContext';

export function HeroSection() {
  const { t } = useTranslation();

  return (
    <section className="bg-gradient-to-br from-blue-50 to-indigo-100 py-20 px-4">
      <div className="container mx-auto max-w-6xl text-center">
        <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
          {t('home.hero.title')}
        </h1>
        <p className="text-xl md:text-2xl text-gray-700 mb-8 max-w-4xl mx-auto leading-relaxed">
          {t('home.hero.subtitle')}
        </p>
        <p className="text-lg text-gray-600 mb-12 max-w-2xl mx-auto">
          {t('home.hero.description')}
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 px-8 rounded-lg text-lg transition-colors">
            {t('home.hero.cta')}
          </button>
          <button className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white font-semibold py-4 px-8 rounded-lg text-lg transition-colors">
            {t('home.hero.secondary_cta')}
          </button>
        </div>
      </div>
    </section>
  );
}