'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { ContactModal } from '@/components/forms/SlidingContactForm';
import { t } from '@/lib/i18n';
import type { Language } from '@/types/database';

interface ReadyToConnectSectionProps {
  language: Language;
}

export function ReadyToConnectSection({ language }: ReadyToConnectSectionProps) {
  const [showContactForm, setShowContactForm] = useState(false);
  const router = useRouter();
  const { elementRef: headerRef, isVisible: headerVisible } = useScrollAnimation({ threshold: 0.2 });
  const { elementRef: ctaRef, isVisible: ctaVisible } = useScrollAnimation({ threshold: 0.3, delay: 300 });
  const { elementRef: trustRef, isVisible: trustVisible } = useScrollAnimation({ threshold: 0.5, delay: 500 });

  const handleConnect = () => {
    setShowContactForm(true);
  };

  const handleCloseContactForm = () => {
    setShowContactForm(false);
  };

  const handleSuccessStories = () => {
    const langPrefix = language.toLowerCase();
    if (langPrefix === 'fi') {
      router.push('/fi/tarinat');
    } else if (langPrefix === 'sv') {
      router.push('/sv/tarinat'); // Assuming same path for Swedish
    } else {
      router.push('/en/tarinat'); // Default to English
    }
  };

  return (
    <section className="py-20 px-4" style={{background: 'linear-gradient(to bottom right, #1E3A8A, #1E40AF)'}}>
      <div ref={headerRef} className="container mx-auto max-w-4xl text-center">
        <div className="text-white">
          <h2 className={`text-3xl md:text-4xl lg:text-5xl font-bold mb-6 transition-all duration-800 ease-out ${
            headerVisible ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-12'
          }`}>
            {t('ready.title', language)}
          </h2>
          <p className={`text-xl mb-12 opacity-90 leading-relaxed transition-all duration-800 ease-out delay-300 ${
            headerVisible ? 'opacity-90 transform translate-y-0' : 'opacity-0 transform translate-y-8'
          }`}>
            {t('ready.subtitle', language)}
          </p>
          
          
          {/* CTA Buttons */}
          <div ref={ctaRef} className={`flex flex-col sm:flex-row gap-4 justify-center mb-8 transition-all duration-800 ease-out ${
            ctaVisible ? 'opacity-100 transform translate-y-0 scale-100' : 'opacity-0 transform translate-y-8 scale-95'
          }`}>
            <button 
              className="bg-white font-semibold py-3 px-10 rounded-lg text-lg transition-colors" 
              style={{color: '#1E3A8A'}} 
              onClick={handleConnect}
              onMouseEnter={(e) => {(e.target as HTMLButtonElement).style.backgroundColor = '#F8FAFC'}} 
              onMouseLeave={(e) => {(e.target as HTMLButtonElement).style.backgroundColor = 'white'}}
            >
              {t('home.hero.cta', language)}
            </button>
            <button 
              className="border-2 border-white text-white font-semibold py-3 px-10 rounded-lg text-lg transition-colors" 
              onClick={handleSuccessStories}
              onMouseEnter={(e) => {const target = e.target as HTMLButtonElement; target.style.backgroundColor = 'white'; target.style.color = '#1E3A8A'}} 
              onMouseLeave={(e) => {const target = e.target as HTMLButtonElement; target.style.backgroundColor = 'transparent'; target.style.color = 'white'}}
            >
              {t('nav.stories', language)}
            </button>
          </div>
          
          {/* Trust & No Pressure */}
          <div ref={trustRef} className={`pt-8 transition-all duration-800 ease-out ${
            trustVisible ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-8'
          }`} style={{borderTop: '1px solid rgba(255, 255, 255, 0.2)'}}>
            <div className={`grid md:grid-cols-3 gap-6 text-sm transition-all duration-800 ease-out delay-200 ${
              trustVisible ? 'opacity-90' : 'opacity-0'
            }`}>
              <div className="flex items-center justify-center space-x-2">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728L5.636 5.636" />
                </svg>
                <span>{t('ready.trust.no_pitch', language)}</span>
              </div>
              <div className="flex items-center justify-center space-x-2">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
                <span>{t('ready.trust.insights', language)}</span>
              </div>
              <div className="flex items-center justify-center space-x-2">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                </svg>
                <span>{t('ready.trust.actionable', language)}</span>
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