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
          
        </div>
      </div>
    </section>
  );
}