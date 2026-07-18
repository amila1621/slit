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
    title: 'Cookie Policy - Silt Digital',
    description: 'Learn about how Silt Digital uses cookies and similar technologies on our website.',
  };
}

export default async function CookiePolicyPage({ params }: PageProps) {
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
              <span className="text-gray-900">Cookie Policy</span>
            </nav>

            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Cookie Policy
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
            
            <h2>1. What Are Cookies?</h2>
            <p>
              Cookies are small text files that are stored on your device when you visit our website. They help us provide you with a better 
              browsing experience by remembering your preferences and analyzing how you use our site.
            </p>

            <h2>2. How We Use Cookies</h2>
            <p>Silt Digital uses cookies for the following purposes:</p>
            <ul>
              <li>To ensure our website functions properly</li>
              <li>To remember your preferences and settings</li>
              <li>To analyze website traffic and user behavior</li>
              <li>To improve our services and user experience</li>
              <li>To provide personalized content</li>
            </ul>

            <h2>3. Types of Cookies We Use</h2>
            
            <h3>3.1 Essential Cookies</h3>
            <p>These cookies are necessary for our website to function properly and cannot be disabled:</p>
            <ul>
              <li><strong>Session cookies:</strong> Maintain your session while browsing</li>
              <li><strong>Security cookies:</strong> Protect against fraud and security threats</li>
              <li><strong>Language cookies:</strong> Remember your language preference</li>
            </ul>

            <h3>3.2 Analytics Cookies</h3>
            <p>These cookies help us understand how visitors interact with our website:</p>
            <ul>
              <li><strong>Google Analytics:</strong> Tracks website usage and performance</li>
              <li><strong>Page view tracking:</strong> Monitors which pages are most popular</li>
              <li><strong>User behavior analysis:</strong> Helps improve user experience</li>
            </ul>

            <h3>3.3 Functional Cookies</h3>
            <p>These cookies enhance your browsing experience:</p>
            <ul>
              <li><strong>Preference cookies:</strong> Remember your choices and settings</li>
              <li><strong>Contact form cookies:</strong> Pre-fill forms with your information</li>
              <li><strong>Newsletter preferences:</strong> Remember your subscription choices</li>
            </ul>

            <h3>3.4 Marketing Cookies</h3>
            <p>These cookies help us provide relevant content and measure advertising effectiveness:</p>
            <ul>
              <li><strong>Social media cookies:</strong> Enable social media sharing</li>
              <li><strong>Advertising cookies:</strong> Show relevant advertisements</li>
              <li><strong>Conversion tracking:</strong> Measure marketing campaign success</li>
            </ul>

            <h2>4. Third-Party Cookies</h2>
            <p>We may use third-party services that set their own cookies:</p>
            
            <div className="bg-gray-50 p-6 rounded-lg mb-6">
              <h4>Google Analytics</h4>
              <p>We use Google Analytics to understand how visitors use our website. Google Analytics sets cookies to collect information anonymously.</p>
              <p><strong>Data collected:</strong> Page views, session duration, traffic sources, user demographics</p>
              <p><strong>Privacy policy:</strong> <a href="https://policies.google.com/privacy" className="text-blue-600 hover:underline">Google Privacy Policy</a></p>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg mb-6">
              <h4>Social Media Platforms</h4>
              <p>When you interact with social media buttons or embedded content, these platforms may set their own cookies.</p>
              <p><strong>Platforms:</strong> LinkedIn, Twitter, Facebook</p>
              <p><strong>Purpose:</strong> Social sharing, login functionality, personalized content</p>
            </div>

            <h2>5. Cookie Duration</h2>
            <p>Cookies have different lifespans:</p>
            <ul>
              <li><strong>Session cookies:</strong> Deleted when you close your browser</li>
              <li><strong>Persistent cookies:</strong> Remain on your device for a set period (typically 1-24 months)</li>
              <li><strong>Essential cookies:</strong> May persist longer to maintain website functionality</li>
            </ul>

            <h2>6. Managing Your Cookie Preferences</h2>
            
            <h3>6.1 Browser Settings</h3>
            <p>You can control cookies through your browser settings:</p>
            <ul>
              <li><strong>Block all cookies:</strong> Prevent all cookies from being set</li>
              <li><strong>Block third-party cookies:</strong> Allow only our website's cookies</li>
              <li><strong>Delete existing cookies:</strong> Clear cookies already stored</li>
              <li><strong>Receive notifications:</strong> Get alerts when cookies are being set</li>
            </ul>

            <h3>6.2 Browser-Specific Instructions</h3>
            <div className="grid md:grid-cols-2 gap-4 my-6">
              <div className="bg-gray-50 p-4 rounded">
                <h5>Chrome</h5>
                <p className="text-sm">Settings → Privacy and Security → Cookies and other site data</p>
              </div>
              <div className="bg-gray-50 p-4 rounded">
                <h5>Firefox</h5>
                <p className="text-sm">Options → Privacy & Security → Cookies and Site Data</p>
              </div>
              <div className="bg-gray-50 p-4 rounded">
                <h5>Safari</h5>
                <p className="text-sm">Preferences → Privacy → Cookies and website data</p>
              </div>
              <div className="bg-gray-50 p-4 rounded">
                <h5>Edge</h5>
                <p className="text-sm">Settings → Site permissions → Cookies and site data</p>
              </div>
            </div>

            <h3>6.3 Opt-Out Links</h3>
            <ul>
              <li><a href="https://tools.google.com/dlpage/gaoptout" className="text-blue-600 hover:underline">Google Analytics Opt-out</a></li>
              <li><a href="https://www.aboutads.info/choices/" className="text-blue-600 hover:underline">Digital Advertising Alliance Opt-out</a></li>
              <li><a href="https://www.youronlinechoices.com/" className="text-blue-600 hover:underline">European Interactive Digital Advertising Alliance</a></li>
            </ul>

            <h2>7. Impact of Disabling Cookies</h2>
            <p>Disabling cookies may affect your website experience:</p>
            <ul>
              <li>Some website features may not work properly</li>
              <li>You may need to re-enter information repeatedly</li>
              <li>Language preferences may not be remembered</li>
              <li>Contact forms may not function correctly</li>
            </ul>

            <h2>8. Mobile Device Cookies</h2>
            <p>Mobile devices use similar tracking technologies:</p>
            <ul>
              <li><strong>Mobile browser cookies:</strong> Similar to desktop browser cookies</li>
              <li><strong>App tracking:</strong> If you access our site through mobile apps</li>
              <li><strong>Device settings:</strong> Control tracking through your device privacy settings</li>
            </ul>

            <h2>9. Updates to This Policy</h2>
            <p>
              We may update this Cookie Policy to reflect changes in our practices or applicable laws. 
              We will notify you of significant changes by posting the updated policy on our website.
            </p>

            <h2>10. Contact Us</h2>
            <p>If you have questions about our use of cookies, please contact us:</p>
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