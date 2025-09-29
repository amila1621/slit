import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getLanguageFromCode, t } from '@/lib/i18n';
import { getCategoryBySlug, getServicePackagesByCategory } from '@/data/servicePackages';
import { ServicePackageCard } from '@/components/services/ServicePackageCard';
import { ServiceIcon } from '@/components/ui/ServiceIcon';
import Link from 'next/link';

interface PageProps {
  params: Promise<{
    lang: string;
    category: string;
  }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { lang, category } = await params;
  const language = getLanguageFromCode(lang);
  const categoryData = getCategoryBySlug(category);
  
  if (!categoryData) {
    return {
      title: 'Service Category Not Found',
    };
  }

  return {
    title: `${categoryData.name} - ${t('nav.services', language)}`,
    description: categoryData.description,
  };
}

export default async function ServiceCategoryPage({ params }: PageProps) {
  const { lang, category } = await params;
  const language = getLanguageFromCode(lang);

  const categoryData = getCategoryBySlug(category);
  const packages = getServicePackagesByCategory(category);

  if (!categoryData) {
    notFound();
  }

  return (
    <main className="flex min-h-screen flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-indigo-100 py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center">
            <div className="flex items-center justify-center mb-6">
              <div className="mr-4 text-blue-600">
                <ServiceIcon iconSvg={categoryData.icon} className="w-16 h-16" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
                {categoryData.name}
              </h1>
            </div>
            <p className="text-xl md:text-2xl text-gray-700 mb-8 max-w-4xl mx-auto">
              {categoryData.description}
            </p>
            <nav className="flex items-center justify-center text-sm text-gray-600">
              <Link href={`/${language.toLowerCase()}`} className="hover:text-blue-600">
                Home
              </Link>
              <span className="mx-2">/</span>
              <Link href={`/${language.toLowerCase()}/palvelut`} className="hover:text-blue-600">
                Services
              </Link>
              <span className="mx-2">/</span>
              <span className="text-gray-900">{categoryData.name}</span>
            </nav>
          </div>
        </div>
      </section>

      {/* Service Packages */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Choose Your Perfect Package
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Select the package that best fits your business needs and budget. All packages can be customized to your specific requirements.
            </p>
          </div>

          {packages.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {packages.map((pkg) => (
                <ServicePackageCard
                  key={pkg.id}
                  package={pkg}
                  language={language}
                  categorySlug={categoryData.slug}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Coming Soon
              </h3>
              <p className="text-gray-600 mb-8">
                We're working on adding service packages for this category. Check back soon!
              </p>
              <Link
                href={`/${language.toLowerCase()}/yhteystiedot`}
                className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Contact Us for Custom Solutions
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Package Comparison */}
      {packages.length > 1 && (
        <section className="py-16 px-4 bg-gray-50">
          <div className="container mx-auto max-w-7xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Package Comparison
              </h2>
              <p className="text-xl text-gray-600">
                Compare our packages to find the perfect fit for your business.
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full bg-white rounded-lg shadow-lg">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="text-left p-6 font-semibold text-gray-900">Feature</th>
                    {packages.map((pkg) => (
                      <th key={pkg.id} className="text-center p-6 font-semibold text-gray-900">
                        {pkg.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-gray-200">
                    <td className="p-6 font-medium text-gray-900">Investment</td>
                    {packages.map((pkg) => (
                      <td key={pkg.id} className="p-6 text-center text-blue-600 font-semibold">
                        {pkg.investment}
                      </td>
                    ))}
                  </tr>
                  <tr className="border-t border-gray-200 bg-gray-50">
                    <td className="p-6 font-medium text-gray-900">Timeline</td>
                    {packages.map((pkg) => (
                      <td key={pkg.id} className="p-6 text-center text-gray-700">
                        {pkg.timeline}
                      </td>
                    ))}
                  </tr>
                  <tr className="border-t border-gray-200">
                    <td className="p-6 font-medium text-gray-900">Perfect For</td>
                    {packages.map((pkg) => (
                      <td key={pkg.id} className="p-6 text-center text-gray-700 text-sm">
                        {pkg.perfectFor}
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {/* Call to Action */}
      <section className="bg-gray-900 text-white py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Let's discuss your {categoryData.name.toLowerCase()} needs and create a solution that transforms your business.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href={`/${language.toLowerCase()}/yhteystiedot?category=${categoryData.slug}`}
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg transition-colors"
            >
              Get Custom Quote
            </Link>
            <Link
              href={`/${language.toLowerCase()}/palvelut`}
              className="border border-white text-white hover:bg-white hover:text-gray-900 font-semibold py-3 px-8 rounded-lg transition-colors"
            >
              View All Services
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}