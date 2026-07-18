'use client';

import React, { useState } from 'react';
import { Metadata } from 'next';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { ContactModal } from '@/components/forms/SlidingContactForm';
import { getLanguageFromCode } from '@/lib/i18n';
import { t } from '@/lib/i18n';
import type { Language } from '@/types/database';
import Link from 'next/link';

interface PageProps {
  params: Promise<{
    lang: string;
  }>;
}

export default function AboutPage({ params }: PageProps) {
  const { lang } = React.use(params);
  const language = getLanguageFromCode(lang);
  const [showContactForm, setShowContactForm] = useState(false);

  const { elementRef: heroRef, isVisible: heroVisible } = useScrollAnimation({ threshold: 0.2 });
  const { elementRef: storyRef, isVisible: storyVisible } = useScrollAnimation({ threshold: 0.3 });
  const { elementRef: missionRef, isVisible: missionVisible } = useScrollAnimation({ threshold: 0.3 });
  const { elementRef: locationsRef, isVisible: locationsVisible } = useScrollAnimation({ threshold: 0.3 });
  const { elementRef: valuesRef, isVisible: valuesVisible } = useScrollAnimation({ threshold: 0.3 });
  const { elementRef: ctaRef, isVisible: ctaVisible } = useScrollAnimation({ threshold: 0.3 });

  const handleConnect = () => {
    setShowContactForm(true);
  };

  const handleCloseContactForm = () => {
    setShowContactForm(false);
  };

  return (
    <main className="flex min-h-screen flex-col">
      {/* Hero Section */}
      <section ref={heroRef} className="bg-gradient-to-br from-blue-50 to-indigo-100 py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center">
            <nav className="flex items-center justify-center text-sm text-gray-600 mb-6">
              <Link href={`/${language.toLowerCase()}`} className="hover:text-blue-600">
                {t('nav.home', language)}
              </Link>
              <span className="mx-2">/</span>
              <span className="text-gray-900">{t('nav.about', language)}</span>
            </nav>

            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              {t('nav.about', language)}
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-700 mb-8 max-w-4xl mx-auto" dangerouslySetInnerHTML={{
              __html: t('about.hero.subtitle', language)
            }}></p>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section ref={storyRef} className="py-20 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className={`transition-all duration-1000 ease-out ${
            storyVisible ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-8'
          }`}>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                {t('about.story.title', language)}
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                {t('about.story.subtitle', language)}
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">{t('about.story.beginning.title', language)}</h3>
                <p className="text-gray-700 mb-6 leading-relaxed">
                  {t('about.story.beginning.p1', language)}
                </p>
                <p className="text-gray-700 mb-6 leading-relaxed" dangerouslySetInnerHTML={{
                  __html: t('about.story.beginning.p2', language)
                }}></p>
                <p className="text-gray-700 leading-relaxed">
                  {t('about.story.beginning.p3', language)}
                </p>
              </div>
              
              <div className="relative">
                <div className="bg-blue-50 rounded-2xl p-8 border border-blue-100">
                  <blockquote className="text-xl italic text-gray-800 mb-4">
                    "{t('about.story.quote', language)}"
                  </blockquote>
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold mr-4">
                      C
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{t('about.story.team', language)}</p>
                      <p className="text-gray-600 text-sm">{t('about.story.team.role', language)}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & What We Do */}
      <section ref={missionRef} className="py-20 px-4 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <div className={`transition-all duration-1000 ease-out ${
            missionVisible ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-8'
          }`}>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                {t('about.mission.title', language)}
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                {t('about.mission.subtitle', language)}
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
              <div className="text-center p-6 bg-white rounded-lg shadow-sm border border-gray-100">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{t('about.mission.connect_businesses.title', language)}</h3>
                <p className="text-gray-600">{t('about.mission.connect_businesses.desc', language)}</p>
              </div>

              <div className="text-center p-6 bg-white rounded-lg shadow-sm border border-gray-100">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{t('about.mission.connect_people.title', language)}</h3>
                <p className="text-gray-600">{t('about.mission.connect_people.desc', language)}</p>
              </div>

              <div className="text-center p-6 bg-white rounded-lg shadow-sm border border-gray-100">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{t('about.mission.connect_opportunities.title', language)}</h3>
                <p className="text-gray-600">{t('about.mission.connect_opportunities.desc', language)}</p>
              </div>
            </div>

            <div className="bg-blue-600 rounded-2xl p-8 md:p-12 text-white text-center">
              <h3 className="text-2xl md:text-3xl font-bold mb-4">{t('about.mission.our_mission.title', language)}</h3>
              <p className="text-xl mb-6 opacity-90">
                {t('about.mission.our_mission.p1', language)}
              </p>
              <p className="text-lg opacity-80">
                {t('about.mission.our_mission.p2', language)}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Global Presence */}
      <section ref={locationsRef} className="py-20 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className={`transition-all duration-1000 ease-out ${
            locationsVisible ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-8'
          }`}>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                {t('about.locations.title', language)}
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                {t('about.locations.subtitle', language)}
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
              {/* Sri Lanka - Back Office */}
              <div className="text-center p-8 bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl border border-green-100">
                <div className="w-20 h-20 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 7.172V5L8 4z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{t('about.locations.sri_lanka.title', language)}</h3>
                <p className="text-green-600 font-semibold mb-4">{t('about.locations.sri_lanka.role', language)}</p>
                <p className="text-gray-700 mb-4">
                  {t('about.locations.sri_lanka.desc', language)}
                </p>
                <ul className="text-sm text-gray-600 space-y-2">
                  <li className="flex items-center justify-center">
                    <svg className="w-4 h-4 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    {t('about.locations.sri_lanka.feature1', language)}
                  </li>
                  <li className="flex items-center justify-center">
                    <svg className="w-4 h-4 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    {t('about.locations.sri_lanka.feature2', language)}
                  </li>
                </ul>
              </div>

              {/* Finland - Command Center */}
              <div className="text-center p-8 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl border border-blue-100">
                <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{t('about.locations.finland.title', language)}</h3>
                <p className="text-blue-600 font-semibold mb-4">{t('about.locations.finland.role', language)}</p>
                <p className="text-gray-700 mb-4">
                  {t('about.locations.finland.desc', language)}
                </p>
                <ul className="text-sm text-gray-600 space-y-2">
                  <li className="flex items-center justify-center">
                    <svg className="w-4 h-4 text-blue-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    {t('about.locations.finland.feature1', language)}
                  </li>
                  <li className="flex items-center justify-center">
                    <svg className="w-4 h-4 text-blue-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    {t('about.locations.finland.feature2', language)}
                  </li>
                  <li className="flex items-center justify-center">
                    <svg className="w-4 h-4 text-blue-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    {t('about.locations.finland.feature3', language)}
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-12 text-center">
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                {t('about.locations.conclusion', language)}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section ref={valuesRef} className="py-20 px-4 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <div className={`transition-all duration-1000 ease-out ${
            valuesVisible ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-8'
          }`}>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                {t('about.values.title', language)}
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                {t('about.values.subtitle', language)}
              </p>
            </div>

            <div className="flex flex-col items-center">
              {/* Do + Be = Connection Formula */}
              <div className="flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-8">
                {/* Do More */}
                <div className="text-center p-6">
                  <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-white font-bold text-2xl">{t('about.values.do.badge', language)}</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{t('about.values.do.title', language)}</h3>
                  <p className="text-gray-600 max-w-xs">
                    {t('about.values.do.desc', language)}
                  </p>
                </div>

                {/* Plus Sign */}
                <div className="text-4xl font-bold text-gray-400 mx-4">+</div>

                {/* Be More */}
                <div className="text-center p-6">
                  <div className="w-20 h-20 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-white font-bold text-2xl">{t('about.values.be.badge', language)}</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{t('about.values.be.title', language)}</h3>
                  <p className="text-gray-600 max-w-xs">
                    {t('about.values.be.desc', language)}
                  </p>
                </div>

                {/* Equals Sign */}
                <div className="text-4xl font-bold text-gray-400 mx-4">=</div>

                {/* Connection */}
                <div className="text-center p-6">
                  <div className="w-20 h-20 bg-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{t('about.values.connection.title', language)}</h3>
                  <p className="text-gray-600 max-w-xs">
                    {t('about.values.connection.desc', language)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section ref={ctaRef} className="bg-gray-900 text-white py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <div className={`transition-all duration-1000 ease-out ${
            ctaVisible ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-12'
          }`}>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              {t('about.cta.title', language)}
            </h2>
            
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto" dangerouslySetInnerHTML={{
              __html: t('about.cta.subtitle', language)
            }}></p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={handleConnect}
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg transition-colors"
              >
                {t('about.cta.primary_button', language)}
              </button>
              
              <Link
                href={`/${language.toLowerCase()}/metodimme`}
                className="border border-white text-white hover:bg-white hover:text-gray-900 font-semibold py-3 px-8 rounded-lg transition-colors"
              >
                {t('about.cta.secondary_button', language)}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Modal */}
      <ContactModal
        isOpen={showContactForm}
        onClose={handleCloseContactForm}
        language={language}
      />
    </main>
  );
}