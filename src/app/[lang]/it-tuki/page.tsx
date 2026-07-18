import { Metadata } from 'next';
import { getLanguageFromCode, t } from '@/lib/i18n';
import { serviceCategories, getServicePackagesByCategory } from '@/data/servicePackages';
import { ServiceCategorySection } from '@/components/services/ServiceCategorySection';
import Link from 'next/link';

interface PageProps {
  params: Promise<{
    lang: string;
  }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { lang } = await params;
  const language = getLanguageFromCode(lang);
  
  return {
    title: 'Tourism IT Support in Lapland | Silt Digital',
    description: 'Specialized IT support for tourism businesses across Lapland. From booking systems to guest WiFi, we keep your technology running during your busiest seasons.',
  };
}

export default async function ITSupportLandingPage({ params }: PageProps) {
  const { lang } = await params;
  const language = getLanguageFromCode(lang);

  const category = serviceCategories.find(cat => cat.id === 'it-infrastructure')!;
  const packages = getServicePackagesByCategory('it-infrastructure');

  return (
    <main className="flex min-h-screen flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white py-20 px-4 relative overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" fill="currentColor" viewBox="0 0 100 100">
            <defs>
              <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                <path d="M 10 0 L 0 0 0 10" fill="none" stroke="currentColor" strokeWidth="0.5"/>
              </pattern>
            </defs>
            <rect width="100" height="100" fill="url(#grid)" />
          </svg>
        </div>

        <div className="container mx-auto max-w-6xl relative z-10">
          <div className="text-center">
            {/* Trust Indicators */}
            <div className="inline-flex items-center bg-white/20 backdrop-blur-sm text-white px-6 py-2 rounded-full text-sm font-medium mb-6">
              <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
              </svg>
              Serving tourism businesses across Rovaniemi, Levi, Saariselkä, and all of Lapland
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black mb-6 leading-tight">
              IT Support Tailored for Lapland Tourism Businesses
            </h1>

            {/* Sub-headline */}
            <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-4xl mx-auto leading-relaxed">
              Your tourism business deserves technology support that understands your seasonal demands, remote locations, and guest-focused operations.
            </p>

            {/* Primary CTA */}
            <div className="space-y-4">
              <Link
                href={`/${language.toLowerCase()}/yhteystiedot?service=it-support&source=tourism-landing`}
                className="inline-block bg-yellow-400 hover:bg-yellow-300 text-black font-black py-4 px-12 rounded-lg text-xl transition-all duration-200 transform hover:scale-105 shadow-2xl hover:shadow-3xl"
              >
                Get Tourism-Ready IT Support
              </Link>
              <p className="text-blue-200 text-sm">
                No obligation, no technical jargon—just practical insights for your tourism business
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pain Points & Solutions Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
              Technology Challenges Unique to Tourism Operations
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We understand the specific technology challenges tourism businesses face in Lapland
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white p-8 rounded-lg shadow-lg border-l-4 border-red-500">
              <div className="flex items-start">
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                  <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Peak Season System Crashes</h3>
                  <p className="text-gray-600 mb-4">Tourist season arrives and your booking system crashes during peak demand</p>
                  <p className="text-emerald-600 font-semibold">Pre-season system audits and optimization to ensure reliable performance when you need it most</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-lg border-l-4 border-red-500">
              <div className="flex items-start">
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                  <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Cybersecurity Vulnerabilities</h3>
                  <p className="text-gray-600 mb-4">Tourism businesses handling guest data and payments without proper security measures</p>
                  <p className="text-emerald-600 font-semibold">Comprehensive security solutions including data protection, payment security, and staff training</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-lg border-l-4 border-red-500">
              <div className="flex items-start">
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                  <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Multiple Technology Vendors</h3>
                  <p className="text-gray-600 mb-4">Managing multiple technology vendors for different aspects of your business</p>
                  <p className="text-emerald-600 font-semibold">One partner for all your IT needs—from WiFi for guests to booking systems and security</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-lg border-l-4 border-red-500">
              <div className="flex items-start">
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                  <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Generic IT Support</h3>
                  <p className="text-gray-600 mb-4">Technology staff who don't understand the unique demands of tourism operations</p>
                  <p className="text-emerald-600 font-semibold">IT specialists with tourism industry knowledge who understand your business cycles and priorities</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Offerings Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
              Complete IT Support for Tourism Businesses
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Specialized technology solutions designed for the unique needs of Lapland tourism operations
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {/* Tourism Operations Technology */}
            <div className="bg-blue-50 p-6 rounded-lg">
              <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-3">Tourism Operations Technology</h3>
              <ul className="text-sm text-gray-600 space-y-2">
                <li>• Booking System Setup & Support</li>
                <li>• Property Management System Integration</li>
                <li>• Point of Sale System Maintenance</li>
                <li>• Guest WiFi Optimization</li>
                <li>• Digital Check-in Solutions</li>
              </ul>
            </div>

            {/* Core IT Infrastructure */}
            <div className="bg-green-50 p-6 rounded-lg">
              <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-3">Core IT Infrastructure</h3>
              <ul className="text-sm text-gray-600 space-y-2">
                <li>• Computer & Device Support</li>
                <li>• Networking & Connectivity</li>
                <li>• Server Management</li>
                <li>• Email & Communication Tools</li>
                <li>• Data Backup & Recovery</li>
              </ul>
            </div>

            {/* Security & Compliance */}
            <div className="bg-red-50 p-6 rounded-lg">
              <div className="w-12 h-12 bg-red-500 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-3">Security & Compliance</h3>
              <ul className="text-sm text-gray-600 space-y-2">
                <li>• Cybersecurity Protection</li>
                <li>• Payment System Security</li>
                <li>• GDPR Compliance</li>
                <li>• Secure Guest Data Management</li>
                <li>• Staff Security Training</li>
              </ul>
            </div>

            {/* Strategic Technology */}
            <div className="bg-purple-50 p-6 rounded-lg">
              <div className="w-12 h-12 bg-purple-500 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-3">Strategic Technology</h3>
              <ul className="text-sm text-gray-600 space-y-2">
                <li>• Digital Transformation Consulting</li>
                <li>• IT Investment Planning</li>
                <li>• Technology Roadmapping</li>
                <li>• System Integration Solutions</li>
                <li>• Business Intelligence Tools</li>
              </ul>
            </div>
          </div>

          <div className="text-center">
            <Link
              href={`/${language.toLowerCase()}/yhteystiedot?service=it-support&source=services`}
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg transition-colors"
            >
              View All Tourism IT Services
            </Link>
          </div>
        </div>
      </section>

      {/* Unique Differentiators Section */}
      <section className="py-20 bg-blue-50">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
              Why Tourism Companies Choose Our IT Support
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Tourism Industry Expertise</h3>
              <p className="text-gray-600">IT support designed specifically for hospitality and tourism operations—not generic solutions adapted from other industries.</p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Seasonal Readiness Guarantee</h3>
              <p className="text-gray-600">Pre-season system preparation and priority support during your busiest periods when technology simply must work.</p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">24/7 Remote Support</h3>
              <p className="text-gray-600">Round-the-clock remote assistance and monitoring to ensure your tourism technology stays operational when you need it most.</p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Tourism Software Specialists</h3>
              <p className="text-gray-600">Expert knowledge of the booking platforms, property management systems, and tour operation software your business relies on.</p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-teal-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Multi-Language Support</h3>
              <p className="text-gray-600">Technical assistance available in Finnish, English, and Swedish to support your international staff and operations.</p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-cyan-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM21 5a2 2 0 00-2-2h-4a2 2 0 00-2 2v12a4 4 0 004 4 4 4 0 004-4V5z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Arctic-Ready Solutions</h3>
              <p className="text-gray-600">Technology recommendations and support designed for Lapland's unique environment and connectivity challenges.</p>
            </div>
          </div>
        </div>
      </section>


      {/* Seasonal Readiness Section */}
      <section className="py-20 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 text-white">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Prepare Your Tourism Technology for Every Season
            </h2>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Our seasonal approach ensures your technology is ready for Lapland's unique tourism cycles
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {/* Pre-Winter Preparation */}
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-lg">
              <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-4">Pre-Winter Preparation (Sep-Nov)</h3>
              <ul className="text-blue-100 space-y-2 text-sm">
                <li>• Complete system audit and optimization</li>
                <li>• Booking system stress testing</li>
                <li>• Staff technology training</li>
                <li>• Equipment readiness checks</li>
                <li>• Backup system verification</li>
              </ul>
            </div>

            {/* High Season Support */}
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-lg">
              <div className="w-12 h-12 bg-red-500 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-4">High Season Support (Dec-Apr)</h3>
              <ul className="text-blue-100 space-y-2 text-sm">
                <li>• Priority response for critical issues</li>
                <li>• Extended support hours</li>
                <li>• Performance monitoring</li>
                <li>• Emergency on-site assistance</li>
                <li>• Peak demand management</li>
              </ul>
            </div>

            {/* Improvement Phase */}
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-lg">
              <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-4">Improvement Phase (May-Aug)</h3>
              <ul className="text-blue-100 space-y-2 text-sm">
                <li>• System evaluation and planning</li>
                <li>• Technology upgrades</li>
                <li>• Process optimization</li>
                <li>• Infrastructure improvements</li>
                <li>• New solution implementation</li>
              </ul>
            </div>
          </div>

          <div className="text-center">
            <Link
              href={`/${language.toLowerCase()}/yhteystiedot?service=it-support&seasonal=true`}
              className="inline-block bg-yellow-400 hover:bg-yellow-300 text-black font-bold py-3 px-8 rounded-lg transition-colors"
            >
              Book Your Seasonal IT Preparation
            </Link>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="packages" className="py-20 bg-gray-50">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
              IT Support Packages for Every Tourism Business
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Choose the support level that matches your business needs and seasonal demands
            </p>
          </div>
          
          <ServiceCategorySection
            category={category}
            packages={packages}
            language={language}
            showAll={true}
          />

          <div className="mt-12 text-center">
            <div className="bg-blue-50 p-8 rounded-lg max-w-4xl mx-auto">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Custom Seasonal Packages</h3>
              <p className="text-lg text-gray-600 mb-6">
                We understand tourism businesses have unique seasonal needs. Contact us for custom packages that scale with your business cycles.
              </p>
              <Link
                href={`/${language.toLowerCase()}/yhteystiedot?service=it-support&package=custom`}
                className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg transition-colors"
              >
                Get Your Custom Quote
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Primary Call-to-Action Section */}
      <section className="py-16 bg-yellow-400">
        <div className="container mx-auto max-w-4xl px-4 text-center">
          <div className="bg-white rounded-lg p-8 shadow-2xl">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              Ensure Your Tourism Technology is Ready for Every Season
            </h2>
            
            <p className="text-lg text-gray-600 mb-6">
              Book your free Tourism IT Assessment and discover how to optimize your technology for reliable performance when you need it most.
            </p>
            
            <Link
              href={`/${language.toLowerCase()}/yhteystiedot?service=it-support&source=assessment`}
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-black py-4 px-12 rounded-lg text-xl transition-all duration-200 transform hover:scale-105 shadow-lg"
            >
              Book Free Assessment
            </Link>
            
            <p className="text-sm text-gray-500 mt-4">
              No obligation, no technical jargon—just practical insights for your tourism business
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto max-w-4xl px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Common Questions About Tourism IT Support
            </h2>
          </div>

          <div className="space-y-4">
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">How quickly can you respond to urgent issues during our peak season?</h3>
              <p className="text-gray-600">For our Professional and Premium clients, we guarantee response within 30 minutes and begin working on critical issues immediately. We understand that during peak tourism periods, every minute of system downtime can impact your revenue and guest experience.</p>
            </div>
            
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Do you support tourism businesses in remote Lapland locations?</h3>
              <p className="text-gray-600">Yes, we provide IT support to tourism businesses throughout Lapland, including Rovaniemi, Levi, Saariselkä, Ylläs, and other destinations. We have technicians based in major tourism centers and can provide both remote and on-site support across the region.</p>
            </div>
            
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Can you help with our specific booking system/property management software?</h3>
              <p className="text-gray-600">We support all major tourism software platforms used in Lapland, including booking engines, property management systems, and tour operation software. Our team has specialized training in tourism technology solutions and can help with setup, integration, troubleshooting, and optimization.</p>
            </div>
            
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">What makes your IT support different from other providers?</h3>
              <p className="text-gray-600">Unlike general IT companies, we exclusively focus on tourism businesses and understand the unique challenges you face—from seasonal demands and remote locations to guest experience technology. Our support is aligned with tourism business cycles, with enhanced availability during peak seasons and proactive preparation before busy periods.</p>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">How do you handle support for our international staff who may not speak Finnish?</h3>
              <p className="text-gray-600">Our support team provides assistance in Finnish, English, and Swedish to accommodate the international nature of tourism operations. Technical documentation and training can be provided in multiple languages to ensure your entire team can effectively use your technology.</p>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Can you support our remote wilderness accommodations/activities?</h3>
              <p className="text-gray-600">Yes, we have extensive experience supporting tourism operations in remote Lapland locations. We can help with appropriate connectivity solutions, offline systems with synchronization, and technology designed to function reliably in challenging Arctic conditions.</p>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Do you offer training for our seasonal staff?</h3>
              <p className="text-gray-600">Absolutely. We provide customized training sessions for your team on all your tourism technology systems. For seasonal operations, we can deliver condensed training programs at the start of each season to quickly bring new staff up to speed on your technology.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto max-w-2xl px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Get Tourism-Specific IT Support
            </h2>
            <p className="text-xl text-gray-600">
              Let us understand your tourism business needs and provide tailored IT solutions
            </p>
          </div>

          <form className="bg-gray-50 p-8 rounded-lg">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Business Name *</label>
                <input type="text" required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Contact Person *</label>
                <input type="text" required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email Address *</label>
                <input type="email" required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number *</label>
                <input type="tel" required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Primary Location *</label>
                <input type="text" required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Number of Employees</label>
                <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                  <option>1-5</option>
                  <option>6-15</option>
                  <option>16-50</option>
                  <option>51-100</option>
                  <option>100+</option>
                </select>
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">Primary Tourism Activities</label>
              <input type="text" placeholder="e.g., Hotel, Safari Company, Restaurant, Activity Provider" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">Current IT Challenges</label>
              <textarea rows={4} placeholder="Describe your main technology challenges and needs" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"></textarea>
            </div>

            <div className="mb-8">
              <label className="block text-sm font-medium text-gray-700 mb-2">How did you hear about us?</label>
              <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                <option value="">Select an option</option>
                <option value="google">Google Search</option>
                <option value="referral">Referral from another business</option>
                <option value="social">Social Media</option>
                <option value="other">Other</option>
              </select>
            </div>

            <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-8 rounded-lg transition-colors text-lg">
              Request Tourism IT Consultation
            </button>

            <p className="text-center text-gray-600 text-sm mt-4">
              Prefer to talk directly? Call us or email us for immediate assistance
            </p>
          </form>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 text-white">
        <div className="container mx-auto max-w-4xl px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Ready to Optimize Your Tourism Technology?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join the tourism businesses across Lapland who trust us to keep their technology running smoothly through every season.
          </p>
          
          <div className="space-y-4">
            <Link
              href={`/${language.toLowerCase()}/yhteystiedot?service=it-support&source=final-cta`}
              className="inline-block bg-yellow-400 hover:bg-yellow-300 text-black font-black py-4 px-12 rounded-lg text-xl transition-all duration-200 transform hover:scale-105 shadow-2xl"
            >
              Start Your Tourism IT Journey
            </Link>
            
            <p className="text-blue-200 text-sm">
              Free consultation • No obligation • Tourism-focused solutions
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}