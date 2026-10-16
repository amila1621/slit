'use client';

import { Language } from '@/types/database';
import { t } from '@/lib/i18n';
import { useState, useEffect } from 'react';

interface YourStoryMattersSectionProps {
  language: Language;
}

export function YourStoryMattersSection({ language }: YourStoryMattersSectionProps) {
  const [titleVariation, setTitleVariation] = useState(1);

  useEffect(() => {
    const randomVariation = Math.floor(Math.random() * 5) + 1;
    setTitleVariation(randomVariation);
  }, []);

  return (
    <section className="py-20 px-4 bg-white">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            <span className="inline-block">
              {t(`story.section.title.${titleVariation}`, language)}{'  '}
            </span>
            <span className="inline-block ml-2" style={{color: '#0327CD'}}>
               {t(`story.section.title.highlight.${titleVariation}`, language)}
            </span>
          </h2>
          <div className="max-w-4xl mx-auto">
            <p className="text-xl text-gray-700 mb-8 leading-relaxed">
              {t('story.section.subtitle', language)}
            </p>
            <p className="text-lg text-gray-600 mb-12">
              {t('story.section.description', language)}
            </p>
          </div>
        </div>

        {/* Before/After Comparison Visual */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Before - Generic */}
          <div className="text-center">
            <div className="bg-gray-100 p-8 rounded-lg mb-6 relative">
              <div className="absolute top-4 right-4">
                <span className="text-white px-3 py-1 rounded-full text-sm font-semibold" style={{backgroundColor: '#0C86D9'}}>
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
                  <div className="flex-1 h-8 rounded flex items-center px-3" style={{backgroundColor: '#88DAF0', color: '#0A6ED6'}}>
                    <span className="font-medium text-sm">{t('story.before.badge', language)}</span>
                  </div>
                </div>
              </div>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              {t('story.before.title', language)}
            </h3>
            <p className="text-gray-600">
              {t('story.before.description', language)}
            </p>
          </div>

          {/* After - Story-Driven */}
          <div className="text-center">
            <div className="p-8 rounded-lg mb-6 relative" style={{background: 'linear-gradient(to bottom right, #E7F8FC, #BCEBF6)'}}>
              <div className="absolute top-4 right-4">
                <span className="text-white px-3 py-1 rounded-full text-sm font-semibold" style={{backgroundColor: '#0327CD'}}>
                  {t('story.after.label', language)}
                </span>
              </div>
              <div className="space-y-4">
                <div className="h-4 rounded w-4/5 mx-auto" style={{backgroundColor: '#0327CD'}}></div>
                <div className="h-3 rounded w-full" style={{backgroundColor: '#0C86D9'}}></div>
                <div className="h-3 rounded w-3/4 mx-auto" style={{backgroundColor: '#0C86D9'}}></div>
                <div className="flex items-center justify-center mt-6 space-x-2">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{backgroundColor: '#0327CD'}}>
                    <span className="text-white text-lg">⭐</span>
                  </div>
                  <div className="flex-1 h-8 rounded flex items-center px-3" style={{backgroundColor: '#88DAF0', color: '#0327CD'}}>
                    <span className="font-medium text-sm">{t('story.after.badge', language)}</span>
                  </div>
                </div>
              </div>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              {t('story.after.title', language)}
            </h3>
            <p className="text-gray-600">
              {t('story.after.description', language)}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}