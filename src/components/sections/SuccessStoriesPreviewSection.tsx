'use client';

interface SuccessStoriesPreviewSectionProps {
  language?: any;
}

interface CaseStudy {
  id: number;
  industry: string;
  challenge: string;
  solution: string;
  result: string;
  image: React.ReactNode;
  metrics: {
    primary: string;
    secondary: string;
  };
}

const caseStudies: CaseStudy[] = [
  {
    id: 1,
    industry: "Local Restaurant",
    challenge: "Invisible online despite 20 years of excellence",
    solution: "Authentic storytelling highlighting family heritage and local ingredients",
    result: "150% increase in online reservations",
    image: <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>,
    metrics: {
      primary: "150% increase in reservations",
      secondary: "200% social media growth"
    }
  },
  {
    id: 2,
    industry: "Consulting Firm", 
    challenge: "Generic website that didn't reflect expertise",
    solution: "Thought leadership positioning and content strategy",
    result: "300% increase in qualified leads",
    image: <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m8 0V6a2 2 0 012 2v6a2 2 0 01-2 2H6a2 2 0 01-2-2V8a2 2 0 012-2V6" /></svg>,
    metrics: {
      primary: "300% increase in qualified leads",
      secondary: "50% higher conversion rate"
    }
  },
  {
    id: 3,
    industry: "E-commerce Artisan",
    challenge: "Beautiful products but poor online sales",
    solution: "Brand storytelling and optimized e-commerce platform", 
    result: "400% increase in online revenue",
    image: <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM7 21h16M5 5l6 6m-6 0l6-6" /></svg>,
    metrics: {
      primary: "400% increase in online revenue",
      secondary: "International expansion achieved"
    }
  }
];

export function SuccessStoriesPreviewSection({ language }: SuccessStoriesPreviewSectionProps) {
  return (
    <section className="py-20 px-4 bg-white">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Real Finnish Businesses, <span style={{color: '#1E3A8A'}}>Real Results</span>
          </h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
            See how we've helped businesses like yours bridge the gap between 
            their authentic story and their ideal customers
          </p>
        </div>

        {/* Case Studies Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {caseStudies.map((study) => (
            <div 
              key={study.id}
              className="bg-white border border-gray-200 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden"
            >
              {/* Industry Header */}
              <div className="p-6" style={{background: 'linear-gradient(to right, #F8FAFC, #E2E8F0)'}}>
                <div className="text-center">
                  <div className="mb-3 flex justify-center text-gray-700">{study.image}</div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    {study.industry}
                  </h3>
                </div>
              </div>
              
              {/* Content */}
              <div className="p-6">
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold mb-2" style={{color: '#DC2626'}}>Challenge:</h4>
                    <p className="text-sm text-gray-600">
                      {study.challenge}
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold mb-2" style={{color: '#1E3A8A'}}>Solution:</h4>
                    <p className="text-sm text-gray-600">
                      {study.solution}
                    </p>
                  </div>
                  
                  <div className="pt-4 border-t border-gray-200">
                    <h4 className="font-semibold mb-3" style={{color: '#059669'}}>Results:</h4>
                    <div className="space-y-2">
                      <div className="p-3 rounded-lg" style={{backgroundColor: '#ECFDF5'}}>
                        <p className="text-sm font-semibold" style={{color: '#059669'}}>
                          {study.metrics.primary}
                        </p>
                      </div>
                      <div className="p-3 rounded-lg" style={{backgroundColor: '#F8FAFC'}}>
                        <p className="text-sm font-semibold" style={{color: '#1E3A8A'}}>
                          {study.metrics.secondary}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="mt-6">
                  <button className="w-full font-semibold text-sm border py-2 px-4 rounded transition-colors" style={{color: '#0891B2', borderColor: '#0891B2'}} onMouseEnter={(e) => {const target = e.target as HTMLButtonElement; target.style.backgroundColor = '#F0F9FF'; target.style.color = '#0891B2'}} onMouseLeave={(e) => {const target = e.target as HTMLButtonElement; target.style.backgroundColor = 'transparent'; target.style.color = '#0891B2'}}>
                    Read Full Story →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Social Proof Quote */}
        <div className="rounded-lg p-8 text-center" style={{backgroundColor: '#F8FAFC'}}>
          <blockquote className="text-xl italic text-gray-700 mb-6">
            "Connect didn't just build us a website - they helped us discover and share 
            the story that made customers choose us over our competitors."
          </blockquote>
          <div className="flex items-center justify-center space-x-4">
            <div className="w-12 h-12 bg-gray-300 rounded-full"></div>
            <div className="text-left">
              <p className="font-semibold text-gray-900">Maria Virtanen</p>
              <p className="text-sm text-gray-600">CEO, Helsinki Artisan Foods</p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <button className="text-white font-semibold py-4 px-8 rounded-lg text-lg transition-colors mr-4" style={{backgroundColor: '#1E3A8A'}} onMouseEnter={(e) => {(e.target as HTMLButtonElement).style.backgroundColor = '#1E40AF'}} onMouseLeave={(e) => {(e.target as HTMLButtonElement).style.backgroundColor = '#1E3A8A'}}>
            See All Success Stories
          </button>
          <button className="border-2 font-semibold py-4 px-8 rounded-lg text-lg transition-colors" style={{borderColor: '#F97316', color: '#F97316'}} onMouseEnter={(e) => {const target = e.target as HTMLButtonElement; target.style.backgroundColor = '#F97316'; target.style.color = 'white'}} onMouseLeave={(e) => {const target = e.target as HTMLButtonElement; target.style.backgroundColor = 'transparent'; target.style.color = '#F97316'}}>
            Start Your Story
          </button>
        </div>
      </div>
    </section>
  );
}