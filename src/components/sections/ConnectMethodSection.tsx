'use client';

import { useState, type CSSProperties } from 'react';
import Image from 'next/image';

import { Language } from '@/types/database';
import { t } from '@/lib/i18n';
import { useScrollAnimation, useStaggeredScrollAnimation } from '@/hooks/useScrollAnimation';

interface ConnectMethodSectionProps {
  language: Language;
}

interface Phase {
  id: number;
  title: string;
  description: string;
  details: string;
  imageSrc: string;
  color: string;
  colorStyle: string;
}

const getPhases = (language: Language): Phase[] => [
  {
    id: 1,
    title: t('method.consult.title', language),
    description: t('method.consult.description', language),
    details: t('method.consult.details', language),
    imageSrc: "/images/consult.png",
    color: "bg-brand-800",
    colorStyle: "#0A6ED6"
  },
  {
    id: 2,
    title: t('method.concept.title', language), 
    description: t('method.concept.description', language),
    details: t('method.concept.details', language),
    imageSrc: "/images/Concept.png",
    color: "bg-brand-500",
    colorStyle: "#0C86D9"
  },
  {
    id: 3,
    title: t('method.create.title', language),
    description: t('method.create.description', language), 
    details: t('method.create.details', language),
    imageSrc: "/images/Create.png",
    color: "bg-brand-800",
    colorStyle: "#0A6ED6"
  },
  {
    id: 4,
    title: t('method.connect.title', language),
    description: t('method.connect.description', language),
    details: t('method.connect.details', language),
    imageSrc: "/images/Connect.png",
    color: "bg-brand-500",
    colorStyle: "#0C86D9"
  }
];

export function ConnectMethodSection({ language }: ConnectMethodSectionProps) {
  const [activePhase, setActivePhase] = useState<number>(1);
  const [hoveredPhase, setHoveredPhase] = useState<number | null>(null);
  const phases = getPhases(language);
  
  const { elementRef: headerRef, isVisible: headerVisible } = useScrollAnimation({ threshold: 0.2 });
  const { containerRef: phasesRef, visibleItems: phaseVisibility } = useStaggeredScrollAnimation(4, { 
    threshold: 0.1, 
    staggerDelay: 200, 
    delay: 300 
  });
  const { elementRef: detailsRef, isVisible: detailsVisible } = useScrollAnimation({ 
    threshold: 0.3, 
    delay: 800 
  });
  const { elementRef: ctaRef, isVisible: ctaVisible } = useScrollAnimation({ 
    threshold: 0.5, 
    delay: 1000 
  });

  return (
    <>
      <style jsx>{`
        @keyframes fadeInScale {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        
        @keyframes bounceIn {
          0% {
            opacity: 0;
            transform: scale(0.3) rotate(-180deg);
          }
          50% {
            opacity: 1;
            transform: scale(1.05) rotate(-90deg);
          }
          70% {
            transform: scale(0.95) rotate(-45deg);
          }
          100% {
            opacity: 1;
            transform: scale(1) rotate(0deg);
          }
        }
        
        @keyframes slideInFromLeft {
          from {
            opacity: 0;
            transform: translateX(-30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes slideInFromRight {
          from {
            opacity: 0;
            transform: translateX(30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>
      <section className="py-20 px-4 bg-gray-50">
      <div className="container mx-auto max-w-6xl">
        <div ref={headerRef} className="text-center mb-16">
          <h2 className={`text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 transition-all duration-800 ease-out ${
            headerVisible ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-12'
          }`}>
             <span 
              style={{color: '#0A6ED6'}} 
              className={`inline-block transition-all duration-800 ease-out delay-300 ${
                headerVisible ? 'opacity-100 transform translate-y-0 scale-100' : 'opacity-0 transform translate-y-8 scale-95'
              }`}
            >
              {t('method.title', language)}
            </span>
          </h2>
          <p className={`text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed transition-all duration-800 ease-out delay-600 ${
            headerVisible ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-8'
          }`}>
            {t('method.subtitle', language)}
          </p>
          
          {/* Story Introduction */}
          <div className={`mt-8 max-w-4xl mx-auto transition-all duration-800 ease-out delay-800 ${
            headerVisible ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-8'
          }`}>
            <div className="bg-brand-50 p-6 rounded-lg">
              <p className="text-lg text-gray-800 italic leading-relaxed">
                {t('method.story.intro', language)}
              </p>
            </div>
          </div>
        </div>

        {/* Phase Timeline */}
        <div ref={phasesRef} className="mb-12">
          <div className="flex flex-col md:flex-row justify-between items-center md:items-start space-y-8 md:space-y-0 md:space-x-4">
            {phases.map((phase, index) => (
              <div key={phase.id} className="relative flex-1 w-full">
                {/* Phase Card */}
                <div 
                  className={`md:cursor-pointer transition-all duration-700 ease-out ${
                    phaseVisibility[index] ? 'opacity-100 transform translate-y-0 scale-100' : 'opacity-0 transform translate-y-16 scale-95'
                  } ${
                    activePhase === phase.id 
                      ? 'md:scale-105 md:-translate-y-2'
                      : 'md:hover:scale-102 md:hover:-translate-y-1'
                  }`}
                  onClick={() => setActivePhase(phase.id)}
                  onMouseEnter={() => setHoveredPhase(phase.id)}
                  onMouseLeave={() => setHoveredPhase(null)}
                >
                  <div 
                    className={`p-6 rounded-lg shadow-lg bg-white border-2 transition-all duration-300 ${
                      activePhase === phase.id
                        ? 'border-gray-200 md:shadow-2xl md:border-(--phase-color)'
                        : hoveredPhase === phase.id
                        ? 'border-gray-200 md:shadow-xl md:border-gray-300'
                        : 'border-gray-200 md:hover:border-gray-300'
                    }`}
                    style={{ '--phase-color': phase.colorStyle } as CSSProperties}
                  >
                    <div 
                      className={`hidden md:flex w-16 h-16 rounded-full mx-auto mb-4 items-center justify-center overflow-hidden transition-all duration-300 ${
                        activePhase === phase.id ? 'md:animate-pulse' : ''
                      } ${
                        hoveredPhase === phase.id ? 'transform scale-110' : ''
                      }`} 
                      style={{backgroundColor: phase.colorStyle}}
                    >
                      <div className={`transition-transform duration-300 ${hoveredPhase === phase.id ? 'scale-110' : ''}`}>
                        <Image
                          src={phase.imageSrc}
                          alt={phase.title}
                          width={40}
                          height={40}
                          className="object-contain"
                        />
                      </div>
                    </div>
                    <h3 className={`text-xl font-bold text-gray-900 mb-2 transition-colors duration-300 ${
                      activePhase === phase.id ? 'md:text-brand-800' : ''
                    }`}>
                      {phase.title}
                    </h3>
                    <p className="text-gray-600 text-sm transition-colors duration-300">
                      {phase.description}
                    </p>
                    {/* Mobile has no details panel, so show the full text in the card */}
                    <div className="md:hidden mt-4 pt-4 border-t border-gray-100">
                      <p className="text-gray-700 leading-relaxed">
                        {phase.details}
                      </p>
                      <div className="flex justify-center mt-6">
                        <Image
                          src={phase.imageSrc}
                          alt={phase.title}
                          width={160}
                          height={160}
                          className="object-contain"
                        />
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            ))}
          </div>
        </div>

        {/* Active Phase Details */}
        <div ref={detailsRef} className={`hidden md:block bg-white rounded-lg shadow-lg p-8 transition-all duration-800 ease-out ${
          detailsVisible ? 'opacity-100 transform translate-y-0 scale-100' : 'opacity-0 transform translate-y-12 scale-95'
        }`}>
          {phases.map((phase) => (
            activePhase === phase.id && (
              <div 
                key={phase.id} 
                className="grid grid-cols-1 md:grid-cols-5 gap-8 items-center transition-all duration-500 ease-in-out transform"
                style={{
                  animation: 'fadeInScale 0.6s ease-out'
                }}
              >
                {/* Text Section - Left */}
                <div className="space-y-4 md:col-span-3">
                  <h3 
                    className="text-3xl font-bold text-gray-900 transition-all duration-500"
                    style={{
                      color: phase.colorStyle,
                      animation: 'slideInFromLeft 0.6s ease-out 0.2s both'
                    }}
                  >
                    {phase.title}
                  </h3>
                  <p 
                    className="text-lg text-gray-700 leading-relaxed transition-all duration-500"
                    style={{
                      animation: 'slideInFromLeft 0.6s ease-out 0.4s both'
                    }}
                  >
                    {phase.details}
                  </p>
                </div>

                {/* Image Section - Right */}
                <div 
                  className="flex justify-center md:justify-end transition-all duration-500 md:col-span-2"
                  style={{
                    animation: 'slideInFromRight 0.6s ease-out 0.3s both'
                  }}
                >
                  <div className="transition-transform duration-300 hover:scale-105">
                    <Image
                      src={phase.imageSrc}
                      alt={phase.title}
                      width={200}
                      height={200}
                      className="object-contain"
                    />
                  </div>
                </div>
              </div>
            )
          ))}
        </div>

        {/* CTA */}
        <div ref={ctaRef} className={`text-center mt-12 transition-all duration-800 ease-out ${
          ctaVisible ? 'opacity-100 transform translate-y-0 scale-100' : 'opacity-0 transform translate-y-8 scale-95'
        }`}>
          <button 
            className="bg-brand-600 hover:bg-brand-700 text-white font-semibold py-4 px-8 rounded-lg text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-xl hover:-translate-y-1 active:scale-95"
          >
            {t('method.cta', language)}
          </button>
        </div>
      </div>
      </section>
    </>
  );
}