import { Metadata } from 'next';
import { getLanguageFromCode } from '@/lib/i18n';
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
    title: 'Terms of Service - Silt Digital',
    description: 'Terms and conditions governing the use of Silt Digital services and website.',
  };
}

export default async function TermsOfServicePage({ params }: PageProps) {
  const { lang } = await params;
  const language = getLanguageFromCode(lang);

  return (
    <main className="flex min-h-screen flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-50 to-gray-100 py-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center">
            <nav className="flex items-center justify-center text-sm text-gray-600 mb-6">
              <Link href={`/${language.toLowerCase()}`} className="hover:text-blue-600">
                Home
              </Link>
              <span className="mx-2">/</span>
              <span className="text-gray-900">Terms of Service</span>
            </nav>

            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Terms of Service
            </h1>
            
            <p className="text-xl text-gray-700 mb-4">
              Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto max-w-4xl">
          <div className="prose prose-lg max-w-none">
            
            <h2>1. Acceptance of Terms</h2>
            <p>
              By accessing and using the Silt Digital website and services, you accept and agree to be bound by the terms 
              and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
            </p>

            <h2>2. Description of Service</h2>
            <p>Silt Digital provides:</p>
            <ul>
              <li>Digital strategy consulting and planning</li>
              <li>Website design and development</li>
              <li>Brand positioning and digital marketing</li>
              <li>Business growth consultation</li>
              <li>Related digital transformation services</li>
            </ul>

            <h2>3. Client Responsibilities</h2>
            <h3>3.1 Information Accuracy</h3>
            <p>Clients must provide accurate, current, and complete information during the service engagement process.</p>
            
            <h3>3.2 Timely Feedback</h3>
            <p>Clients agree to provide timely feedback and approvals as outlined in project timelines to ensure successful completion.</p>
            
            <h3>3.3 Content Provision</h3>
            <p>Clients are responsible for providing all necessary content, materials, and access required for project completion.</p>

            <h2>4. Our Responsibilities</h2>
            <h3>4.1 Service Quality</h3>
            <p>We commit to delivering services with professional skill and care, adhering to industry standards and best practices.</p>
            
            <h3>4.2 Confidentiality</h3>
            <p>We maintain strict confidentiality of all client information and business data shared during our engagement.</p>
            
            <h3>4.3 Communication</h3>
            <p>We provide regular project updates and maintain open communication channels throughout the engagement.</p>

            <h2>5. Payment Terms</h2>
            <h3>5.1 Project Payments</h3>
            <p>Payment terms are specified in individual project agreements. Typical terms include:</p>
            <ul>
              <li>Initial deposit upon project commencement</li>
              <li>Milestone payments as outlined in project timeline</li>
              <li>Final payment upon project completion</li>
            </ul>
            
            <h3>5.2 Late Payments</h3>
            <p>Late payments may result in project suspension and additional fees as outlined in individual agreements.</p>

            <h2>6. Intellectual Property</h2>
            <h3>6.1 Client Content</h3>
            <p>Clients retain ownership of all content, trademarks, and materials provided to us.</p>
            
            <h3>6.2 Deliverables</h3>
            <p>Upon full payment, clients receive ownership rights to custom-developed deliverables as specified in project agreements.</p>
            
            <h3>6.3 Our Methods</h3>
            <p>We retain ownership of our proprietary methods, processes, and general knowledge gained through experience.</p>

            <h2>7. Project Changes</h2>
            <p>
              Changes to project scope, timeline, or requirements may result in additional costs and timeline adjustments. 
              All changes must be agreed upon in writing before implementation.
            </p>

            <h2>8. Cancellation Policy</h2>
            <h3>8.1 Client Cancellation</h3>
            <p>Clients may cancel projects with written notice. Cancellation fees may apply based on work completed and resources committed.</p>
            
            <h3>8.2 Our Right to Terminate</h3>
            <p>We reserve the right to terminate agreements in cases of non-payment, breach of terms, or lack of client cooperation.</p>

            <h2>9. Limitation of Liability</h2>
            <p>
              Silt Digital's liability is limited to the total amount paid for services. We are not liable for indirect, 
              consequential, or punitive damages arising from our services.
            </p>

            <h2>10. Website Usage</h2>
            <h3>10.1 Permitted Use</h3>
            <p>Our website is for informational and business purposes only. Prohibited activities include:</p>
            <ul>
              <li>Unauthorized access or hacking attempts</li>
              <li>Distribution of malware or harmful code</li>
              <li>Violation of intellectual property rights</li>
              <li>Harassment or inappropriate communication</li>
            </ul>

            <h2>11. Privacy and Data Protection</h2>
            <p>
              Our collection and use of personal information is governed by our Privacy Policy, which is incorporated into these terms by reference.
            </p>

            <h2>12. Force Majeure</h2>
            <p>
              We are not liable for delays or failures due to circumstances beyond our reasonable control, including natural disasters, 
              government actions, or technical failures.
            </p>

            <h2>13. Governing Law</h2>
            <p>
              These terms are governed by Finnish law. Any disputes will be resolved through arbitration or Finnish courts.
            </p>

            <h2>14. Changes to Terms</h2>
            <p>
              We reserve the right to modify these terms at any time. Changes will be effective upon posting to our website. 
              Continued use of our services constitutes acceptance of modified terms.
            </p>

            <h2>15. Contact Information</h2>
            <p>For questions about these terms, please contact us:</p>
            <div className="bg-gray-50 p-6 rounded-lg">
              <p><strong>Email:</strong> legal@connect.fi</p>
              <p><strong>Address:</strong> Silt Digital, Helsinki, Finland</p>
              <p><strong>Phone:</strong> +358 (0) 10 123 4567</p>
            </div>

          </div>
        </div>
      </section>
    </main>
  );
}