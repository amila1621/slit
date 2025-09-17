'use client';

import { Language } from '@/types/database';
import { t } from '@/lib/i18n';
import { useState, useEffect } from 'react';

interface YourStoryMattersSectionProps {
  language: Language;
}

export function YourStoryMattersSection({ language }: YourStoryMattersSectionProps) {
  const [titleVariation, setTitleVariation] = useState(1);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Small delay for smooth entrance animation
    const timer = setTimeout(() => {
      const randomVariation = Math.floor(Math.random() * 5) + 1;
      setTitleVariation(randomVariation);
      setIsLoaded(true);
    }, 100);

    return () => clearTimeout(timer);
  }, []);
  return (
    <section className="py-20 px-4 bg-white">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className={`text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 transition-all duration-700 ease-in-out ${
            isLoaded ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-4'
          }`}>
            <span className={`inline-block transition-all duration-700 ease-in-out delay-100 ${
              isLoaded ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-4'
            }`}>
              {t(`story.section.title.${titleVariation}`, language)}{' '}
            </span>
            <span className={`text-blue-600 inline-block transition-all duration-700 ease-in-out delay-200 ${
              isLoaded ? 'opacity-100 transform translate-y-0 scale-100' : 'opacity-0 transform translate-y-4 scale-95'
            }`}>
              {t(`story.section.title.highlight.${titleVariation}`, language)}
            </span>
          </h2>
          <div className="max-w-4xl mx-auto">
            <p className={`text-xl text-gray-700 mb-8 leading-relaxed transition-all duration-700 ease-in-out delay-300 ${
              isLoaded ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-4'
            }`}>
              {t('story.section.subtitle', language)}
            </p>
            <p className={`text-lg text-gray-600 mb-12 transition-all duration-700 ease-in-out delay-400 ${
              isLoaded ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-4'
            }`}>
              {t('story.section.description', language)}
            </p>
          </div>
        </div>

        {/* Before/After Comparison Visual */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Before - Generic */}
          <div className={`text-center transition-all duration-700 ease-in-out delay-500 ${
            isLoaded ? 'opacity-100 transform translate-x-0' : 'opacity-0 transform -translate-x-8'
          }`}>
            <div className="bg-gray-100 p-8 rounded-lg mb-6 relative">
              <div className="absolute top-4 right-4">
                <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  {t('story.before.label', language)}
                </span>
              </div>
              <div className="space-y-4">
                <div className="h-4 bg-gray-300 rounded w-3/4 mx-auto"></div>
                <div className="h-3 bg-gray-300 rounded w-full"></div>
                <div className="h-3 bg-gray-300 rounded w-5/6 mx-auto"></div>
                <div className="flex items-center justify-center mt-6 space-x-2">
                  <div className="w-12 h-12 bg-gray-400 rounded-full flex items-center justify-center">
                    <span className="text-white text-lg">💰</span>
                  </div>
                  <div className="flex-1 h-8 bg-red-200 rounded flex items-center px-3">
                    <span className="text-red-800 font-medium text-sm">Lowest Price</span>
                  </div>
                </div>
              </div>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">{t('story.before.title', language)}</h3>
            <p className="text-gray-600">
              {t('story.before.description', language)}
            </p>
          </div>

          {/* After - Story-Driven */}
          <div className={`text-center transition-all duration-700 ease-in-out delay-600 ${
            isLoaded ? 'opacity-100 transform translate-x-0' : 'opacity-0 transform translate-x-8'
          }`}>
            <div className="bg-gradient-to-br from-blue-50 to-indigo-100 p-8 rounded-lg mb-6 relative">
              <div className="absolute top-4 right-4">
                <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  {t('story.after.label', language)}
                </span>
              </div>
              <div className="space-y-4">
                <div className="h-4 bg-blue-400 rounded w-4/5 mx-auto"></div>
                <div className="h-3 bg-blue-300 rounded w-full"></div>
                <div className="h-3 bg-blue-300 rounded w-3/4 mx-auto"></div>
                <div className="flex items-center justify-center mt-6 space-x-2">
                  <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-lg">⭐</span>
                  </div>
                  <div className="flex-1 h-8 bg-green-200 rounded flex items-center px-3">
                    <span className="text-green-800 font-medium text-sm">Unique Value</span>
                  </div>
                </div>
              </div>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">{t('story.after.title', language)}</h3>
            <p className="text-gray-600">
              {t('story.after.description', language)}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}