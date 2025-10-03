'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useScrollAnimation, useStaggeredScrollAnimation } from '@/hooks/useScrollAnimation';
import { ContactModal } from '@/components/forms/SlidingContactForm';
import { t } from '@/lib/i18n';
import type { Language } from '@/types/database';

interface SuccessStoriesPreviewSectionProps {
  language: Language;
}


export function SuccessStoriesPreviewSection({ language }: SuccessStoriesPreviewSectionProps) {
  const [showContactForm, setShowContactForm] = useState(false);
  const router = useRouter();
  const { elementRef: headerRef, isVisible: headerVisible } = useScrollAnimation({ threshold: 0.2 });
  const { containerRef: beliefsRef, visibleItems: beliefVisibility } = useStaggeredScrollAnimation(4, { 
    threshold: 0.1, 
    staggerDelay: 150, 
    delay: 200 
  });
  const { containerRef: promiseRef, visibleItems: promiseVisibility } = useStaggeredScrollAnimation(4, { 
    threshold: 0.1, 
    staggerDelay: 150, 
    delay: 400 
  });
  const { elementRef: quoteRef, isVisible: quoteVisible } = useScrollAnimation({ 
    threshold: 0.3, 
    delay: 600 
  });
  const { elementRef: ctaRef, isVisible: ctaVisible } = useScrollAnimation({ 
    threshold: 0.5, 
    delay: 800 
  });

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
      router.push('/sv/tarinat');
    } else {
      router.push('/en/tarinat');
    }
  };

  return (
    <section className="py-20 px-4 bg-white">
      <div className="container mx-auto max-w-6xl">
        <div ref={headerRef} className="text-center mb-16">
        
          <h2 className={`text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 transition-all duration-800 ease-out ${
            headerVisible ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-12'
          }`}>
{t('success.title', language)} <span 
              style={{color: '#1E3A8A'}} 
              className={`inline-block transition-all duration-800 ease-out delay-300 ${
                headerVisible ? 'opacity-100 transform translate-y-0 scale-100' : 'opacity-0 transform translate-y-8 scale-95'
              }`}
            >{t('success.title.new', language)}</span> {t('success.title.but', language)} <span 
              style={{color: '#F97316'}} 
              className={`inline-block transition-all duration-800 ease-out delay-500 ${
                headerVisible ? 'opacity-100 transform translate-y-0 scale-100' : 'opacity-0 transform translate-y-8 scale-95'
              }`}
            >{t('success.title.promising', language)}</span>
          </h2>
          <p className={`text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed transition-all duration-800 ease-out delay-700 ${
            headerVisible ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-8'
          }`}>
            {t('success.subtitle', language)}
          </p>
        
        </div>

        {/* Our Values & Promises */}
        <div className="max-w-6xl mx-auto mb-12">
          <div className="grid md:grid-cols-2 gap-16 items-stretch">
            {/* Left: Our Values */}
            <div ref={beliefsRef}>
              <h3 className={`text-2xl font-bold text-gray-900 mb-8 text-center md:text-left transition-all duration-800 ease-out ${
                beliefVisibility[0] ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-8'
              }`}>{t('success.beliefs.title', language)}</h3>
              <div className="space-y-6">
                <div className={`flex items-start space-x-4 p-4 rounded-lg hover:bg-gray-50 transition-all duration-700 ease-out hover:transform hover:scale-105 hover:shadow-md ${
                  beliefVisibility[0] ? 'opacity-100 transform translate-x-0' : 'opacity-0 transform -translate-x-12'
                }`}>
                  <div className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 shadow-lg" style={{backgroundColor: '#1E3A8A'}}>
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">{t('success.beliefs.unique.title', language)}</h4>
                    <p className="text-gray-600">{t('success.beliefs.unique.desc', language)}</p>
                  </div>
                </div>
                
                <div className={`flex items-start space-x-4 p-4 rounded-lg hover:bg-gray-50 transition-all duration-700 ease-out hover:transform hover:scale-105 hover:shadow-md ${
                  beliefVisibility[1] ? 'opacity-100 transform translate-x-0' : 'opacity-0 transform -translate-x-12'
                }`}>
                  <div className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 shadow-lg" style={{backgroundColor: '#F97316'}}>
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">{t('success.beliefs.authenticity.title', language)}</h4>
                    <p className="text-gray-600">{t('success.beliefs.authenticity.desc', language)}</p>
                  </div>
                  
                </div>
                
                <div className={`flex items-start space-x-4 p-4 rounded-lg hover:bg-gray-50 transition-all duration-700 ease-out hover:transform hover:scale-105 hover:shadow-md ${
                  beliefVisibility[2] ? 'opacity-100 transform translate-x-0' : 'opacity-0 transform -translate-x-12'
                }`}>
                  <div className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 shadow-lg" style={{backgroundColor: '#1E3A8A'}}>
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">{t('success.beliefs.quality.title', language)}</h4>
                    <p className="text-gray-600">{t('success.beliefs.quality.desc', language)}</p>
                  </div>
                </div>
                
                <div className={`flex items-start space-x-4 p-4 rounded-lg hover:bg-gray-50 transition-all duration-700 ease-out hover:transform hover:scale-105 hover:shadow-md ${
                  beliefVisibility[3] ? 'opacity-100 transform translate-x-0' : 'opacity-0 transform -translate-x-12'
                }`}>
                  <div className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 shadow-lg" style={{backgroundColor: '#F97316'}}>
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">{t('success.beliefs.story_tech.title', language)}</h4>
                    <p className="text-gray-600">{t('success.beliefs.story_tech.desc', language)}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Our Promise */}
            <div ref={promiseRef} className="flex flex-col">
              <h3 className={`text-2xl font-bold text-gray-900 mb-8 text-center md:text-left transition-all duration-800 ease-out ${
                promiseVisibility[0] ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-8'
              }`}>{t('success.promise.title', language)}</h3>
              <div className={`bg-gradient-to-br from-blue-50 to-indigo-100 p-8 rounded-xl shadow-lg border border-blue-100 flex-1 flex flex-col justify-center transition-all duration-800 ease-out ${
                promiseVisibility[0] ? 'opacity-100 transform scale-100' : 'opacity-0 transform scale-95'
              }`}>
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 shadow-lg" style={{backgroundColor: '#1E3A8A'}}>
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">{t('success.promise.results.title', language)}</h4>
                      <p className="text-gray-700">{t('success.promise.results.desc', language)}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 shadow-lg" style={{backgroundColor: '#F97316'}}>
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">{t('success.promise.partnership.title', language)}</h4>
                      <p className="text-gray-700">{t('success.promise.partnership.desc', language)}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 shadow-lg" style={{backgroundColor: '#1E3A8A'}}>
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">{t('success.promise.future.title', language)}</h4>
                      <p className="text-gray-700">{t('success.promise.future.desc', language)}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 shadow-lg" style={{backgroundColor: '#F97316'}}>
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192L5.636 18.364M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">{t('success.promise.support.title', language)}</h4>
                      <p className="text-gray-700">{t('success.promise.support.desc', language)}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Our Commitment */}
        <div ref={quoteRef} className={`rounded-lg p-8 text-center transition-all duration-800 ease-out ${
          quoteVisible ? 'opacity-100 transform translate-y-0 scale-100' : 'opacity-0 transform translate-y-12 scale-95'
        }`} style={{backgroundColor: '#F8FAFC'}}>
        
          <div className="flex items-center justify-center space-x-4">
                <p className={`text-4xl font-bold mb-2 transition-all duration-800 ease-out delay-900 ${
            headerVisible ? 'opacity-100 transform translate-y-0 scale-100' : 'opacity-0 transform translate-y-8 scale-95'
          }`} style={{color: '#F97316'}}>
            {t('success.help_grow', language)}
          </p>

          </div>
        </div>

        {/* CTA */}
        <div ref={ctaRef} className={`text-center mt-12 transition-all duration-800 ease-out ${
          ctaVisible ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-8'
        }`}>
          <button 
            className="bg-blue-800 hover:bg-blue-900 text-white font-semibold py-3 px-10 rounded-lg text-lg transition-colors mr-4" 
            style={{backgroundColor: '#1E3A8A'}}
            onClick={handleConnect}
          >
            {t('home.hero.cta', language)}
          </button>
          <button 
            className="border-2 font-semibold py-3 px-10 rounded-lg text-lg transition-colors" 
            style={{borderColor: '#F97316', color: '#F97316'}} 
            onClick={handleSuccessStories}
            onMouseEnter={(e) => {const target = e.target as HTMLButtonElement; target.style.backgroundColor = '#F97316'; target.style.color = 'white'}} 
            onMouseLeave={(e) => {const target = e.target as HTMLButtonElement; target.style.backgroundColor = 'transparent'; target.style.color = '#F97316'}}
          >
            {t('nav.stories', language)}
          </button>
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