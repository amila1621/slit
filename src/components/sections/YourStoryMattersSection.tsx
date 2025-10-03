'use client';

import { Language } from '@/types/database';
import { t } from '@/lib/i18n';
import { useState, useEffect } from 'react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

interface YourStoryMattersSectionProps {
  language: Language;
}

export function YourStoryMattersSection({ language }: YourStoryMattersSectionProps) {
  const [titleVariation, setTitleVariation] = useState(1);
  const { elementRef: headerRef, isVisible: headerVisible } = useScrollAnimation({ threshold: 0.2 });
  const { elementRef: beforeRef, isVisible: beforeVisible } = useScrollAnimation({ threshold: 0.3, delay: 200 });
  const { elementRef: afterRef, isVisible: afterVisible } = useScrollAnimation({ threshold: 0.3, delay: 400 });

  useEffect(() => {
    const randomVariation = Math.floor(Math.random() * 5) + 1;
    setTitleVariation(randomVariation);
  }, []);
  return (
    <section className="py-20 px-4 bg-white">
      <div className="container mx-auto max-w-6xl">
        <div ref={headerRef} className="text-center mb-16">
          <h2 className={`text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 transition-all duration-800 ease-out ${
            headerVisible ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-12'
          }`}>
            <span className={`inline-block transition-all duration-800 ease-out delay-200 ${
              headerVisible ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-8'
            }`}>
              {t(`story.section.title.${titleVariation}`, language)}{'  '}
            </span>
            <span className={`inline-block transition-all ml-2 duration-800 ease-out delay-400 ${
              headerVisible ? 'opacity-100 transform translate-y-0 scale-100' : 'opacity-0 transform translate-y-8 scale-95'
            }`} style={{color: '#1E3A8A'}}>
               {t(`story.section.title.highlight.${titleVariation}`, language)}
            </span>
          </h2>
          <div className="max-w-4xl mx-auto">
            <p className={`text-xl text-gray-700 mb-8 leading-relaxed transition-all duration-800 ease-out delay-600 ${
              headerVisible ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-8'
            }`}>
              {t('story.section.subtitle', language)}
            </p>
            <p className={`text-lg text-gray-600 mb-12 transition-all duration-800 ease-out delay-800 ${
              headerVisible ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-8'
            }`}>
              {t('story.section.description', language)}
            </p>
          </div>
        </div>

        {/* Before/After Comparison Visual */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Before - Generic */}
          <div ref={beforeRef} className={`text-center transition-all duration-1000 ease-out ${
            beforeVisible ? 'opacity-100 transform translate-x-0 scale-100' : 'opacity-0 transform -translate-x-16 scale-95'
          }`}>
            <div className={`bg-gray-100 p-8 rounded-lg mb-6 relative transition-all duration-800 ease-out delay-200 ${
              beforeVisible ? 'transform rotate-0' : 'transform -rotate-2'
            }`}>
              <div className="absolute top-4 right-4">
                <span className={`text-white px-3 py-1 rounded-full text-sm font-semibold transition-all duration-600 ease-out delay-400 ${
                  beforeVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
                }`} style={{backgroundColor: '#F97316'}}>
                  {t('story.before.label', language)}
                </span>
              </div>
              <div className="space-y-4">
                <div className={`h-4 bg-gray-300 rounded w-3/4 mx-auto transition-all duration-600 ease-out delay-600 ${
                  beforeVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
                }`}></div>
                <div className={`h-3 bg-gray-300 rounded w-full transition-all duration-600 ease-out delay-700 ${
                  beforeVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
                }`}></div>
                <div className={`h-3 bg-gray-300 rounded w-5/6 mx-auto transition-all duration-600 ease-out delay-800 ${
                  beforeVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
                }`}></div>
                <div className={`flex items-center justify-center mt-6 space-x-2 transition-all duration-700 ease-out delay-1000 ${
                  beforeVisible ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-4'
                }`}>
                  <div className="w-12 h-12 bg-gray-400 rounded-full flex items-center justify-center">
                    <span className="text-white text-lg">💰</span>
                  </div>
                  <div className="flex-1 h-8 rounded flex items-center px-3" style={{backgroundColor: '#FED7AA', color: '#D97706'}}>
                    <span className="font-medium text-sm">Lowest Price</span>
                  </div>
                </div>
              </div>
            </div>
            <h3 className={`text-xl font-semibold text-gray-900 mb-2 transition-all duration-700 ease-out delay-1200 ${
              beforeVisible ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-4'
            }`}>{t('story.before.title', language)}</h3>
            <p className={`text-gray-600 transition-all duration-700 ease-out delay-1400 ${
              beforeVisible ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-4'
            }`}>
              {t('story.before.description', language)}
            </p>
          </div>

          {/* After - Story-Driven */}
          <div ref={afterRef} className={`text-center transition-all duration-1000 ease-out ${
            afterVisible ? 'opacity-100 transform translate-x-0 scale-100' : 'opacity-0 transform translate-x-16 scale-95'
          }`}>
            <div className={`p-8 rounded-lg mb-6 relative transition-all duration-800 ease-out delay-200 ${
              afterVisible ? 'transform rotate-0' : 'transform rotate-2'
            }`} style={{background: 'linear-gradient(to bottom right, #EBF8FF, #DBEAFE)'}}>
              <div className="absolute top-4 right-4">
                <span className={`text-white px-3 py-1 rounded-full text-sm font-semibold transition-all duration-600 ease-out delay-400 ${
                  afterVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
                }`} style={{backgroundColor: '#1E3A8A'}}>
                  {t('story.after.label', language)}
                </span>
              </div>
              <div className="space-y-4">
                <div className={`h-4 rounded w-4/5 mx-auto transition-all duration-600 ease-out delay-600 ${
                  afterVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
                }`} style={{backgroundColor: '#1E3A8A'}}></div>
                <div className={`h-3 rounded w-full transition-all duration-600 ease-out delay-700 ${
                  afterVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
                }`} style={{backgroundColor: '#3B82F6'}}></div>
                <div className={`h-3 rounded w-3/4 mx-auto transition-all duration-600 ease-out delay-800 ${
                  afterVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
                }`} style={{backgroundColor: '#3B82F6'}}></div>
                <div className={`flex items-center justify-center mt-6 space-x-2 transition-all duration-700 ease-out delay-1000 ${
                  afterVisible ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-4'
                }`}>
                  <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{backgroundColor: '#1E3A8A'}}>
                    <span className="text-white text-lg">⭐</span>
                  </div>
                  <div className="flex-1 h-8 rounded flex items-center px-3" style={{backgroundColor: '#BFDBFE', color: '#1E3A8A'}}>
                    <span className="font-medium text-sm">Unique Value</span>
                  </div>
                </div>
              </div>
            </div>
            <h3 className={`text-xl font-semibold text-gray-900 mb-2 transition-all duration-700 ease-out delay-1200 ${
              afterVisible ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-4'
            }`}>{t('story.after.title', language)}</h3>
            <p className={`text-gray-600 transition-all duration-700 ease-out delay-1400 ${
              afterVisible ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-4'
            }`}>
              {t('story.after.description', language)}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}