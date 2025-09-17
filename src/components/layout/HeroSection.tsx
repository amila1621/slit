'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { SimpleParticles } from '@/components/effects/SimpleParticles';
import { ContactModal } from '@/components/forms/SlidingContactForm';
import { t } from '@/lib/i18n';
import type { Language } from '@/types/database';

interface HeroSectionProps {
  language: Language;
}

export function HeroSection({ language }: HeroSectionProps) {
  const [showConnections, setShowConnections] = useState(false);
  const [showContactForm, setShowContactForm] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  const handleConnect = () => {
    setShowConnections(true);
    setShowContactForm(true);
  };

  const handleCloseContactForm = () => {
    setShowContactForm(false);
  };

  return (
    <section className="relative bg-gradient-to-br from-slate-50 to-gray-100 min-h-[600px] max-h-[700px] flex items-center overflow-hidden">
      
      {/* Content */}
      <div className="relative z-10 w-full h-full">
        <div className="flex flex-col lg:flex-row h-full">
          {/* Image on Left */}
          <div className={`lg:w-1/2 relative overflow-hidden flex justify-center items-center transition-all duration-1000 ease-out ${
            isLoaded ? 'opacity-100 transform translate-x-0 scale-100' : 'opacity-0 transform -translate-x-12 scale-95'
          }`}>
            <SimpleParticles className="opacity-80 absolute inset-0" showLines={showConnections} />
            <div className={`relative w-full max-w-sm z-10 transition-all duration-800 ease-out delay-300 ${
              isLoaded ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-8'
            }`}>
              <Image
                src="/images/hero_image.png"
                alt="Connect Digital Agency Hero"
                width={400}
                height={300}
                className="w-full h-auto rounded-lg"
                priority
              />
            </div>
          </div>
          
          {/* Text Content on Right */}
          <div className={`lg:w-1/2 text-center lg:text-left flex items-center justify-center lg:justify-start p-8 transition-all duration-1000 ease-out delay-200 ${
            isLoaded ? 'opacity-100 transform translate-x-0' : 'opacity-0 transform translate-x-12'
          }`}>
            <div>
              {/* Title */}
              <h1 className={`text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-4 leading-tight transition-all duration-800 ease-out delay-500 ${
                isLoaded ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-8'
              }`}>
                {t('home.hero.title', language)} {' '}
                <span className={`text-3xl md:text-4xl lg:text-5xl transition-all duration-800 ease-out delay-700 ${
                  isLoaded ? 'opacity-100 transform translate-y-0 scale-100' : 'opacity-0 transform translate-y-8 scale-95'
                }`} style={{color: '#1E3A8A'}}>{t('home.hero.title.highlight', language)}</span>{' '}
              </h1>
              
              {/* Subtitle and Description */}
              <p className={`text-lg text-gray-600 mb-2 leading-relaxed transition-all duration-800 ease-out delay-900 ${
                isLoaded ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-8'
              }`}>
                {t('home.hero.subtitle', language)}
              </p>
              <p className={`text-base text-gray-500 mb-6 transition-all duration-800 ease-out delay-1100 ${
                isLoaded ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-8'
              }`}>
                {t('home.hero.description', language)}
              </p>
              
              {/* Connect Button */}
              <div className={`mb-6 transition-all duration-800 ease-out delay-1300 ${
                isLoaded ? 'opacity-100 transform translate-y-0 scale-100' : 'opacity-0 transform translate-y-8 scale-95'
              }`}>
                <button 
                  className="bg-blue-800 hover:bg-blue-900 text-white font-semibold py-3 px-10 rounded-lg text-lg transition-colors" 
                  style={{backgroundColor: '#1E3A8A'}}
                  onClick={handleConnect}
                >
                  {showConnections ? t('home.hero.cta.connected', language) : t('home.hero.cta', language)}
                </button>
              </div>
              
              {/* Trust Indicators */}
              <div className={`pt-4 border-t border-gray-200 transition-all duration-800 ease-out delay-1500 ${
                isLoaded ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-8'
              }`}>
                <p className="text-xs text-gray-500 mb-3">{t('home.hero.trust', language)}</p>
                {/* Placeholder for client logos */}
                <div className={`flex justify-center lg:justify-start space-x-4 transition-all duration-800 ease-out delay-1700 ${
                  isLoaded ? 'opacity-60 transform translate-y-0' : 'opacity-0 transform translate-y-4'
                }`}>
                  <div className="w-16 h-6 bg-gray-200 rounded"></div>
                  <div className="w-16 h-6 bg-gray-200 rounded"></div>
                  <div className="w-16 h-6 bg-gray-200 rounded"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Contact Modal */}
      <ContactModal
        isOpen={showContactForm}
        onClose={handleCloseContactForm}
        language={language}
      />
    </section>
  );
}