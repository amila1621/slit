'use client';

import { useState, useEffect } from 'react';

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
  icon: React.ReactNode;
  color: string;
  colorStyle: string;
}

const getPhases = (language: Language): Phase[] => [
  {
    id: 1,
    title: t('method.consult.title', language),
    description: t('method.consult.description', language),
    details: t('method.consult.details', language),
    icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>,
    color: "bg-blue-800",
    colorStyle: "#1E3A8A"
  },
  {
    id: 2,
    title: t('method.concept.title', language), 
    description: t('method.concept.description', language),
    details: t('method.concept.details', language),
    icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>,
    color: "bg-orange-500",
    colorStyle: "#F97316"
  },
  {
    id: 3,
    title: t('method.create.title', language),
    description: t('method.create.description', language), 
    details: t('method.create.details', language),
    icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4" /></svg>,
    color: "bg-blue-800",
    colorStyle: "#1E3A8A"
  },
  {
    id: 4,
    title: t('method.connect.title', language),
    description: t('method.connect.description', language),
    details: t('method.connect.details', language),
    icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" /></svg>,
    color: "bg-orange-500",
    colorStyle: "#F97316"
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
            The <span 
              style={{color: '#1E3A8A'}} 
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
        </div>

        {/* Phase Timeline */}
        <div ref={phasesRef} className="mb-12">
          <div className="flex flex-col md:flex-row justify-between items-center md:items-start space-y-8 md:space-y-0 md:space-x-4">
            {phases.map((phase, index) => (
              <div key={phase.id} className="relative flex-1">
                {/* Phase Card */}
                <div 
                  className={`cursor-pointer transition-all duration-700 ease-out ${
                    phaseVisibility[index] ? 'opacity-100 transform translate-y-0 scale-100' : 'opacity-0 transform translate-y-16 scale-95'
                  } ${
                    activePhase === phase.id 
                      ? 'transform scale-105 -translate-y-2' 
                      : 'hover:transform hover:scale-102 hover:-translate-y-1'
                  }`}
                  onClick={() => setActivePhase(phase.id)}
                  onMouseEnter={() => setHoveredPhase(phase.id)}
                  onMouseLeave={() => setHoveredPhase(null)}
                >
                  <div 
                    className={`p-6 rounded-lg shadow-lg bg-white border-2 transition-all duration-300 ${
                      activePhase === phase.id 
                        ? 'shadow-2xl border-blue-400' 
                        : hoveredPhase === phase.id
                        ? 'shadow-xl border-gray-300'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    style={activePhase === phase.id ? {borderColor: phase.colorStyle, borderWidth: '2px'} : {}}
                  >
                    <div 
                      className={`w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center text-white transition-all duration-300 ${
                        activePhase === phase.id ? 'animate-pulse' : ''
                      } ${
                        hoveredPhase === phase.id ? 'transform scale-110' : ''
                      }`} 
                      style={{backgroundColor: phase.colorStyle}}
                    >
                      <div className={`transition-transform duration-300 ${hoveredPhase === phase.id ? 'scale-110' : ''}`}>
                        {phase.icon}
                      </div>
                    </div>
                    <h3 className={`text-xl font-bold text-gray-900 mb-2 transition-colors duration-300 ${
                      activePhase === phase.id ? 'text-blue-800' : ''
                    }`}>
                      {phase.title}
                    </h3>
                    <p className="text-gray-600 text-sm transition-colors duration-300">
                      {phase.description}
                    </p>
                  </div>
                </div>

              </div>
            ))}
          </div>
        </div>

        {/* Active Phase Details */}
        <div ref={detailsRef} className={`bg-white rounded-lg shadow-lg p-8 transition-all duration-800 ease-out ${
          detailsVisible ? 'opacity-100 transform translate-y-0 scale-100' : 'opacity-0 transform translate-y-12 scale-95'
        }`}>
          {phases.map((phase) => (
            activePhase === phase.id && (
              <div 
                key={phase.id} 
                className="text-center transition-all duration-500 ease-in-out transform"
                style={{
                  animation: 'fadeInScale 0.6s ease-out'
                }}
              >
                <div 
                  className={`w-20 h-20 rounded-full mx-auto mb-6 flex items-center justify-center text-white transition-all duration-500 transform hover:scale-110 hover:rotate-12`} 
                  style={{
                    backgroundColor: phase.colorStyle,
                    animation: 'bounceIn 0.8s ease-out'
                  }}
                >
                  <div className="transition-transform duration-300 hover:scale-110">
                    {phase.icon}
                  </div>
                </div>
                <h3 
                  className="text-2xl font-bold text-gray-900 mb-4 transition-all duration-500"
                  style={{
                    color: phase.colorStyle,
                    animation: 'slideInFromLeft 0.6s ease-out 0.2s both'
                  }}
                >
                  {phase.title}
                </h3>
                <p 
                  className="text-lg text-gray-700 max-w-3xl mx-auto leading-relaxed transition-all duration-500"
                  style={{
                    animation: 'slideInFromRight 0.6s ease-out 0.4s both'
                  }}
                >
                  {phase.details}
                </p>
              </div>
            )
          ))}
        </div>

        {/* CTA */}
        <div ref={ctaRef} className={`text-center mt-12 transition-all duration-800 ease-out ${
          ctaVisible ? 'opacity-100 transform translate-y-0 scale-100' : 'opacity-0 transform translate-y-8 scale-95'
        }`}>
          <button 
            className="text-white font-semibold py-4 px-8 rounded-lg text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-xl hover:-translate-y-1 active:scale-95" 
            style={{backgroundColor: '#1E3A8A'}} 
            onMouseEnter={(e) => {
              (e.target as HTMLButtonElement).style.backgroundColor = '#1E40AF';
              (e.target as HTMLButtonElement).style.boxShadow = '0 10px 25px rgba(30, 58, 138, 0.3)';
            }} 
            onMouseLeave={(e) => {
              (e.target as HTMLButtonElement).style.backgroundColor = '#1E3A8A';
              (e.target as HTMLButtonElement).style.boxShadow = '';
            }}
          >
            {t('method.cta', language)}
          </button>
        </div>
      </div>
      </section>
    </>
  );
}