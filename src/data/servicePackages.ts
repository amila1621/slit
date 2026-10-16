export interface ServicePackage {
  id: string;
  category: string;
  name: string;
  investment: string;
  timeline: string;
  perfectFor: string;
  description: string;
  features: string[];
  technicalSpecs?: string[];
  deliverables?: string[];
  ongoingOption?: string;
  slug: string;
  priority: number;
}

export interface ServiceCategory {
  id: string;
  name: string;
  title: string;
  subtitle: string;
  description: string;
  icon: string;
  slug: string;
}

export const serviceCategories: ServiceCategory[] = [
  {
    id: 'website-development',
    name: 'Website Development',
    title: 'Custom Websites',
    subtitle: 'Built for Businesses',
    description: 'Professional websites that tell your story and grow your business with authentic design and quality',
    icon: '<svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>',
    slug: 'website-development'
  },
  {
    id: 'brand-positioning',
    name: 'Brand Positioning',
    title: 'Strategic Branding',
    subtitle: 'Authentic Identity',
    description: 'Define your unique position in the market and connect with customers who share your values',
    icon: '<svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>',
    slug: 'brand-positioning'
  },
  {
    id: 'seo-optimization',
    name: 'Local SEO',
    title: 'Local Search',
    subtitle: 'Get found nearby',
    description: 'Help customers in your area find you on Google search and Google Maps',
    icon: '<svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>',
    slug: 'seo-optimization'
  },
  {
    id: 'system-design',
    name: 'System Architecture',
    title: 'Scalable Systems',
    subtitle: 'Built for Growth',
    description: 'Robust system architecture and design that scales with your business needs and Finnish quality standards',
    icon: '<svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4" /></svg>',
    slug: 'system-design'
  },
  {
    id: 'it-infrastructure',
    name: 'Tourism IT Support',
    title: 'Tourism-Ready Technology',
    subtitle: 'Seasonal Support Excellence',
    description: 'Specialized IT support for tourism businesses with seasonal demands, guest technology, and industry-specific software needs',
    icon: '<svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" /></svg>',
    slug: 'it-infrastructure'
  },
  {
    id: 'app-development',
    name: 'App Development',
    title: 'Mobile Solutions',
    subtitle: 'Engage Your Customers',
    description: 'Custom mobile applications that provide exceptional user experiences and drive business results',
    icon: '<svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a1 1 0 001-1V4a1 1 0 00-1-1H8a1 1 0 00-1 1v16a1 1 0 001 1z" /></svg>',
    slug: 'app-development'
  },
  {
    id: 'ai-integration',
    name: 'Business AI Integration',
    title: 'Practical AI',
    subtitle: 'Less routine work',
    description: 'Practical AI tools that take routine work off small businesses, with clear rules on data and privacy',
    icon: '<svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>',
    slug: 'ai-integration'
  },
  {
    id: 'digital-consulting',
    name: 'Digital Consulting',
    title: 'Strategic Guidance',
    subtitle: 'Navigate Digital Change',
    description: 'Expert digital transformation consulting that helps businesses grow sustainably in the digital age',
    icon: '<svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>',
    slug: 'digital-consulting'
  }
];

export const servicePackages: ServicePackage[] = [
  // Website Development
  {
    id: 'essential-website',
    category: 'website-development',
    name: 'Essential Website Package',
    investment: '€2,500 - €4,500',
    timeline: '3-4 weeks',
    perfectFor: 'Solo entrepreneurs, small local businesses',
    description: 'Perfect starting point for businesses establishing their digital presence with professional design and essential features.',
    features: [
      '5-8 page responsive website (Home, About, Services, Contact, etc.)',
      'Mobile-first design',
      'Basic SEO setup and optimization',
      'Contact form integration',
      'Google Analytics setup',
      '3 month post-launch support',
      'Content management training'
    ],
    technicalSpecs: [
      'Next.js development',
      'Custom design (no templates)',
      'SSL certificate and security setup',
      'Basic performance optimization',
      'Cross-browser compatibility'
    ],
    slug: 'essential-website',
    priority: 1
  },
  {
    id: 'professional-website',
    category: 'website-development',
    name: 'Professional Website Package',
    investment: '€4,500 - €8,000',
    timeline: '4-6 weeks',
    perfectFor: 'Established businesses, professional services',
    description: 'Advanced website solution with custom functionality and enhanced features for growing businesses.',
    features: [
      'Everything in Essential PLUS:',
      '10-15 pages with advanced functionality',
      'Custom animations and interactions',
      'Advanced SEO optimization',
      'Blog/news system integration',
      'Newsletter signup integration',
      'Social media integration',
      'Multi-language support (Automation AI translation)',
      '3 months post-launch support',
      'Advanced analytics setup'
    ],
    technicalSpecs: [
      'Custom backend development',
      'Content Management System (CMS)',
      'Advanced security features',
      'Performance optimization',
      'Image optimization and CDN setup'
    ],
    slug: 'professional-website',
    priority: 2
  },
  {
    id: 'enterprise-website',
    category: 'website-development',
    name: 'Enterprise Website Package',
    investment: '€8,000 - €15,000',
    timeline: '6-10 weeks',
    perfectFor: 'Growing companies, complex business needs',
    description: 'Comprehensive enterprise solution with unlimited features and advanced integrations.',
    features: [
      'Everything in Professional PLUS:',
      'Unlimited pages and custom functionality',
      'E-commerce integration (if needed)',
      'Advanced user authentication',
      'Custom integrations (CRM, ERP, etc.)',
      'Advanced analytics and reporting',
      'A/B testing setup',
      '4 months premium support',
      'Staff training and documentation',
      'Custom admin dashboard'
    ],
    technicalSpecs: [
      'Full-stack custom development',
      'Database design and optimization',
      'API integrations',
      'Advanced security and compliance',
      'Load balancing and scalability planning'
    ],
    slug: 'enterprise-website',
    priority: 3
  },

  // Brand Positioning
  {
    id: 'brand-foundation',
    category: 'brand-positioning',
    name: 'Brand Foundation Package',
    investment: '€1,500 - €3,000',
    timeline: '2-3 weeks',
    perfectFor: 'New businesses, rebranding needs',
    description: 'Establish a strong brand foundation with clear messaging and positioning strategy.',
    features: [
      'Business story discovery',
      'Competitor analysis and market research',
      'Brand messaging framework',
      'Value proposition development',
      'Target audience definition',
      'Basic brand guidelines document',
      'Logo concept and feedback session'
    ],
    deliverables: [
      'Brand Strategy Document',
      'Messaging Framework',
      'Basic Brand Guidelines',
      'Competitor Analysis Report',
      'Implementation Roadmap'
    ],
    slug: 'brand-foundation',
    priority: 1
  },
  {
    id: 'complete-brand-strategy',
    category: 'brand-positioning',
    name: 'Complete Brand Strategy Package',
    investment: '€3,000 - €6,000',
    timeline: '4-6 weeks',
    perfectFor: 'Established businesses, market expansion',
    description: 'Comprehensive brand strategy for businesses ready to scale and expand their market presence.',
    features: [
      'Everything in Foundation PLUS:',
      'Extended story discovery',
      'Customer journey mapping',
      'Brand voice and tone guidelines',
      'Content strategy framework',
      'Marketing message templates',
      'Brand positioning statement',
      'Go-to-market strategy',
      'Brand implementation plan'
    ],
    deliverables: [
      'Comprehensive Brand Strategy',
      'Content Strategy Document',
      'Marketing Message Templates',
      'Brand Implementation Timeline',
      'Customer Persona Profiles'
    ],
    slug: 'complete-brand-strategy',
    priority: 2
  },
  {
    id: 'strategic-brand-transformation',
    category: 'brand-positioning',
    name: 'Strategic Brand Transformation Package',
    investment: '€6,000 - €12,000',
    timeline: '6-10 weeks',
    perfectFor: 'Companies undergoing major changes, market leaders',
    description: 'Complete brand transformation for organizations ready to lead their market.',
    features: [
      'Everything in Complete PLUS:',
      'Full market analysis and insights',
      'Brand architecture development',
      'Stakeholder interview process',
      'Brand experience design',
      'Employee brand training materials',
      'Crisis communication strategy',
      'Brand performance metrics setup',
      'Ongoing brand consulting (3 months)'
    ],
    deliverables: [
      'Master Brand Strategy',
      'Brand Architecture Framework',
      'Employee Brand Guidelines',
      'Crisis Communication Plan',
      'Brand Monitoring Dashboard',
      'Training Materials and Workshops'
    ],
    slug: 'strategic-brand-transformation',
    priority: 3
  },

  // SEO Optimization
  {
    id: 'local-seo-boost',
    category: 'seo-optimization',
    name: 'Local SEO Start',
    investment: '€800 - €1,500',
    timeline: '2-3 weeks',
    perfectFor: 'Local businesses, service providers',
    description: 'Get found by local customers with targeted local SEO optimization.',
    features: [
      'Google My Business optimization',
      'Local directory submissions',
      'On-page SEO audit and fixes',
      'Local keyword research and optimization',
      'Review management setup',
      'Local citation building',
      'Basic SEO analytics setup'
    ],
    ongoingOption: '€200-400/month for maintenance',
    slug: 'local-seo-boost',
    priority: 1
  },
  {
    id: 'professional-seo',
    category: 'seo-optimization',
    name: 'Local SEO Growth',
    investment: '€1,500 - €3,500',
    timeline: '4-6 weeks',
    perfectFor: 'Businesses targeting broader markets',
    description: 'Comprehensive SEO strategy to improve rankings and organic traffic.',
    features: [
      'Everything in Local PLUS:',
      'Comprehensive SEO audit',
      'Technical SEO optimization',
      'Content optimization strategy',
      'Competitor SEO analysis',
      'Link building strategy',
      'Advanced keyword research',
      'SEO content calendar',
      'Monthly reporting setup'
    ],
    ongoingOption: '€400-800/month for management',
    slug: 'professional-seo',
    priority: 2
  },
  {
    id: 'enterprise-seo',
    category: 'seo-optimization',
    name: 'Multi-location and Online Store SEO',
    investment: '€3,500 - €7,000',
    timeline: '6-10 weeks',
    perfectFor: 'Large businesses, e-commerce, multiple locations',
    description: 'Advanced SEO solution for complex websites and enterprise needs.',
    features: [
      'Everything in Professional PLUS:',
      'Multi-location SEO setup',
      'E-commerce SEO optimization',
      'International SEO strategy',
      'Advanced technical audits',
      'Schema markup implementation',
      'Core Web Vitals optimization',
      'Advanced analytics and tracking',
      'Dedicated SEO consultant'
    ],
    ongoingOption: '€800-1,500/month for full management',
    slug: 'enterprise-seo',
    priority: 3
  },

  // System Design
  {
    id: 'system-architecture-planning',
    category: 'system-design',
    name: 'System Architecture Planning',
    investment: '€2,000 - €4,000',
    timeline: '2-3 weeks',
    perfectFor: 'Growing businesses, new tech projects',
    description: 'Strategic system architecture planning for scalable business growth.',
    features: [
      'Current system audit and analysis',
      'Future needs assessment',
      'System architecture design',
      'Technology stack recommendations',
      'Scalability planning',
      'Security architecture design',
      'Integration planning',
      'Implementation roadmap'
    ],
    deliverables: [
      'System Architecture Document',
      'Technology Recommendations',
      'Security Design Document',
      'Implementation Timeline',
      'Cost Analysis and ROI Projections'
    ],
    slug: 'system-architecture-planning',
    priority: 1
  },
  {
    id: 'complete-system-design',
    category: 'system-design',
    name: 'Complete System Design Package',
    investment: '€4,000 - €8,000',
    timeline: '4-6 weeks',
    perfectFor: 'Complex business needs, enterprise-level planning',
    description: 'Comprehensive system design for complex enterprise requirements.',
    features: [
      'Everything in Architecture Planning PLUS:',
      'Database design and optimization',
      'API design and documentation',
      'User experience flow mapping',
      'Performance optimization planning',
      'Disaster recovery planning',
      'Compliance and security review',
      'Team training and documentation',
      '3 months implementation support'
    ],
    deliverables: [
      'Master System Design (100+ pages)',
      'Database Schema and Documentation',
      'API Documentation',
      'Security Compliance Report',
      'Disaster Recovery Plan',
      'Implementation Support'
    ],
    slug: 'complete-system-design',
    priority: 2
  },

  // IT Infrastructure
  {
    id: 'basic-it-support',
    category: 'it-infrastructure',
    name: 'Starter',
    investment: '€300 - €600/month',
    timeline: 'Ongoing',
    perfectFor: 'Small tourism operations (1-10 employees)',
    description: 'Essential IT support tailored for small tourism businesses with basic technology needs.',
    features: [
      'Tourism booking system support',
      'Guest WiFi network management', 
      'Basic cybersecurity protection',
      'Email and communication tools',
      'Payment system basic support',
      'Monthly system health reports',
      'Remote troubleshooting support',
      'Basic tourism software assistance'
    ],
    slug: 'basic-it-support',
    priority: 1
  },
  {
    id: 'professional-it-management',
    category: 'it-infrastructure',
    name: 'Professional',
    investment: '€600 - €1,200/month',
    timeline: 'Ongoing',
    perfectFor: 'Established tourism businesses (10-50 employees)',
    description: 'Comprehensive IT management designed for growing tourism operations with seasonal demands.',
    features: [
      'Everything in Starter PLUS:',
      '24/7 priority support during peak season',
      'Property management system integration',
      'Advanced guest data security',
      'Seasonal capacity planning',
      'Multi-language technical support',
      'Tourism software optimization',
      'Staff technology training',
      'Backup and disaster recovery'
    ],
    slug: 'professional-it-management',
    priority: 2
  },
  {
    id: 'enterprise-it-management',
    category: 'it-infrastructure',
    name: 'Premium',
    investment: '€1,200 - €2,500/month',
    timeline: 'Ongoing',
    perfectFor: 'Large tourism enterprises (50+ employees)',
    description: 'Enterprise-grade IT solutions for major tourism operations with complex multi-location needs.',
    features: [
      'Everything in Professional PLUS:',
      'Dedicated tourism IT specialist',
      'Multi-location system management',
      'Advanced analytics and reporting',
      'Custom tourism software integrations',
      'Arctic-ready technology solutions',
      '1-hour emergency response guarantee',
      'On-site support availability',
      'Quarterly strategic technology reviews'
    ],
    slug: 'enterprise-it-management',
    priority: 3
  },

  // App Development
  {
    id: 'simple-mobile-app',
    category: 'app-development',
    name: 'Simple Mobile App Package',
    investment: '€5,000 - €12,000',
    timeline: '8-12 weeks',
    perfectFor: 'Basic business needs, simple functionality',
    description: 'Essential mobile app development for iOS and Android platforms.',
    features: [
      'iOS and Android app development',
      '5-10 core features',
      'Basic user authentication',
      'Simple data management',
      'App store submission',
      'Basic analytics integration',
      '3 months post-launch support',
      'User documentation'
    ],
    technicalSpecs: [
      'React Native or Flutter development',
      'Cloud database integration',
      'Basic push notifications',
      'Offline functionality (limited)'
    ],
    slug: 'simple-mobile-app',
    priority: 1
  },
  {
    id: 'professional-mobile-app',
    category: 'app-development',
    name: 'Professional Mobile App Package',
    investment: '€12,000 - €25,000',
    timeline: '12-16 weeks',
    perfectFor: 'Complex business apps, customer-facing solutions',
    description: 'Advanced mobile application with custom features and integrations.',
    features: [
      'Everything in Simple PLUS:',
      '15-25 advanced features',
      'Custom backend development',
      'Advanced user management',
      'Payment integration',
      'Real-time functionality',
      'Advanced analytics',
      'Push notification system',
      '6 months premium support',
      'Admin dashboard'
    ],
    technicalSpecs: [
      'Native iOS/Android development',
      'Custom API development',
      'Advanced security features',
      'Third-party integrations',
      'Performance optimization'
    ],
    slug: 'professional-mobile-app',
    priority: 2
  },
  {
    id: 'enterprise-mobile-app',
    category: 'app-development',
    name: 'Enterprise Mobile App Package',
    investment: '€25,000 - €50,000+',
    timeline: '16-24+ weeks',
    perfectFor: 'Complex enterprise solutions, market-leading apps',
    description: 'Enterprise-grade mobile application with unlimited features and scalability.',
    features: [
      'Everything in Professional PLUS:',
      'Unlimited features and complexity',
      'Multi-platform development',
      'Advanced integrations',
      'Custom analytics platform',
      'White-label options',
      'Advanced security and compliance',
      '12 months enterprise support',
      'Staff training and documentation',
      'Ongoing development partnership'
    ],
    technicalSpecs: [
      'Full-stack custom development',
      'Enterprise-grade security',
      'Scalable architecture',
      'Advanced analytics and AI',
      'Multi-region deployment'
    ],
    slug: 'enterprise-mobile-app',
    priority: 3
  },

  // AI Integration (positioned for small businesses; prices to be confirmed by owner)
  {
    id: 'ai-quick-start',
    category: 'ai-integration',
    name: 'AI Customer Service Assistant',
    investment: '€1,500 - €3,500',
    timeline: '2-4 weeks',
    perfectFor: 'Businesses that answer the same customer questions every day',
    description: 'A chat assistant on your website that answers customer questions from your own content and hands over to a person when it cannot help.',
    features: [
      'Review of the questions your customers ask most',
      'Assistant that answers from your own website and documents',
      'Handover to email or phone when the assistant cannot answer',
      'Works in Finnish, Swedish and English',
      'Data processing agreement and GDPR review',
      '2 hours of training for your staff',
      '1 month of adjustments after launch'
    ],
    slug: 'ai-quick-start',
    priority: 1
  },
  {
    id: 'professional-ai-enhancement',
    category: 'ai-integration',
    name: 'AI Automation for Routine Work',
    investment: '€3,500 - €8,000',
    timeline: '4-8 weeks',
    perfectFor: 'Businesses where routine admin takes hours every week',
    description: 'We automate one or two routine processes, such as sorting email, drafting quotes or confirming bookings, so that a person only checks and approves.',
    features: [
      'Mapping of the process and the time it takes today',
      'AI-drafted emails or quotes for a person to approve',
      'Integration with the tools you already use (email, calendar, CRM, accounting)',
      'Internal assistant that answers questions from your own documents',
      'Clear rules on which data the AI may use',
      '4 hours of training for your staff',
      '3 months of support and adjustments'
    ],
    slug: 'professional-ai-enhancement',
    priority: 2
  },
  {
    id: 'enterprise-ai-transformation',
    category: 'ai-integration',
    name: 'Custom AI Solution',
    investment: 'Quote on request',
    timeline: 'Agreed per project',
    perfectFor: 'Needs that do not fit the packages above',
    description: 'A solution designed for your business. We start with a short assessment so you know the cost and the benefit before committing.',
    features: [
      'Assessment of where AI saves the most time or money',
      'Fixed-price proposal before any build work starts',
      'Built on proven AI services instead of expensive custom models',
      'Data protection impact assessment where needed',
      'Ongoing support if you want it'
    ],
    slug: 'enterprise-ai-transformation',
    priority: 3
  },

  // Digital Consulting
  {
    id: 'digital-assessment',
    category: 'digital-consulting',
    name: 'Digital Assessment Package',
    investment: '€1,000 - €2,500',
    timeline: '1-2 weeks',
    perfectFor: 'Businesses unclear about their digital needs',
    description: 'Comprehensive digital audit to identify opportunities and create strategic roadmap.',
    features: [
      'Complete digital audit',
      'Technology stack assessment',
      'Digital maturity evaluation',
      'Opportunity identification',
      'Priority recommendations',
      'ROI projections',
      'Implementation roadmap',
      'Strategic consultation (4 hours)'
    ],
    deliverables: [
      'Digital Assessment Report (30-40 pages)',
      'Priority Action Plan',
      'Technology Recommendations',
      'Budget Planning Guide',
      'Implementation Timeline'
    ],
    slug: 'digital-assessment',
    priority: 1
  },
  {
    id: 'digital-transformation-strategy',
    category: 'digital-consulting',
    name: 'Digital Transformation Strategy Package',
    investment: '€2,500 - €6,000',
    timeline: '3-6 weeks',
    perfectFor: 'Businesses ready for comprehensive digital change',
    description: 'Complete digital transformation strategy with change management and implementation planning.',
    features: [
      'Everything in Assessment PLUS:',
      'Detailed transformation roadmap',
      'Change management strategy',
      'Staff training plans',
      'Technology integration planning',
      'Performance metrics setup',
      'Risk assessment and mitigation',
      'Vendor evaluation and selection',
      '3 months implementation consulting'
    ],
    deliverables: [
      'Master Digital Strategy (60+ pages)',
      'Change Management Plan',
      'Training Programs',
      'Vendor Recommendations',
      'Implementation Support'
    ],
    slug: 'digital-transformation-strategy',
    priority: 2
  },
  {
    id: 'ongoing-digital-leadership',
    category: 'digital-consulting',
    name: 'Ongoing Digital Leadership Package',
    investment: '€1,500 - €4,000/month',
    timeline: 'Ongoing',
    perfectFor: 'Companies wanting continuous digital innovation',
    description: 'Continuous digital leadership and strategic guidance for ongoing innovation.',
    features: [
      'Monthly strategy consulting (8 hours)',
      'Technology trend analysis',
      'Competitive digital monitoring',
      'Performance optimization',
      'Innovation opportunity identification',
      'Staff development planning',
      'Quarterly strategy reviews',
      'Priority project management'
    ],
    slug: 'ongoing-digital-leadership',
    priority: 3
  }
];

// The four services the site leads with. Everything else is listed on the "Other services" page.
export const coreCategoryIds = [
  'website-development',
  'brand-positioning',
  'seo-optimization',
  'ai-integration',
] as const;

// Route segment (under /[lang]/) for each category that has its own page.
export const categoryRoutes: Record<string, string> = {
  'website-development': 'verkkosivut',
  'brand-positioning': 'brandi',
  'seo-optimization': 'hakukoneoptimointi',
  'ai-integration': 'tekoaly',
  'digital-consulting': 'digitaalinen-konsultointi',
  'it-infrastructure': 'it-tuki',
};

/** Lowest one-off package price in a category, parsed from `investment` (monthly and quote-only packages are skipped). */
export function getStartingPrice(categoryId: string): number | null {
  const prices = servicePackages
    .filter((pkg) => pkg.category === categoryId && !pkg.investment.includes('/month'))
    .map((pkg) => pkg.investment.match(/€([\d,]+)/)?.[1])
    .filter((price): price is string => Boolean(price))
    .map((price) => Number(price.replace(/,/g, '')));
  return prices.length > 0 ? Math.min(...prices) : null;
}

export function getServicePackagesByCategory(categorySlug: string): ServicePackage[] {
  return servicePackages.filter(pkg => pkg.category === categorySlug);
}

export function getServicePackageBySlug(slug: string): ServicePackage | undefined {
  return servicePackages.find(pkg => pkg.slug === slug);
}

export function getCategoryBySlug(slug: string): ServiceCategory | undefined {
  return serviceCategories.find(cat => cat.slug === slug);
}

export const multiServiceDiscounts = {
  twoServices: {
    discount: 10,
    description: '10% discount on smaller package'
  },
  threeOrMoreServices: {
    discount: 15,
    description: '15% discount on smallest package'
  },
  completeDigitalPackage: {
    discount: 20,
    description: '20% discount when combining 4+ services'
  }
};

export const popularCombinations = [
  {
    name: 'Startup Digital Launch',
    description: 'Website + Brand + Local SEO',
    packages: ['essential-website', 'brand-foundation', 'local-seo-boost']
  },
  {
    name: 'Business Growth Accelerator',
    description: 'Website + SEO + AI Integration',
    packages: ['professional-website', 'professional-seo', 'ai-quick-start']
  },
  {
    name: 'Digital Transformation',
    description: 'System Design + IT Management + Consulting',
    packages: ['system-architecture-planning', 'professional-it-management', 'digital-transformation-strategy']
  }
];