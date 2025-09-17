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
  icon: React.ReactNode;
  detailKeys: string[];
}

const getAdvantages = (language: Language): Advantage[] => [
  {
    id: 1,
    titleKey: "why.mistake1.title",
    descriptionKey: "why.mistake1.desc",
    icon: <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>,
    detailKeys: [
      "why.mistake1.detail1",
      "why.mistake1.detail2",
      "why.mistake1.detail3",
      "why.mistake1.detail4"
    ]
  },
  {
    id: 2,
    titleKey: "why.mistake2.title",
    descriptionKey: "why.mistake2.desc",
    icon: <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>,
    detailKeys: [
      "why.mistake2.detail1",
      "why.mistake2.detail2",
      "why.mistake2.detail3",
      "why.mistake2.detail4"
    ]
  },
  {
    id: 3,
    titleKey: "why.mistake3.title",
    descriptionKey: "why.mistake3.desc",
    icon: <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" /></svg>,
    detailKeys: [
      "why.mistake3.detail1",
      "why.mistake3.detail2",
      "why.mistake3.detail3", 
      "why.mistake3.detail4"
    ]
  },
  {
    id: 4,
    titleKey: "why.mistake4.title",
    descriptionKey: "why.mistake4.desc",
    icon: <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>,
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
  const { elementRef: testimonialsRef, isVisible: testimonialsVisible } = useScrollAnimation({ 
    threshold: 0.3, 
    delay: 600 
  });
  
  const advantages = getAdvantages(language);

  return (
    <section className="py-20 px-4" style={{backgroundColor: '#F8FAFC'}}>
      <div className="container mx-auto max-w-6xl">
        <div ref={headerRef} className="text-center mb-16">
          <h2 className={`text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 transition-all duration-800 ease-out ${
            headerVisible ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-12'
          }`}>
            {t('why.title', language)}{' '}
            <span style={{color: '#1E3A8A'}}>{t('why.title.highlight', language)}</span>
          </h2>
          <p className={`text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed transition-all duration-800 ease-out delay-300 ${
            headerVisible ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-8'
          }`}>
            {t('why.subtitle', language)}
          </p>
        </div>

        {/* Advantages Grid */}
        <div ref={advantagesRef} className="grid md:grid-cols-2 gap-8 mb-16">
          {advantages.map((advantage, index) => (
            <div 
              key={advantage.id}
              className={`bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-all duration-700 ease-out ${
                advantageVisibility[index] ? 'opacity-100 transform translate-y-0 scale-100' : 'opacity-0 transform translate-y-12 scale-95'
              }`}
            >
              <div className="text-center mb-6">
                <div className="mb-4 flex justify-center text-gray-700">{advantage.icon}</div>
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
                    <div className="w-2 h-2 rounded-full mt-2 flex-shrink-0" style={{backgroundColor: '#1E3A8A'}}></div>
                    <span className="text-gray-600">{t(detailKey, language)}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>


        {/* Testimonial Grid */}
        <div ref={testimonialsRef} className={`mt-16 grid md:grid-cols-2 gap-8 transition-all duration-800 ease-out ${
          testimonialsVisible ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-12'
        }`}>
          <div className="bg-white rounded-lg p-6 shadow-lg">
            <blockquote className="text-gray-700 mb-4 italic">
              "Connect understood our Finnish values from day one. They didn't try to change 
              who we are - they helped us express it better online."
            </blockquote>
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-gray-300 rounded-full"></div>
              <div>
                <p className="font-semibold text-gray-900">Jukka Manner</p>
                <p className="text-sm text-gray-600">CEO, Nordic Consulting</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg p-6 shadow-lg">
            <blockquote className="text-gray-700 mb-4 italic">
              "The technical quality is exceptional, but what sets them apart is their 
              deep understanding of Finnish business culture."
            </blockquote>
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-gray-300 rounded-full"></div>
              <div>
                <p className="font-semibold text-gray-900">Sanna Korhonen</p>
                <p className="text-sm text-gray-600">Founder, Helsinki Designs</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}