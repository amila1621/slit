import { Metadata } from 'next';
import { getLanguageFromCode, t } from '@/lib/i18n';
import { prisma } from '@/lib/prisma';
import { ContentCard } from '@/components/content/ContentCard';
import { serviceCategories, getServicePackagesByCategory } from '@/data/servicePackages';
import { ServiceCategorySection } from '@/components/services/ServiceCategorySection';
import { ServiceIcon } from '@/components/ui/ServiceIcon';
import Link from 'next/link';

interface PageProps {
  params: Promise<{
    lang: string;
  }>;
}

async function getServices(language: string) {
  const services = await prisma.content.findMany({
    where: {
      language,
      status: 'PUBLISHED',
      type: {
        name: 'service',
      },
    },
    include: {
      type: true,
      author: {
        select: {
          name: true,
        },
      },
    },
    orderBy: {
      publishedAt: 'desc',
    },
  });

  return services;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { lang } = await params;
  const language = getLanguageFromCode(lang);
  
  return {
    title: t('nav.services', language),
    description: t('services.page.description', language) || 'Explore our comprehensive digital services designed to transform your business.',
  };
}

export default async function ServicesPage({ params }: PageProps) {
  const { lang } = await params;
  const language = getLanguageFromCode(lang);

  const services = await getServices(language);

  return (
    <main className="flex min-h-screen flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-indigo-100 py-20 px-4">
        <div className="container mx-auto max-w-6xl text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            {t('nav.services', language)}
          </h1>
          <p className="text-xl md:text-2xl text-gray-700 mb-8 max-w-4xl mx-auto">
            {t('services.hero.subtitle', language) || 'Comprehensive digital solutions designed to transform your business with our story-first approach and authentic Finnish business expertise'}
          </p>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            From website development to AI integration, we offer structured service packages that scale with your business needs.
          </p>
        </div>
      </section>

      {/* Service Overview */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Our Service Categories
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Choose from our comprehensive range of digital services, each designed with multiple package options to fit your business size and requirements.
            </p>
          </div>

          {/* Service Categories Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {serviceCategories.map((category) => (
              <Link
                key={category.id}
                href={`/${language.toLowerCase()}/palvelut/${category.slug}`}
                className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg hover:border-orange-300 transition-all duration-300 text-center group"
              >
                <div className="mb-4 text-gray-700 group-hover:text-orange-600 transition-colors">
                  <ServiceIcon iconSvg={category.icon} className="w-12 h-12" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-orange-600 transition-colors">
                  {category.name}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {category.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Service Packages */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Featured Service Packages
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Get a glimpse of our most popular service packages across different categories.
            </p>
          </div>

          {/* Show featured packages from each category */}
          {serviceCategories.slice(0, 3).map((category) => {
            const packages = getServicePackagesByCategory(category.id);
            return (
              <ServiceCategorySection
                key={category.id}
                category={category}
                packages={packages}
                language={language}
                showAll={false}
              />
            );
          })}
        </div>
      </section>

      {/* Service Combinations & Discounts */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Service Combinations & Discounts
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Save more when you combine multiple services for a comprehensive digital transformation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {/* Discount Tiers */}
            <div className="bg-green-50 border border-green-200 rounded-xl p-6 text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">10%</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">2 Services</h3>
              <p className="text-sm text-gray-600">10% discount on smaller package</p>
            </div>
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">15%</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">3+ Services</h3>
              <p className="text-sm text-gray-600">15% discount on smallest package</p>
            </div>
            <div className="bg-purple-50 border border-purple-200 rounded-xl p-6 text-center">
              <div className="text-3xl font-bold text-purple-600 mb-2">20%</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Complete Digital</h3>
              <p className="text-sm text-gray-600">20% discount when combining 4+ services</p>
            </div>
          </div>

          {/* Popular Combinations */}
          <div className="bg-gray-50 rounded-xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Popular Service Combinations</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white rounded-lg p-8 border border-gray-200 hover:shadow-lg hover:border-orange-300 transition-all duration-300 text-center group">
                {/* Animated Icon */}
                <div className="mb-6 text-gray-700 group-hover:text-orange-600 transition-colors flex justify-center">
                  <ServiceIcon 
                    iconSvg='<svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>'
                    className="w-12 h-12" 
                    animated={true}
                  />
                </div>
                
                {/* Title */}
                <h4 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-orange-600 transition-colors">
                  Startup Digital Launch
                </h4>
                
                {/* Subtitle */}
                <p className="text-sm font-medium text-orange-600 mb-4 opacity-80 group-hover:opacity-100 transition-opacity">
                  Perfect for New Businesses
                </p>
                
                {/* Description */}
                <p className="text-sm text-gray-600 mb-4">Website + Brand + Local SEO</p>
                <p className="text-xs text-gray-500">Complete digital foundation package</p>
              </div>

              <div className="bg-white rounded-lg p-8 border border-gray-200 hover:shadow-lg hover:border-orange-300 transition-all duration-300 text-center group">
                {/* Animated Icon */}
                <div className="mb-6 text-gray-700 group-hover:text-orange-600 transition-colors flex justify-center">
                  <ServiceIcon 
                    iconSvg='<svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>'
                    className="w-12 h-12" 
                    animated={true}
                  />
                </div>
                
                {/* Title */}
                <h4 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-orange-600 transition-colors">
                  Business Growth Accelerator
                </h4>
                
                {/* Subtitle */}
                <p className="text-sm font-medium text-orange-600 mb-4 opacity-80 group-hover:opacity-100 transition-opacity">
                  Ideal for Scaling Businesses
                </p>
                
                {/* Description */}
                <p className="text-sm text-gray-600 mb-4">Website + SEO + AI Integration</p>
                <p className="text-xs text-gray-500">Advanced growth optimization package</p>
              </div>

              <div className="bg-white rounded-lg p-8 border border-gray-200 hover:shadow-lg hover:border-orange-300 transition-all duration-300 text-center group">
                {/* Animated Icon */}
                <div className="mb-6 text-gray-700 group-hover:text-orange-600 transition-colors flex justify-center">
                  <ServiceIcon 
                    iconSvg='<svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>'
                    className="w-12 h-12" 
                    animated={true}
                  />
                </div>
                
                {/* Title */}
                <h4 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-orange-600 transition-colors">
                  Digital Transformation
                </h4>
                
                {/* Subtitle */}
                <p className="text-sm font-medium text-orange-600 mb-4 opacity-80 group-hover:opacity-100 transition-opacity">
                  Enterprise Digital Evolution
                </p>
                
                {/* Description */}
                <p className="text-sm text-gray-600 mb-4">System Design + IT Management + Consulting</p>
                <p className="text-xs text-gray-500">Complete enterprise transformation</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Custom Services */}
      {services.length > 0 && (
        <section className="py-16 px-4 bg-gray-50">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Custom Services
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Explore our custom service offerings and case studies.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service) => (
                <ContentCard
                  key={service.id}
                  content={service}
                  language={language}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Call to Action */}
      <section className="bg-gray-900 text-white py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            {t('services.cta.title', language) || 'Ready to Transform Your Business?'}
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            {t('services.cta.description', language) || 'Every business is unique. Let\'s create a custom solution that tells your story and drives growth.'}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href={`/${language.toLowerCase()}/yhteystiedot`}
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg transition-colors"
            >
              {t('services.cta.contact', language) || 'Get Started Today'}
            </Link>
            <Link
              href={`/${language.toLowerCase()}/yhteystiedot?type=consultation`}
              className="border border-white text-white hover:bg-white hover:text-gray-900 font-semibold py-3 px-8 rounded-lg transition-colors"
            >
              Free Consultation
            </Link>
          </div>
          <p className="text-sm text-gray-400 mt-4">
            *All packages include Connect's signature story-first approach and authentic Finnish business positioning.
          </p>
        </div>
      </section>
    </main>
  );
}