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
  const [heroImage, setHeroImage] = useState('');

  useEffect(() => {
    // Randomly select between hero_image.png and hero_image_2.png
    const images = ['/images/hero_images/hero_image.png', '/images/hero_images/hero_image_2.png'];
    const randomImage = images[Math.floor(Math.random() * images.length)];
    setHeroImage(randomImage);
    
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  const handleConnect = () => {
    setShowConnections(true);
    setShowContactForm(true);
  };

  const handleConnectionAnimation = () => {
    setShowConnections(true);
  };

  const handleCloseContactForm = () => {
    setShowContactForm(false);
  };

  return (
    <section className="relative bg-gradient-to-br from-slate-50 to-gray-100 min-h-[600px] pt-20 pb-20 flex items-center justify-center overflow-hidden">
      
      {/* Background Animation */}
      <SimpleParticles className="opacity-80 absolute inset-0" showLines={showConnections} />
      
      {/* Centered Content */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-8">
        <div className="text-center space-y-2">
          
          {/* Title with Image in Center */}
          <div className="space-y-8">
            <div className={`flex flex-col lg:flex-row lg:items-center lg:justify-center lg:gap-8 transition-all duration-800 ease-out delay-200 ${
              isLoaded ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-8'
            }`}>
              <div className="text-center bg-white/60 backdrop-blur-sm rounded-xl p-8 shadow-lg border border-gray-200/60 hover:shadow-xl transition-shadow duration-300 lg:flex-1">
                <h1 className="text-lg md:text-xl lg:text-2xl font-extrabold text-gray-800 leading-tight tracking-tight">
                  {t('home.hero.line1', language)}
                </h1>
              </div>
              
              {/* Image in Center */}
              <div className={`relative w-full max-w-sm mx-auto lg:flex-shrink-0 transition-all duration-800 ease-out delay-400 ${
                isLoaded ? 'opacity-100 transform translate-y-0 scale-100' : 'opacity-0 transform translate-y-8 scale-95'
              }`}>
                {heroImage && (
                  <Image
                    src={heroImage}
                    alt="Connect Digital Agency Hero"
                    width={300}
                    height={225}
                    className="w-full h-auto rounded-lg"
                    priority
                  />
                )}
              </div>
              
              <div className="text-center bg-white/60 backdrop-blur-sm rounded-xl p-8 shadow-lg border border-gray-200/60 hover:shadow-xl transition-shadow duration-300 lg:flex-1">
                <h1 className="text-lg md:text-xl lg:text-2xl font-extrabold text-gray-800 leading-tight tracking-tight">
                  {t('home.hero.line2', language)}
                </h1>
              </div>
            </div>
            
            {/* Connection Visual */}
            <div className={`flex items-center justify-center transition-all duration-800 ease-out delay-600 cursor-pointer ${
              isLoaded ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-8'
            }`} onClick={handleConnectionAnimation}>
              <div className="flex items-center gap-4 hover:scale-105 transition-transform duration-200">
                <div className="w-16 h-0.5 bg-gradient-to-r from-blue-400 to-blue-600"></div>
                
                {/* Power Button Icon */}
                <div className="w-8 h-8 flex items-center justify-center bg-gradient-to-r from-blue-500 to-blue-700 rounded-full shadow-lg hover:shadow-xl transition-shadow duration-200">
                  <svg 
                    width="16" 
                    height="16" 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    stroke="white" 
                    strokeWidth="2.5" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                    className={showConnections ? "animate-pulse" : ""}
                  >
                    <path d="M18.36 6.64a9 9 0 1 1-12.73 0"></path>
                    <line x1="12" y1="2" x2="12" y2="12"></line>
                  </svg>
                </div>
                
                <div className="w-16 h-0.5 bg-gradient-to-r from-blue-600 to-blue-400"></div>
              </div>
            </div>
            
            {/* Connect Phrase */}
            <h1 className={`text-3xl md:text-4xl lg:text-5xl font-black text-center transition-all duration-800 ease-out delay-800 bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 bg-clip-text text-transparent tracking-tight ${
              isLoaded ? 'opacity-100 transform translate-y-0 scale-100' : 'opacity-0 transform translate-y-8 scale-95'
            }`}>
              {t('home.hero.line3', language)}
            </h1>
          </div>
          
          {/* Subtitle and Description */}
          <div className="space-y-1">
            <p className={`text-lg text-gray-600 leading-relaxed 3transition-all duration-800 ease-out delay-800 ${
              isLoaded ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-8'
            }`}>
              {t('home.hero.subtitle', language)}
            </p>
            {/* <p className={`text-base text-gray-500 transition-all duration-800 ease-out delay-1000 ${
              isLoaded ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-8'
            }`}>
              {t('home.hero.description', language)}
            </p> */}
          </div>
          
          {/* Connect Button */}
          <div className={`transition-all duration-800 ease-out delay-1200 ${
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