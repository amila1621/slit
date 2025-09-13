'use client';

interface WhyChooseConnectSectionProps {
  language?: any;
}

interface Advantage {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
  details: string[];
}

const advantages: Advantage[] = [
  {
    id: 1,
    title: "Local Understanding",
    description: "Deep knowledge of Finnish business culture and values",
    icon: <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>,
    details: [
      "Native understanding of Finnish communication style",
      "Experience with local market dynamics",
      "Knowledge of Finnish business regulations",
      "Cultural sensitivity in messaging"
    ]
  },
  {
    id: 2,
    title: "Technical Excellence", 
    description: "Software engineers, SEO specialists, and marketing experts",
    icon: <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>,
    details: [
      "Full-stack development capabilities",
      "Advanced SEO and performance optimization",
      "Modern frameworks and best practices",
      "Scalable, secure solutions"
    ]
  },
  {
    id: 3,
    title: "Integrated Approach",
    description: "Complete digital transformation, not just websites",
    icon: <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" /></svg>,
    details: [
      "Brand strategy and storytelling",
      "Website development and design",
      "Content marketing and SEO", 
      "Analytics and conversion optimization"
    ]
  },
  {
    id: 4,
    title: "Long-term Partnership",
    description: "Ongoing support for sustainable growth",
    icon: <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" /></svg>,
    details: [
      "Monthly performance reviews",
      "Continuous optimization",
      "Strategic growth planning",
      "Dedicated account management"
    ]
  }
];

export function WhyChooseConnectSection({ language }: WhyChooseConnectSectionProps) {
  return (
    <section className="py-20 px-4" style={{backgroundColor: '#F8FAFC'}}>
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Why Finnish Businesses Choose{' '}
            <span style={{color: '#1E3A8A'}}>Connect</span>
          </h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
            We're not just another digital agency. We're your local partners who understand 
            what it takes to succeed in the Finnish market.
          </p>
        </div>

        {/* Advantages Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {advantages.map((advantage) => (
            <div 
              key={advantage.id}
              className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-shadow duration-300"
            >
              <div className="text-center mb-6">
                <div className="mb-4 flex justify-center text-gray-700">{advantage.icon}</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  {advantage.title}
                </h3>
                <p className="text-lg text-gray-700">
                  {advantage.description}
                </p>
              </div>
              
              <ul className="space-y-3">
                {advantage.details.map((detail, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <div className="w-2 h-2 rounded-full mt-2 flex-shrink-0" style={{backgroundColor: '#1E3A8A'}}></div>
                    <span className="text-gray-600">{detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Stats/Proof Section */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold mb-2" style={{color: '#1E3A8A'}}>50+</div>
              <p className="text-gray-700">Finnish Businesses Served</p>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2" style={{color: '#059669'}}>200%</div>
              <p className="text-gray-700">Average Growth in Leads</p>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2" style={{color: '#0891B2'}}>95%</div>
              <p className="text-gray-700">Client Satisfaction Rate</p>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2" style={{color: '#D97706'}}>3x</div>
              <p className="text-gray-700">Faster Time to Market</p>
            </div>
          </div>
        </div>

        {/* Testimonial Grid */}
        <div className="mt-16 grid md:grid-cols-2 gap-8">
          <div className="bg-white rounded-lg p-6 shadow-lg">
            <blockquote className="text-gray-700 mb-4 italic">
              "Connect understood our Finnish values from day one. They didn't try to change 
              who we are - they helped us express it better online."
            </blockquote>
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-gray-300 rounded-full"></div>
              <div>
                <p className="font-semibold text-gray-900">Jukka Manner</p>
                <p className="text-sm text-gray-600">CEO, Nordic Consulting</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg p-6 shadow-lg">
            <blockquote className="text-gray-700 mb-4 italic">
              "The technical quality is exceptional, but what sets them apart is their 
              deep understanding of Finnish business culture."
            </blockquote>
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-gray-300 rounded-full"></div>
              <div>
                <p className="font-semibold text-gray-900">Sanna Korhonen</p>
                <p className="text-sm text-gray-600">Founder, Helsinki Designs</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}