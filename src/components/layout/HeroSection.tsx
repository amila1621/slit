'use client';

interface HeroSectionProps {
  language?: any;
}

export function HeroSection({ language }: HeroSectionProps) {
  return (
    <section className="bg-gradient-to-br from-slate-50 to-gray-100 py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          {/* Content Side */}
          <div className="lg:w-1/2 text-center lg:text-left">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              We build more than websites - we build the bridge between your{' '}
              <span className="text-blue-800">authentic business story</span>{' '}
              and the customers who need to hear it
            </h1>
            <p className="text-xl text-gray-600 mb-6 leading-relaxed">
              The Finnish digital agency where software engineering meets storytelling
            </p>
            <p className="text-lg text-gray-500 mb-8">
              Transforming solo entrepreneurs and small businesses into digital leaders
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button className="bg-blue-800 hover:bg-blue-900 text-white font-semibold py-4 px-8 rounded-lg text-lg transition-colors" style={{backgroundColor: '#1E3A8A'}}>
                Discover Your Story
              </button>
              <button 
                className="border-2 font-semibold py-4 px-8 rounded-lg text-lg transition-colors hover:text-white" 
                style={{borderColor: '#F97316', color: '#F97316'}}
                onMouseEnter={(e) => {
                  const target = e.target as HTMLButtonElement;
                  target.style.backgroundColor = '#F97316';
                  target.style.color = 'white';
                }} 
                onMouseLeave={(e) => {
                  const target = e.target as HTMLButtonElement;
                  target.style.backgroundColor = 'transparent';
                  target.style.color = '#F97316';
                }}
              >
                See Our Work
              </button>
            </div>
            
            {/* Trust Indicators */}
            <div className="mt-8 pt-8 border-t border-gray-200">
              <p className="text-sm text-gray-500 mb-4">Trusted by 50+ Finnish businesses</p>
              {/* Placeholder for client logos */}
              <div className="flex justify-center lg:justify-start space-x-6 opacity-60">
                <div className="w-20 h-8 bg-gray-200 rounded"></div>
                <div className="w-20 h-8 bg-gray-200 rounded"></div>
                <div className="w-20 h-8 bg-gray-200 rounded"></div>
              </div>
            </div>
          </div>
          
          {/* Visual Side */}
          <div className="lg:w-1/2">
            <div className="relative">
              {/* Placeholder for hero image/illustration */}
              <div className="w-full h-96 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg flex items-center justify-center" style={{background: 'linear-gradient(to bottom right, #F8FAFC, #E2E8F0)'}}>
                <div className="text-center">
                  <div className="w-24 h-24 rounded-full mx-auto mb-4 flex items-center justify-center" style={{backgroundColor: '#1E3A8A'}}>
                    <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                    </svg>
                  </div>
                  <p className="text-gray-600">Bridge/Connection Visual</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}