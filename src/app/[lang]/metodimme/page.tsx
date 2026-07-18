'use client';

import React, { useState } from 'react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { ContactModal } from '@/components/forms/SlidingContactForm';
import { t } from '@/lib/i18n';
import { getLanguageFromCode } from '@/lib/i18n';
import type { Language } from '@/types/database';
import Link from 'next/link';

interface PageProps {
  params: Promise<{
    lang: string;
  }>;
}


export default function MethodPage({ params }: PageProps) {
  const { lang } = React.use(params);
  const language = getLanguageFromCode(lang);
  const [showContactForm, setShowContactForm] = useState(false);
  const [expandedPhase, setExpandedPhase] = useState<number | null>(null);

  const { elementRef: heroRef, isVisible: heroVisible } = useScrollAnimation({ threshold: 0.2 });
  const { elementRef: overviewRef, isVisible: overviewVisible } = useScrollAnimation({ threshold: 0.3 });
  const { elementRef: discoverRef, isVisible: discoverVisible } = useScrollAnimation({ threshold: 0.3 });
  const { elementRef: designRef, isVisible: designVisible } = useScrollAnimation({ threshold: 0.3 });
  const { elementRef: deployRef, isVisible: deployVisible } = useScrollAnimation({ threshold: 0.3 });
  const { elementRef: developRef, isVisible: developVisible } = useScrollAnimation({ threshold: 0.3 });
  const { elementRef: ctaRef, isVisible: ctaVisible } = useScrollAnimation({ threshold: 0.4 });

  const handleConnect = () => {
    setShowContactForm(true);
  };

  const handleCloseContactForm = () => {
    setShowContactForm(false);
  };

  const togglePhase = (phase: number) => {
    setExpandedPhase(expandedPhase === phase ? null : phase);
  };

  return (
    <main className="flex min-h-screen flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-indigo-100 py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center">
            <nav className="flex items-center justify-center text-sm text-gray-600 mb-6">
              <Link href={`/${language.toLowerCase()}`} className="hover:text-blue-600">
                {t('nav.home', language)}
              </Link>
              <span className="mx-2">/</span>
              <span className="text-gray-900">{t('method.hero.breadcrumb', language)}</span>
            </nav>

            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              {t('method.hero.title', language)}
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-700 mb-8 max-w-4xl mx-auto">
              {t('method.hero.subtitle', language)}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={handleConnect}
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg transition-colors"
              >
                {t('home.hero.cta', language)}
              </button>
              <Link
                href={`/${language.toLowerCase()}/tarinat`}
                className="border border-blue-600 text-blue-600 hover:bg-blue-50 font-semibold py-3 px-8 rounded-lg transition-colors"
              >
                {t('nav.stories', language)}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Method Overview */}
      <section ref={overviewRef} className="relative py-32 bg-gray-50 overflow-hidden">
        {/* Background elements */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10 container mx-auto max-w-7xl px-4">
          <div className={`text-center mb-20 transition-all duration-1000 ease-out ${
            overviewVisible ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-12'
          }`}>
            <span className="inline-block px-4 py-2 bg-blue-500/10 text-blue-600 rounded-full text-sm font-semibold mb-6">
              {t('method.overview.badge', language)}
            </span>
            <h2 className="text-4xl md:text-6xl font-black text-gray-900 mb-8 leading-tight">
              {t('method.overview.title', language)}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              {t('method.overview.subtitle', language)}
            </p>
          </div>

          {/* 4C Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Consult Card */}
            <div className={`group transition-all duration-1000 ease-out delay-100 ${
              overviewVisible ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-16'
            }`}>
              <div className="relative bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-xl hover:scale-105 transition-all duration-300 group">
                <div className="absolute -top-6 left-8">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-lg">
                    1
                  </div>
                </div>
                <div className="pt-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors">{t('method.phase1.title', language)}</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">{t('method.phase1.description', language)}</p>
                  <div className="flex items-center text-blue-600 font-semibold text-sm">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mr-2"></div>
                    {t('method.phase1.timeline', language)}
                  </div>
                </div>
              </div>
            </div>

            {/* Concept Card */}
            <div className={`group transition-all duration-1000 ease-out delay-200 ${
              overviewVisible ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-16'
            }`}>
              <div className="relative bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-xl hover:scale-105 transition-all duration-300 group">
                <div className="absolute -top-6 left-8">
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-lg">
                    2
                  </div>
                </div>
                <div className="pt-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-orange-600 transition-colors">{t('method.phase2.title', language)}</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">{t('method.phase2.description', language)}</p>
                  <div className="flex items-center text-orange-600 font-semibold text-sm">
                    <div className="w-2 h-2 bg-orange-600 rounded-full mr-2"></div>
                    {t('method.phase2.timeline', language)}
                  </div>
                </div>
              </div>
            </div>

            {/* Deploy Card */}
            <div className={`group transition-all duration-1000 ease-out delay-300 ${
              overviewVisible ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-16'
            }`}>
              <div className="relative bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-xl hover:scale-105 transition-all duration-300 group">
                <div className="absolute -top-6 left-8">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-lg">
                    3
                  </div>
                </div>
                <div className="pt-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-green-600 transition-colors">{t('method.phase3.title', language)}</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">{t('method.phase3.description', language)}</p>
                  <div className="flex items-center text-green-600 font-semibold text-sm">
                    <div className="w-2 h-2 bg-green-600 rounded-full mr-2"></div>
                    {t('method.phase3.timeline', language)}
                  </div>
                </div>
              </div>
            </div>

            {/* Develop Card */}
            <div className={`group transition-all duration-1000 ease-out delay-400 ${
              overviewVisible ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-16'
            }`}>
              <div className="relative bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-xl hover:scale-105 transition-all duration-300 group">
                <div className="absolute -top-6 left-8">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-lg">
                    4
                  </div>
                </div>
                <div className="pt-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-purple-600 transition-colors">{t('method.phase4.title', language)}</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">{t('method.phase4.description', language)}</p>
                  <div className="flex items-center text-purple-600 font-semibold text-sm">
                    <div className="w-2 h-2 bg-purple-600 rounded-full mr-2"></div>
                    {t('method.phase4.timeline', language)}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Phase Breakdown */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              {t('method.breakdown.title', language)}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t('method.breakdown.subtitle', language)}
            </p>
          </div>

          <div className="space-y-16">
            {/* Phase 1: Consult/Discover */}
            <div ref={discoverRef} className="relative">
              <div className={`transition-all duration-1000 ease-out ${
                discoverVisible ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-16'
              }`}>
                {/* Phase number indicator */}
                <div className="flex items-center mb-8">
                  <div className="flex items-center">
                    <div className="w-16 h-16 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
                      01
                    </div>
                    <div className="ml-6">
                      <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">{t('method.phase1.detail.title', language)}</h3>
                      <p className="text-blue-600 text-lg">{t('method.phase1.detail.subtitle', language)}</p>
                    </div>
                  </div>
                </div>

                {/* Content grid */}
                <div className="grid lg:grid-cols-2 gap-8 items-start">
                  {/* Left side - What we do */}
                  <div className="bg-white rounded-lg p-6 border border-gray-200 shadow-sm">
                    <h4 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                      <div className="w-6 h-6 bg-blue-600 rounded-full mr-3"></div>
                      {t('method.phase1.what_we_do', language)}
                    </h4>
                    <div className="space-y-3">
                      {[
                        t('method.phase1.activities.0', language),
                        t('method.phase1.activities.1', language), 
                        t('method.phase1.activities.2', language),
                        t('method.phase1.activities.3', language)
                      ].map((item, index) => (
                        <div key={index} className="flex items-start">
                          <svg className="w-4 h-4 text-green-500 mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                          <span className="text-gray-700">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right side - What you receive */}
                  <div className="space-y-6">
                    <div className="bg-white rounded-lg p-6 border border-gray-200 shadow-sm">
                      <h4 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                        <div className="w-6 h-6 bg-green-600 rounded-full mr-3"></div>
                        {t('method.phase1.you_receive', language)}
                      </h4>
                      <div className="space-y-3">
                        {[
                          t('method.phase1.deliverables.0', language),
                          t('method.phase1.deliverables.1', language),
                          t('method.phase1.deliverables.2', language), 
                          t('method.phase1.deliverables.3', language)
                        ].map((item, index) => (
                          <div key={index} className="flex items-start">
                            <svg className="w-4 h-4 text-green-500 mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                            <span className="text-gray-700">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Quote/Details */}
                    <div className="bg-blue-50 rounded-lg p-6 border-l-4 border-blue-600">
                      <p className="text-blue-800 italic leading-relaxed">
                        "{t('method.phase1.quote', language)}"
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Phase 2: Concept/Design */}
            <div ref={designRef} className="relative">
              <div className={`transition-all duration-1000 ease-out ${
                designVisible ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-16'
              }`}>
                {/* Phase number indicator */}
                <div className="flex items-center mb-8">
                  <div className="flex items-center">
                    <div className="w-16 h-16 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
                      02
                    </div>
                    <div className="ml-6">
                      <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">{t('method.phase2.detail.title', language)}</h3>
                      <p className="text-blue-600 text-lg">{t('method.phase2.detail.subtitle', language)}</p>
                    </div>
                  </div>
                </div>

                {/* Content grid */}
                <div className="grid lg:grid-cols-2 gap-8 items-start">
                  {/* Left side - What we do */}
                  <div className="bg-white rounded-lg p-6 border border-gray-200 shadow-sm">
                    <h4 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                      <div className="w-6 h-6 bg-blue-600 rounded-full mr-3"></div>
                      {t('method.phase2.what_we_do', language)}
                    </h4>
                    <div className="space-y-3">
                      {[
                        t('method.phase2.activities.0', language),
                        t('method.phase2.activities.1', language),
                        t('method.phase2.activities.2', language),
                        t('method.phase2.activities.3', language)
                      ].map((item, index) => (
                        <div key={index} className="flex items-start">
                          <svg className="w-4 h-4 text-green-500 mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                          <span className="text-gray-700">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right side - What you receive */}
                  <div className="space-y-6">
                    <div className="bg-white rounded-lg p-6 border border-gray-200 shadow-sm">
                      <h4 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                        <div className="w-6 h-6 bg-green-600 rounded-full mr-3"></div>
                        {t('method.phase2.you_receive', language)}
                      </h4>
                      <div className="space-y-3">
                        {[
                          t('method.phase2.deliverables.0', language),
                          t('method.phase2.deliverables.1', language),
                          t('method.phase2.deliverables.2', language),
                          t('method.phase2.deliverables.3', language)
                        ].map((item, index) => (
                          <div key={index} className="flex items-start">
                            <svg className="w-4 h-4 text-green-500 mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                            <span className="text-gray-700">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Quote/Details */}
                    <div className="bg-blue-50 rounded-lg p-6 border-l-4 border-blue-600">
                      <p className="text-blue-800 italic leading-relaxed">
                        "{t('method.phase2.quote', language)}"
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Phase 3: Deploy */}
            <div ref={deployRef} className="relative">
              <div className={`transition-all duration-1000 ease-out ${
                deployVisible ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-16'
              }`}>
                {/* Phase number indicator */}
                <div className="flex items-center mb-8">
                  <div className="flex items-center">
                    <div className="w-16 h-16 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
                      03
                    </div>
                    <div className="ml-6">
                      <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">{t('method.phase3.detail.title', language)}</h3>
                      <p className="text-blue-600 text-lg">{t('method.phase3.detail.subtitle', language)}</p>
                    </div>
                  </div>
                </div>

                {/* Content grid */}
                <div className="grid lg:grid-cols-2 gap-8 items-start">
                  {/* Left side - What we do */}
                  <div className="bg-white rounded-lg p-6 border border-gray-200 shadow-sm">
                    <h4 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                      <div className="w-6 h-6 bg-blue-600 rounded-full mr-3"></div>
                      {t('method.phase3.what_we_do', language)}
                    </h4>
                    <div className="space-y-3">
                      {[
                        t('method.phase3.activities.0', language),
                        t('method.phase3.activities.1', language),
                        t('method.phase3.activities.2', language),
                        t('method.phase3.activities.3', language)
                      ].map((item, index) => (
                        <div key={index} className="flex items-start">
                          <svg className="w-4 h-4 text-green-500 mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                          <span className="text-gray-700">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right side - What you receive */}
                  <div className="space-y-6">
                    <div className="bg-white rounded-lg p-6 border border-gray-200 shadow-sm">
                      <h4 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                        <div className="w-6 h-6 bg-green-600 rounded-full mr-3"></div>
                        {t('method.phase3.you_receive', language)}
                      </h4>
                      <div className="space-y-3">
                        {[
                          t('method.phase3.deliverables.0', language),
                          t('method.phase3.deliverables.1', language),
                          t('method.phase3.deliverables.2', language),
                          t('method.phase3.deliverables.3', language)
                        ].map((item, index) => (
                          <div key={index} className="flex items-start">
                            <svg className="w-4 h-4 text-green-500 mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                            <span className="text-gray-700">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Quote/Details */}
                    <div className="bg-blue-50 rounded-lg p-6 border-l-4 border-blue-600">
                      <p className="text-blue-800 italic leading-relaxed">
                        "{t('method.phase3.quote', language)}"
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Phase 4: Develop */}
            <div ref={developRef} className="relative">
              <div className={`transition-all duration-1000 ease-out ${
                developVisible ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-16'
              }`}>
                {/* Phase number indicator */}
                <div className="flex items-center mb-8">
                  <div className="flex items-center">
                    <div className="w-16 h-16 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
                      04
                    </div>
                    <div className="ml-6">
                      <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">{t('method.phase4.detail.title', language)}</h3>
                      <p className="text-blue-600 text-lg">{t('method.phase4.detail.subtitle', language)}</p>
                    </div>
                  </div>
                </div>

                {/* Content grid */}
                <div className="grid lg:grid-cols-2 gap-8 items-start">
                  {/* Left side - What we do */}
                  <div className="bg-white rounded-lg p-6 border border-gray-200 shadow-sm">
                    <h4 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                      <div className="w-6 h-6 bg-blue-600 rounded-full mr-3"></div>
                      {t('method.phase4.what_we_do', language)}
                    </h4>
                    <div className="space-y-3">
                      {[
                        t('method.phase4.activities.0', language),
                        t('method.phase4.activities.1', language),
                        t('method.phase4.activities.2', language),
                        t('method.phase4.activities.3', language)
                      ].map((item, index) => (
                        <div key={index} className="flex items-start">
                          <svg className="w-4 h-4 text-green-500 mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                          <span className="text-gray-700">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right side - What you receive */}
                  <div className="space-y-6">
                    <div className="bg-white rounded-lg p-6 border border-gray-200 shadow-sm">
                      <h4 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                        <div className="w-6 h-6 bg-green-600 rounded-full mr-3"></div>
                        {t('method.phase4.you_receive', language)}
                      </h4>
                      <div className="space-y-3">
                        {[
                          t('method.phase4.deliverables.0', language),
                          t('method.phase4.deliverables.1', language),
                          t('method.phase4.deliverables.2', language),
                          t('method.phase4.deliverables.3', language)
                        ].map((item, index) => (
                          <div key={index} className="flex items-start">
                            <svg className="w-4 h-4 text-green-500 mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                            <span className="text-gray-700">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Quote/Details */}
                    <div className="bg-blue-50 rounded-lg p-6 border-l-4 border-blue-600">
                      <p className="text-blue-800 italic leading-relaxed">
                        "{t('method.phase4.quote', language)}"
                      </p>
                    </div>
                  </div>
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
              {t('method.cta.title', language)}
            </h2>
            
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto" dangerouslySetInnerHTML={{
              __html: t('method.cta.subtitle', language)
            }}></p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={handleConnect}
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg transition-colors"
              >
                {t('method.cta.start', language)}
              </button>
              
              <Link
                href={`/${language.toLowerCase()}/tarinat`}
                className="border border-white text-white hover:bg-white hover:text-gray-900 font-semibold py-3 px-8 rounded-lg transition-colors"
              >
                {t('method.cta.stories', language)}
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