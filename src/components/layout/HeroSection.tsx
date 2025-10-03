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

  const handleCloseContactForm = () => {
    setShowContactForm(false);
  };

  return (
    <section className="relative bg-gradient-to-br from-slate-50 to-gray-100 min-h-[600px] pt-20 pb-20 flex items-center justify-center overflow-hidden">
      
      {/* Background Animation */}
      <SimpleParticles className="opacity-80 absolute inset-0" showLines={showConnections} />
      
      {/* Centered Content */}
      <div className="relative z-10 w-full max-w-4xl mx-auto px-8">
        <div className="text-center space-y-2">
          
          {/* Title - 3 Sections */}
          <div className="space-y-4">
            <div className={`flex flex-col md:flex-row md:justify-center md:gap-8 text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 leading-tight transition-all duration-800 ease-out delay-200 ${
              isLoaded ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-8'
            }`}>
              <h1 className="text-center">{t('home.hero.line1', language)}</h1>
              <h1 className="text-center">{t('home.hero.line2', language)}</h1>
            </div>
            <h1 className={`text-2xl md:text-3xl lg:text-4xl font-bold text-center transition-all duration-800 ease-out delay-400 ${
              isLoaded ? 'opacity-100 transform translate-y-0 scale-100' : 'opacity-0 transform translate-y-8 scale-95'
            }`} style={{color: '#1E3A8A'}}>
              {t('home.hero.line3', language)}
            </h1>
          </div>
          
          {/* Image */}
          <div className={`relative w-full max-w-md mx-auto transition-all duration-800 ease-out delay-600 ${
            isLoaded ? 'opacity-100 transform translate-y-0 scale-100' : 'opacity-0 transform translate-y-8 scale-95'
          }`}>
            {heroImage && (
              <Image
                src={heroImage}
                alt="Connect Digital Agency Hero"
                width={400}
                height={300}
                className="w-full h-auto rounded-lg"
                priority
              />
            )}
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