'use client';

import { useScrollAnimation, useStaggeredScrollAnimation } from '@/hooks/useScrollAnimation';
import { t } from '@/lib/i18n';
import type { Language } from '@/types/database';

interface WhyChooseConnectSectionProps {
  language: Language;
}

interface Advantage {
  id: number;
  titleKey: string;
  descriptionKey: string;
  detailKeys: string[];
}

const getAdvantages = (): Advantage[] => [
  {
    id: 1,
    titleKey: "why.mistake1.title",
    descriptionKey: "why.mistake1.desc",
    detailKeys: [
      "why.mistake1.detail1",
      "why.mistake1.detail2",
      "why.mistake1.detail3",
      "why.mistake1.detail4"
    ]
  },
  {
    id: 3,
    titleKey: "why.mistake3.title",
    descriptionKey: "why.mistake3.desc",
    detailKeys: [
      "why.mistake3.detail1",
      "why.mistake3.detail2",
      "why.mistake3.detail3",
      "why.mistake3.detail4"
    ]
  },
  {
    id: 2,
    titleKey: "why.mistake2.title",
    descriptionKey: "why.mistake2.desc",
    detailKeys: [
      "why.mistake2.detail1",
      "why.mistake2.detail2",
      "why.mistake2.detail3",
      "why.mistake2.detail4"
    ]
  },
  {
    id: 4,
    titleKey: "why.mistake4.title",
    descriptionKey: "why.mistake4.desc",
    detailKeys: [
      "why.mistake4.detail1",
      "why.mistake4.detail2",
      "why.mistake4.detail3",
      "why.mistake4.detail4"
    ]
  }
];

export function WhyChooseConnectSection({ language }: WhyChooseConnectSectionProps) {
  const { elementRef: headerRef, isVisible: headerVisible } = useScrollAnimation({ threshold: 0.2 });
  const { containerRef: advantagesRef, visibleItems: advantageVisibility } = useStaggeredScrollAnimation(4, { 
    threshold: 0.1, 
    staggerDelay: 200, 
    delay: 300 
  });
  
  const advantages = getAdvantages();

  return (
    <section className="py-20 px-4" style={{backgroundColor: '#E7F8FC'}}>
      <div className="container mx-auto max-w-6xl">
        <div ref={headerRef} className="text-center mb-16">
          <h2 className={`text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 transition-all duration-800 ease-out ${
            headerVisible ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-12'
          }`}>
            {t('why.title', language)}{' '}
            <span style={{color: '#0A6ED6'}}>{t('why.title.highlight', language)}</span>
          </h2>
          <p className={`text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed transition-all duration-800 ease-out delay-300 ${
            headerVisible ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-8'
          }`}>
            {t('why.subtitle', language)}
          </p>
        </div>

        {/* Advantages Grid */}
        <div ref={advantagesRef} className="grid md:grid-cols-2 gap-8">
          {advantages.map((advantage, index) => (
            <div 
              key={advantage.id}
              className={`bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-all duration-700 ease-out ${
                advantageVisibility[index] ? 'opacity-100 transform translate-y-0 scale-100' : 'opacity-0 transform translate-y-12 scale-95'
              }`}
            >
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  {t(advantage.titleKey, language)}
                </h3>
                <p className="text-lg text-gray-700">
                  {t(advantage.descriptionKey, language)}
                </p>
              </div>
              
              <ul className="space-y-3">
                {advantage.detailKeys.map((detailKey, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <div className="w-2 h-2 rounded-full mt-2 flex-shrink-0" style={{backgroundColor: '#0A6ED6'}}></div>
                    <span className="text-gray-600">{t(detailKey, language)}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}