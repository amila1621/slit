'use client';

import { useState } from 'react';

interface ConnectMethodSectionProps {
  language?: any;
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

const phases: Phase[] = [
  {
    id: 1,
    title: "Discover",
    description: "Uncover your authentic business story and market position",
    details: "We conduct deep interviews to understand your heritage, values, and unique approach. Through market analysis and brand audit, we identify what makes your business truly special.",
    icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>,
    color: "bg-blue-800",
    colorStyle: "#1E3A8A"
  },
  {
    id: 2,
    title: "Design", 
    description: "Craft your digital narrative and technical architecture",
    details: "We develop your brand messaging framework and create website wireframes that tell your story. Our SEO strategy ensures your authentic narrative reaches the right audience.",
    icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>,
    color: "bg-green-600",
    colorStyle: "#059669"
  },
  {
    id: 3,
    title: "Deploy",
    description: "Build and launch your complete digital solution", 
    details: "Custom development brings your story to life with responsive design and performance optimization. We create content and integrate all necessary marketing tools.",
    icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>,
    color: "bg-orange-500",
    colorStyle: "#F97316"
  },
  {
    id: 4,
    title: "Develop",
    description: "Continuous optimization and growth",
    details: "Monthly performance reviews and strategic consultations keep your digital presence growing. We provide ongoing content updates and technical maintenance.",
    icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>,
    color: "bg-yellow-600",
    colorStyle: "#D97706"
  }
];

export function ConnectMethodSection({ language }: ConnectMethodSectionProps) {
  const [activePhase, setActivePhase] = useState<number>(1);

  return (
    <section className="py-20 px-4 bg-gray-50">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            The <span style={{color: '#1E3A8A'}}>Connect Method</span>
          </h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
            Our proven 4-phase process transforms businesses from invisible to irresistible
          </p>
        </div>

        {/* Phase Timeline */}
        <div className="mb-12">
          <div className="flex flex-col md:flex-row justify-between items-center md:items-start space-y-8 md:space-y-0 md:space-x-4">
            {phases.map((phase, index) => (
              <div key={phase.id} className="relative flex-1">
                {/* Phase Card */}
                <div 
                  className={`cursor-pointer transition-all duration-300 ${
                    activePhase === phase.id 
                      ? 'transform scale-105' 
                      : 'hover:transform hover:scale-102'
                  }`}
                  onClick={() => setActivePhase(phase.id)}
                >
                  <div 
                    className={`p-6 rounded-lg shadow-lg bg-white border-2 ${
                      activePhase === phase.id 
                        ? 'shadow-xl' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    style={activePhase === phase.id ? {borderColor: '#0891B2', borderWidth: '2px'} : {}}
                  >
                    <div className={`w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center text-white`} style={{backgroundColor: phase.colorStyle}}>
                      {phase.icon}
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      Phase {phase.id}: {phase.title}
                    </h3>
                    <p className="text-gray-600 text-sm">
                      {phase.description}
                    </p>
                  </div>
                </div>

                {/* Connector Line */}
                {index < phases.length - 1 && (
                  <div className="hidden md:block absolute top-8 -right-2 w-4 h-0.5 bg-gray-300 z-10"></div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Active Phase Details */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          {phases.map((phase) => (
            activePhase === phase.id && (
              <div key={phase.id} className="text-center">
                <div className={`w-20 h-20 rounded-full mx-auto mb-6 flex items-center justify-center text-white`} style={{backgroundColor: phase.colorStyle}}>
                  {phase.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Phase {phase.id}: {phase.title}
                </h3>
                <p className="text-lg text-gray-700 max-w-3xl mx-auto leading-relaxed">
                  {phase.details}
                </p>
              </div>
            )
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <button className="text-white font-semibold py-4 px-8 rounded-lg text-lg transition-colors" style={{backgroundColor: '#1E3A8A'}} onMouseEnter={(e) => {(e.target as HTMLButtonElement).style.backgroundColor = '#1E40AF'}} onMouseLeave={(e) => {(e.target as HTMLButtonElement).style.backgroundColor = '#1E3A8A'}}>
            Learn More About Our Method
          </button>
        </div>
      </div>
    </section>
  );
}