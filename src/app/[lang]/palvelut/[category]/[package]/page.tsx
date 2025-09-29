import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getLanguageFromCode, t } from '@/lib/i18n';
import { getCategoryBySlug, getServicePackageBySlug, getServicePackagesByCategory } from '@/data/servicePackages';
import { ServicePackageCard } from '@/components/services/ServicePackageCard';
import { ServiceIcon } from '@/components/ui/ServiceIcon';
import Link from 'next/link';

interface PageProps {
  params: Promise<{
    lang: string;
    category: string;
    package: string;
  }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { lang, category, package: packageSlug } = await params;
  const language = getLanguageFromCode(lang);
  const categoryData = getCategoryBySlug(category);
  const packageData = getServicePackageBySlug(packageSlug);
  
  if (!categoryData || !packageData) {
    return {
      title: 'Service Package Not Found',
    };
  }

  return {
    title: `${packageData.name} - ${categoryData.name}`,
    description: packageData.description,
  };
}

export default async function ServicePackageDetailPage({ params }: PageProps) {
  const { lang, category, package: packageSlug } = await params;
  const language = getLanguageFromCode(lang);

  const categoryData = getCategoryBySlug(category);
  const packageData = getServicePackageBySlug(packageSlug);
  const allPackagesInCategory = getServicePackagesByCategory(category);
  const otherPackages = allPackagesInCategory.filter(pkg => pkg.slug !== packageSlug);

  if (!categoryData || !packageData) {
    notFound();
  }

  return (
    <main className="flex min-h-screen flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-indigo-100 py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-8">
            <nav className="flex items-center justify-center text-sm text-gray-600 mb-6">
              <Link href={`/${language.toLowerCase()}`} className="hover:text-blue-600">
                Home
              </Link>
              <span className="mx-2">/</span>
              <Link href={`/${language.toLowerCase()}/palvelut`} className="hover:text-blue-600">
                Services
              </Link>
              <span className="mx-2">/</span>
              <Link href={`/${language.toLowerCase()}/palvelut/${category}`} className="hover:text-blue-600">
                {categoryData.name}
              </Link>
              <span className="mx-2">/</span>
              <span className="text-gray-900">{packageData.name}</span>
            </nav>

            <div className="flex items-center justify-center mb-6">
              <div className="mr-4 text-blue-600">
                <ServiceIcon iconSvg={categoryData.icon} className="w-16 h-16" />
              </div>
              <div className="text-left">
                <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">
                  {packageData.name}
                </h1>
                <p className="text-lg text-gray-600">{categoryData.name}</p>
              </div>
            </div>

            <p className="text-xl md:text-2xl text-gray-700 max-w-4xl mx-auto">
              {packageData.description}
            </p>
          </div>

          {/* Quick Info */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            <div className="bg-white rounded-lg p-6 text-center shadow-lg">
              <h3 className="font-semibold text-gray-900 mb-2">Investment</h3>
              <p className="text-2xl font-bold text-blue-600">{packageData.investment}</p>
            </div>
            <div className="bg-white rounded-lg p-6 text-center shadow-lg">
              <h3 className="font-semibold text-gray-900 mb-2">Timeline</h3>
              <p className="text-2xl font-bold text-green-600">{packageData.timeline}</p>
            </div>
            <div className="bg-white rounded-lg p-6 text-center shadow-lg">
              <h3 className="font-semibold text-gray-900 mb-2">Perfect For</h3>
              <p className="text-lg text-gray-700">{packageData.perfectFor}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Package Details */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Features */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">What's Included</h2>
              <div className="space-y-4">
                {packageData.features.map((feature, index) => (
                  <div key={index} className="flex items-start">
                    <svg className="w-6 h-6 text-green-500 mt-1 mr-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-700 leading-relaxed">{feature}</span>
                  </div>
                ))}
              </div>

              {packageData.ongoingOption && (
                <div className="mt-8 p-6 bg-blue-50 rounded-lg border border-blue-200">
                  <h3 className="font-semibold text-blue-900 mb-2">Ongoing Support Available</h3>
                  <p className="text-blue-800">{packageData.ongoingOption}</p>
                </div>
              )}
            </div>

            {/* Technical Specs & Deliverables */}
            <div className="space-y-8">
              {packageData.technicalSpecs && packageData.technicalSpecs.length > 0 && (
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">Technical Specifications</h3>
                  <div className="space-y-3">
                    {packageData.technicalSpecs.map((spec, index) => (
                      <div key={index} className="flex items-start">
                        <svg className="w-5 h-5 text-blue-500 mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        <span className="text-gray-700">{spec}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {packageData.deliverables && packageData.deliverables.length > 0 && (
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">Deliverables</h3>
                  <div className="space-y-3">
                    {packageData.deliverables.map((deliverable, index) => (
                      <div key={index} className="flex items-start">
                        <svg className="w-5 h-5 text-purple-500 mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" clipRule="evenodd" />
                        </svg>
                        <span className="text-gray-700">{deliverable}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* CTA Card */}
              <div className="bg-gray-900 text-white rounded-lg p-8">
                <h3 className="text-2xl font-bold mb-4">Ready to Start?</h3>
                <p className="text-gray-300 mb-6">
                  Let's discuss how the {packageData.name} can transform your business.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link
                    href={`/${language.toLowerCase()}/yhteystiedot?service=${packageData.slug}&category=${categoryData.slug}`}
                    className="bg-blue-600 hover:bg-blue-700 text-white text-center px-6 py-3 rounded-lg font-semibold transition-colors"
                  >
                    Get Quote
                  </Link>
                  <Link
                    href={`/${language.toLowerCase()}/yhteystiedot?type=consultation&service=${packageData.slug}`}
                    className="border border-white text-white hover:bg-white hover:text-gray-900 text-center px-6 py-3 rounded-lg font-semibold transition-colors"
                  >
                    Free Consultation
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">How We Work</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our proven process ensures successful delivery and your complete satisfaction.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">1</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Discovery</h3>
              <p className="text-gray-600 text-sm">We understand your business, goals, and challenges</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">2</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Strategy</h3>
              <p className="text-gray-600 text-sm">Create a detailed plan tailored to your needs</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">3</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Implementation</h3>
              <p className="text-gray-600 text-sm">Execute with regular updates and collaboration</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">4</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Support</h3>
              <p className="text-gray-600 text-sm">Ongoing support and optimization</p>
            </div>
          </div>
        </div>
      </section>

      {/* Other Packages */}
      {otherPackages.length > 0 && (
        <section className="py-16 px-4">
          <div className="container mx-auto max-w-7xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Other {categoryData.name} Packages
              </h2>
              <p className="text-xl text-gray-600">
                Explore other packages in this category to find the perfect fit.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {otherPackages.map((pkg) => (
                <ServicePackageCard
                  key={pkg.id}
                  package={pkg}
                  language={language}
                  categorySlug={categoryData.slug}
                />
              ))}
            </div>

            <div className="text-center mt-12">
              <Link
                href={`/${language.toLowerCase()}/palvelut/${categoryData.slug}`}
                className="inline-flex items-center px-6 py-3 border border-blue-600 text-blue-600 hover:bg-blue-50 rounded-lg font-medium transition-colors"
              >
                View All {categoryData.name} Packages
                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>
        </section>
      )}
    </main>
  );
}