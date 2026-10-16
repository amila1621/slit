'use client';

import Link from 'next/link';
import { t } from '@/lib/i18n';
import { site } from '@/config/site';
import { hasCaseStudies } from '@/data/caseStudies';
import { useCookieConsent } from '@/contexts/CookieConsentContext';
import type { Language } from '@/types/database';

interface FooterProps {
  language: Language;
}

const socialLinks = [
  { label: 'LinkedIn', url: site.social.linkedin },
  { label: 'Instagram', url: site.social.instagram },
  { label: 'Facebook', url: site.social.facebook },
].filter((link): link is { label: string; url: string } => Boolean(link.url));

export function Footer({ language }: FooterProps) {
  const currentYear = new Date().getFullYear();
  const langPrefix = language.toLowerCase();
  const { openSettings } = useCookieConsent();

  const serviceLinks = [
    { href: `/${langPrefix}/verkkosivut`, label: t('nav.services.websites', language) },
    { href: `/${langPrefix}/brandi`, label: t('nav.services.branding', language) },
    { href: `/${langPrefix}/hakukoneoptimointi`, label: t('nav.services.seo', language) },
    { href: `/${langPrefix}/tekoaly`, label: t('nav.services.ai', language) },
    { href: `/${langPrefix}/muut-palvelut`, label: t('nav.services.other', language) },
  ];

  const companyLinks = [
    { href: `/${langPrefix}/tietoa`, label: t('footer.company.about', language) },
    { href: `/${langPrefix}/metodimme`, label: t('footer.services.method', language) },
    ...(hasCaseStudies
      ? [{ href: `/${langPrefix}/tarinat`, label: t('footer.company.stories', language) }]
      : []),
    { href: `/${langPrefix}/yhteystiedot`, label: t('footer.company.contact', language) },
  ];

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto max-w-7xl px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="mb-6">
              <h3 className="text-2xl font-bold text-white mb-2">{site.name}</h3>
              <p className="text-gray-400 leading-relaxed">
                {t('footer.description', language)}
              </p>
            </div>
            {socialLinks.length > 0 && (
              <ul className="flex flex-wrap gap-4">
                {socialLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-6">{t('footer.services', language)}</h4>
            <ul className="space-y-3">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-gray-400 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-6">{t('footer.company', language)}</h4>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-gray-400 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info — only details that are actually set in site config */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-6">{t('footer.contact.title', language)}</h4>
            <div className="space-y-4">
              {site.email && (
                <div>
                  <p className="text-gray-400 mb-2">{t('footer.contact.email', language)}</p>
                  <a href={`mailto:${site.email}`} className="text-white hover:text-brand-400 transition-colors">
                    {site.email}
                  </a>
                </div>
              )}
              {site.phone && (
                <div>
                  <p className="text-gray-400 mb-2">{t('footer.contact.phone', language)}</p>
                  <a href={`tel:${site.phone.replace(/\s/g, '')}`} className="text-white hover:text-brand-400 transition-colors">
                    {site.phone}
                  </a>
                </div>
              )}
              <div>
                <p className="text-gray-400 mb-2">{t('footer.contact.location', language)}</p>
                <p className="text-white">{site.address}</p>
              </div>
              <Link
                href={`/${langPrefix}/yhteystiedot`}
                className="inline-block text-brand-400 hover:text-white transition-colors font-medium"
              >
                {t('footer.contact.form', language)} →
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="text-gray-400 text-sm">
            © {currentYear} {site.name}
            {site.businessId && ` · ${t('footer.business_id', language)} ${site.businessId}`}
            . {t('footer.copyright', language)}
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-2 mt-4 md:mt-0">
            <Link href={`/${langPrefix}/privacy`} className="text-gray-400 hover:text-white text-sm transition-colors">
              {t('footer.legal.privacy', language)}
            </Link>
            <Link href={`/${langPrefix}/terms`} className="text-gray-400 hover:text-white text-sm transition-colors">
              {t('footer.legal.terms', language)}
            </Link>
            <Link href={`/${langPrefix}/cookies`} className="text-gray-400 hover:text-white text-sm transition-colors">
              {t('footer.legal.cookies', language)}
            </Link>
            <button
              onClick={openSettings}
              className="text-gray-400 hover:text-white text-sm transition-colors"
            >
              {t('footer.legal.cookie_settings', language)}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
