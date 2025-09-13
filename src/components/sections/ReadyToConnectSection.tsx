'use client';

interface ReadyToConnectSectionProps {
  language?: any;
}

export function ReadyToConnectSection({ language }: ReadyToConnectSectionProps) {
  return (
    <section className="py-20 px-4" style={{background: 'linear-gradient(to bottom right, #1E3A8A, #1E40AF)'}}>
      <div className="container mx-auto max-w-4xl text-center">
        <div className="text-white">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Ready to Bridge the Gap Between Your Story and Your Customers?
          </h2>
          <p className="text-xl mb-12 opacity-90 leading-relaxed">
            Start with a free 30-minute consultation where we'll assess your business story, 
            review market opportunities, and provide personalized recommendations.
          </p>
          
          {/* Consultation Offer */}
          <div className="backdrop-blur-sm rounded-lg p-8 mb-12" style={{backgroundColor: 'rgba(255, 255, 255, 0.1)'}}>
            <h3 className="text-2xl font-semibold mb-6">
              What's Included in Your Free Consultation:
            </h3>
            <div className="grid md:grid-cols-3 gap-6 text-left">
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-1" style={{backgroundColor: '#059669'}}>
                  <span className="text-white text-sm font-bold">✓</span>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Business Story Assessment</h4>
                  <p className="text-sm opacity-90">
                    We'll help you identify what makes your business unique and how to communicate it effectively.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-1" style={{backgroundColor: '#059669'}}>
                  <span className="text-white text-sm font-bold">✓</span>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Market Opportunity Review</h4>
                  <p className="text-sm opacity-90">
                    Analysis of your competitive landscape and digital opportunities in the Finnish market.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-1" style={{backgroundColor: '#059669'}}>
                  <span className="text-white text-sm font-bold">✓</span>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Personalized Recommendations</h4>
                  <p className="text-sm opacity-90">
                    Specific, actionable strategies tailored to your business goals and resources.
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <button className="bg-white font-semibold py-4 px-8 rounded-lg text-lg transition-colors" style={{color: '#1E3A8A'}} onMouseEnter={(e) => {(e.target as HTMLButtonElement).style.backgroundColor = '#F8FAFC'}} onMouseLeave={(e) => {(e.target as HTMLButtonElement).style.backgroundColor = 'white'}}>
              Book Your Free Consultation
            </button>
            <button className="border-2 border-white text-white font-semibold py-4 px-8 rounded-lg text-lg transition-colors" onMouseEnter={(e) => {const target = e.target as HTMLButtonElement; target.style.backgroundColor = 'white'; target.style.color = '#1E3A8A'}} onMouseLeave={(e) => {const target = e.target as HTMLButtonElement; target.style.backgroundColor = 'transparent'; target.style.color = 'white'}}>
              Download Our Story Discovery Guide
            </button>
          </div>
          
          {/* Trust & No Pressure */}
          <div className="pt-8" style={{borderTop: '1px solid rgba(255, 255, 255, 0.2)'}}>
            <div className="grid md:grid-cols-3 gap-6 text-sm opacity-90">
              <div className="flex items-center justify-center space-x-2">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728L5.636 5.636" />
                </svg>
                <span>No sales pitch</span>
              </div>
              <div className="flex items-center justify-center space-x-2">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
                <span>Just valuable insights</span>
              </div>
              <div className="flex items-center justify-center space-x-2">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                </svg>
                <span>Actionable recommendations</span>
              </div>
            </div>
          </div>
          
          {/* Meeting Options */}
          <div className="mt-12 rounded-lg p-6" style={{backgroundColor: 'rgba(255, 255, 255, 0.05)'}}>
            <h4 className="text-lg font-semibold mb-4">Flexible Meeting Options:</h4>
            <div className="flex flex-col sm:flex-row gap-4 justify-center text-sm">
              <div className="flex items-center space-x-2">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
                <span>In-person (Helsinki area)</span>
              </div>
              <div className="flex items-center space-x-2">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                <span>Video call (anywhere in Finland)</span>
              </div>
              <div className="flex items-center space-x-2">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>30-60 minutes</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}