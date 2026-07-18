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
    title: 'Privacy Policy - Silt Digital',
    description: 'Learn how Silt Digital collects, uses, and protects your personal information.',
  };
}

export default async function PrivacyPolicyPage({ params }: PageProps) {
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
              <span className="text-gray-900">Privacy Policy</span>
            </nav>

            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Privacy Policy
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
            
            <h2>1. Introduction</h2>
            <p>
              Silt Digital ("we," "our," or "us") respects your privacy and is committed to protecting your personal data. 
              This privacy policy explains how we collect, use, and safeguard your information when you visit our website or use our services.
            </p>

            <h2>2. Information We Collect</h2>
            <h3>2.1 Personal Information</h3>
            <p>We may collect the following personal information:</p>
            <ul>
              <li>Name and contact information (email address, phone number)</li>
              <li>Company name and job title</li>
              <li>Business requirements and project details</li>
              <li>Communication preferences</li>
            </ul>

            <h3>2.2 Technical Information</h3>
            <p>We automatically collect certain technical information:</p>
            <ul>
              <li>IP address and browser information</li>
              <li>Device type and operating system</li>
              <li>Pages visited and time spent on our website</li>
              <li>Referral sources and search terms</li>
            </ul>

            <h2>3. How We Use Your Information</h2>
            <p>We use your information for the following purposes:</p>
            <ul>
              <li>To provide and improve our digital services</li>
              <li>To communicate with you about projects and services</li>
              <li>To send marketing communications (with your consent)</li>
              <li>To analyze website usage and improve user experience</li>
              <li>To comply with legal obligations</li>
            </ul>

            <h2>4. Information Sharing</h2>
            <p>We do not sell or rent your personal information. We may share your information only in these circumstances:</p>
            <ul>
              <li>With your explicit consent</li>
              <li>With trusted service providers who assist in our operations</li>
              <li>When required by law or to protect our rights</li>
              <li>In connection with a business transaction (merger, acquisition)</li>
            </ul>

            <h2>5. Data Security</h2>
            <p>
              We implement appropriate technical and organizational security measures to protect your personal information against 
              unauthorized access, alteration, disclosure, or destruction. This includes encryption, secure servers, and regular security assessments.
            </p>

            <h2>6. Data Retention</h2>
            <p>
              We retain your personal information only as long as necessary to fulfill the purposes outlined in this policy or as required by law. 
              When data is no longer needed, we securely delete or anonymize it.
            </p>

            <h2>7. Your Rights</h2>
            <p>Under applicable data protection laws, you have the right to:</p>
            <ul>
              <li>Access your personal information</li>
              <li>Correct inaccurate or incomplete data</li>
              <li>Request deletion of your data</li>
              <li>Object to processing of your data</li>
              <li>Request data portability</li>
              <li>Withdraw consent (where applicable)</li>
            </ul>

            <h2>8. Cookies and Tracking</h2>
            <p>
              Our website uses cookies and similar technologies to enhance your browsing experience and analyze site traffic. 
              You can control cookie preferences through your browser settings. For detailed information, please see our Cookie Policy.
            </p>

            <h2>9. International Data Transfers</h2>
            <p>
              Your information may be processed in Finland, Sri Lanka, or other countries where we operate. 
              We ensure appropriate safeguards are in place for international data transfers in compliance with applicable laws.
            </p>

            <h2>10. Changes to This Policy</h2>
            <p>
              We may update this privacy policy from time to time. We will notify you of any material changes by posting the new policy on our website 
              and updating the "Last updated" date.
            </p>

            <h2>11. Contact Us</h2>
            <p>If you have questions about this privacy policy or our data practices, please contact us:</p>
            <div className="bg-gray-50 p-6 rounded-lg">
              <p><strong>Email:</strong> privacy@connect.fi</p>
              <p><strong>Address:</strong> Silt Digital, Helsinki, Finland</p>
              <p><strong>Phone:</strong> +358 (0) 10 123 4567</p>
            </div>

          </div>
        </div>
      </section>
    </main>
  );
}