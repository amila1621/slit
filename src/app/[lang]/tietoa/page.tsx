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
            
            <p className="text-xl md:text-2xl text-gray-700 mb-8 max-w-4xl mx-auto">
              We are a team of energetic, creative individuals working together towards one goal: <strong>"Do More, Be More"</strong>
            </p>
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
                Who We Are
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Born from a shared vision to bridge the digital divide and empower businesses worldwide
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Our Beginning</h3>
                <p className="text-gray-700 mb-6 leading-relaxed">
                  Connect Digital Agency emerged from a simple yet powerful belief: every business deserves to thrive in the digital age, 
                  regardless of size, location, or resources. We are a collective of passionate creatives, strategic thinkers, 
                  and technical innovators who saw an opportunity to democratize digital excellence.
                </p>
                <p className="text-gray-700 mb-6 leading-relaxed">
                  What started as a small group of like-minded professionals has evolved into a dynamic, global team united by 
                  our core philosophy: <span className="text-blue-600 font-semibold">"Do More, Be More."</span> This isn't just our motto—it's 
                  our commitment to pushing boundaries, exceeding expectations, and continuously evolving.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  We believe that when businesses do more and become more, entire communities flourish. Every project we undertake 
                  is an opportunity to create ripple effects of positive change.
                </p>
              </div>
              
              <div className="relative">
                <div className="bg-blue-50 rounded-2xl p-8 border border-blue-100">
                  <blockquote className="text-xl italic text-gray-800 mb-4">
                    "We don't just build digital solutions—we craft experiences that transform how businesses connect with their audiences."
                  </blockquote>
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold mr-4">
                      C
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">Connect Team</p>
                      <p className="text-gray-600 text-sm">Digital Transformation Specialists</p>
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
                What We Do
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                We connect people, businesses, and opportunities through innovative digital solutions
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
              <div className="text-center p-6 bg-white rounded-lg shadow-sm border border-gray-100">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Connect Businesses</h3>
                <p className="text-gray-600">We bridge the gap between businesses and their digital potential, creating meaningful connections that drive growth.</p>
              </div>

              <div className="text-center p-6 bg-white rounded-lg shadow-sm border border-gray-100">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Connect People</h3>
                <p className="text-gray-600">Through compelling storytelling and user-centered design, we help businesses create authentic connections with their audiences.</p>
              </div>

              <div className="text-center p-6 bg-white rounded-lg shadow-sm border border-gray-100">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Connect Opportunities</h3>
                <p className="text-gray-600">We identify and unlock digital opportunities that transform challenges into competitive advantages.</p>
              </div>
            </div>

            <div className="bg-blue-600 rounded-2xl p-8 md:p-12 text-white text-center">
              <h3 className="text-2xl md:text-3xl font-bold mb-4">Our Mission</h3>
              <p className="text-xl mb-6 opacity-90">
                To empower businesses worldwide by connecting them with digital solutions that amplify their unique stories, 
                expand their reach, and accelerate their growth.
              </p>
              <p className="text-lg opacity-80">
                We believe every business has a story worth telling and an audience waiting to connect. 
                Our job is to make that connection happen.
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
                Our Global Presence
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Three strategic locations, one unified mission—delivering exceptional digital solutions around the clock
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {/* Sri Lanka - Back Office */}
              <div className="text-center p-8 bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl border border-green-100">
                <div className="w-20 h-20 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 7.172V5L8 4z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Sri Lanka</h3>
                <p className="text-green-600 font-semibold mb-4">Back Office Hub</p>
                <p className="text-gray-700 mb-4">
                  Our technical powerhouse where innovation meets execution. Home to our development teams, 
                  quality assurance specialists, and operational support.
                </p>
                <ul className="text-sm text-gray-600 space-y-2">
                  <li className="flex items-center justify-center">
                    <svg className="w-4 h-4 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    Technical Development
                  </li>
                  <li className="flex items-center justify-center">
                    <svg className="w-4 h-4 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    Quality Assurance
                  </li>
                  <li className="flex items-center justify-center">
                    <svg className="w-4 h-4 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    24/7 Support Operations
                  </li>
                </ul>
              </div>

              {/* Finland - Business Hub */}
              <div className="text-center p-8 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl border border-blue-100">
                <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Finland</h3>
                <p className="text-blue-600 font-semibold mb-4">Business Hub</p>
                <p className="text-gray-700 mb-4">
                  Our strategic command center where business vision meets market reality. Leading client relationships, 
                  strategic planning, and market development.
                </p>
                <ul className="text-sm text-gray-600 space-y-2">
                  <li className="flex items-center justify-center">
                    <svg className="w-4 h-4 text-blue-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    Strategic Consulting
                  </li>
                  <li className="flex items-center justify-center">
                    <svg className="w-4 h-4 text-blue-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    Client Relations
                  </li>
                  <li className="flex items-center justify-center">
                    <svg className="w-4 h-4 text-blue-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    Market Development
                  </li>
                </ul>
              </div>

              {/* Australia - Business Hub */}
              <div className="text-center p-8 bg-gradient-to-br from-orange-50 to-amber-50 rounded-2xl border border-orange-100">
                <div className="w-20 h-20 bg-orange-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Australia</h3>
                <p className="text-orange-600 font-semibold mb-4">Business Hub</p>
                <p className="text-gray-700 mb-4">
                  Our Asia-Pacific gateway where innovation meets opportunity. Driving regional expansion, 
                  partnerships, and delivering localized solutions.
                </p>
                <ul className="text-sm text-gray-600 space-y-2">
                  <li className="flex items-center justify-center">
                    <svg className="w-4 h-4 text-orange-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    Regional Expansion
                  </li>
                  <li className="flex items-center justify-center">
                    <svg className="w-4 h-4 text-orange-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    Partnership Development
                  </li>
                  <li className="flex items-center justify-center">
                    <svg className="w-4 h-4 text-orange-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    Local Market Insights
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-12 text-center">
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                This global setup enables us to provide round-the-clock service, combine diverse perspectives, 
                and deliver solutions that are both technically excellent and culturally relevant.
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
                Our Values
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                The principles that guide everything we do and every decision we make
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center p-6">
                <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-xl">DO</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Do More</h3>
                <p className="text-gray-600">
                  We consistently exceed expectations, going beyond the brief to deliver extraordinary results.
                </p>
              </div>

              <div className="text-center p-6">
                <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-xl">BE</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Be More</h3>
                <p className="text-gray-600">
                  We continuously evolve, learn, and push boundaries to become better versions of ourselves.
                </p>
              </div>

              <div className="text-center p-6">
                <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Innovation</h3>
                <p className="text-gray-600">
                  We embrace new technologies and creative approaches to solve complex challenges.
                </p>
              </div>

              <div className="text-center p-6">
                <div className="w-16 h-16 bg-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Connection</h3>
                <p className="text-gray-600">
                  We build meaningful relationships and create authentic connections between brands and people.
                </p>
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
              Ready to Connect with Us?
            </h2>
            
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Join the growing community of businesses who have chosen to <span className="text-white font-semibold">Do More and Be More</span> with Connect Digital Agency.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={handleConnect}
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg transition-colors"
              >
                Start Your Journey
              </button>
              
              <Link
                href={`/${language.toLowerCase()}/metodimme`}
                className="border border-white text-white hover:bg-white hover:text-gray-900 font-semibold py-3 px-8 rounded-lg transition-colors"
              >
                Learn Our Method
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