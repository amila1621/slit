'use client';

import { useState } from 'react';
import Image from 'next/image';
import { SimpleParticles } from '@/components/effects/SimpleParticles';

interface HeroSectionProps {
  language?: any;
}

export function HeroSection({ language }: HeroSectionProps) {
  const [showConnections, setShowConnections] = useState(false);

  const handleConnect = () => {
    setShowConnections(true);
    // Lines stay visible until page refresh
  };

  return (
    <section className="relative bg-gradient-to-br from-slate-50 to-gray-100 py-12 px-4 min-h-[700px] max-h-[700px] flex items-center overflow-hidden">
      {/* Particles Background */}
      <SimpleParticles className="opacity-80" showLines={showConnections} />
      
      {/* Content */}
      <div className="relative z-10 container mx-auto max-w-6xl">
        <div className="flex flex-col lg:flex-row items-center gap-8">
          {/* Image on Left */}
          <div className="lg:w-1/2 flex justify-center lg:justify-start">
            <div className="relative w-full max-w-sm">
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
          <div className="lg:w-1/2 text-center lg:text-left">
            {/* Title */}
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 leading-tight">
              We build more than websites - we build the bridge between your{' '}
              <span className="text-blue-800">authentic business story</span>{' '}
              and the customers who need to hear it
            </h1>
            
            {/* Subtitle and Description */}
            <p className="text-lg text-gray-600 mb-2 leading-relaxed">
              The Finnish digital agency where software engineering meets storytelling
            </p>
            <p className="text-base text-gray-500 mb-6">
              Transforming solo entrepreneurs and small businesses into digital leaders
            </p>
            
            {/* Connect Button */}
            <div className="mb-6">
              <button 
                className="bg-blue-800 hover:bg-blue-900 text-white font-semibold py-3 px-10 rounded-lg text-lg transition-colors" 
                style={{backgroundColor: '#1E3A8A'}}
                onClick={handleConnect}
                disabled={showConnections}
              >
                {showConnections ? 'Connected' : 'Connect'}
              </button>
            </div>
            
            {/* Trust Indicators */}
            <div className="pt-4 border-t border-gray-200">
              <p className="text-xs text-gray-500 mb-3">Trusted by 50+ Finnish businesses</p>
              {/* Placeholder for client logos */}
              <div className="flex justify-center lg:justify-start space-x-4 opacity-60">
                <div className="w-16 h-6 bg-gray-200 rounded"></div>
                <div className="w-16 h-6 bg-gray-200 rounded"></div>
                <div className="w-16 h-6 bg-gray-200 rounded"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}