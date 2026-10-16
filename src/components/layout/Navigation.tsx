'use client';

import Link from 'next/link';
import { useState, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { useLanguage } from '@/contexts/LanguageContext';
import { languages } from '@/lib/i18n';
import { site } from '@/config/site';
import { hasCaseStudies } from '@/data/caseStudies';

export function Navigation() {
  const { language, t } = useLanguage();
  const currentLang = language.toLowerCase();
  const pathname = usePathname();
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleMouseEnter = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setServicesDropdownOpen(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setServicesDropdownOpen(false);
    }, 150);
  };

  const navigationItemsBefore = [
    { href: `/${currentLang}`, label: t('nav.home') },
  ];

  const navigationItemsAfter = [
    { href: `/${currentLang}/metodimme`, label: t('nav.method') },
    ...(hasCaseStudies ? [{ href: `/${currentLang}/tarinat`, label: t('nav.stories') }] : []),
    { href: `/${currentLang}/tietoa`, label: t('nav.about') },
    { href: `/${currentLang}/yhteystiedot`, label: t('nav.contact') },
  ];

  const serviceItems = [
    { href: `/${currentLang}/verkkosivut`, label: t('nav.services.websites') },
    { href: `/${currentLang}/brandi`, label: t('nav.services.branding') },
    { href: `/${currentLang}/hakukoneoptimointi`, label: t('nav.services.seo') },
    { href: `/${currentLang}/tekoaly`, label: t('nav.services.ai') },
    { href: `/${currentLang}/muut-palvelut`, label: t('nav.services.other') },
  ];

  const isActivePath = (href: string) => {
    if (href === `/${currentLang}`) {
      return pathname === `/${currentLang}` || pathname === `/${currentLang}/`;
    }
    return pathname.startsWith(href);
  };

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <nav className="container mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href={`/${currentLang}`} className="text-2xl font-bold text-brand-600">
          {site.name}
        </Link>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center space-x-8">
          {/* Home link */}
          {navigationItemsBefore.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`transition-colors font-medium ${
                isActivePath(item.href)
                  ? 'text-brand-600 border-b-2 border-brand-600'
                  : 'text-gray-700 hover:text-brand-600'
              }`}
            >
              {item.label}
            </Link>
          ))}
          
          {/* Services Dropdown */}
          <div 
            className="relative"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <button className="text-gray-700 hover:text-brand-600 transition-colors font-medium flex items-center py-2">
              {t('nav.services') || 'Services'}
              <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            
            {servicesDropdownOpen && (
              <div 
                className="absolute top-full left-0 pt-1 w-64 z-50"
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
              >
                <div className="bg-white border border-gray-200 rounded-lg shadow-lg py-1">
                  {serviceItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="block px-4 py-3 text-gray-700 hover:bg-brand-50 hover:text-brand-600 transition-colors"
                      onClick={() => setServicesDropdownOpen(false)}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Other navigation items */}
          {navigationItemsAfter.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`transition-colors font-medium ${
                isActivePath(item.href)
                  ? 'text-brand-600 border-b-2 border-brand-600'
                  : 'text-gray-700 hover:text-brand-600'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>

        {/* Connect Button and Language Selector */}
        <div className="hidden md:flex items-center space-x-4">
          <Link
            href={`/${currentLang}/yhteystiedot`}
            className="bg-brand-600 hover:bg-brand-700 text-white font-semibold py-2 px-6 rounded-lg transition-colors"
          >
            {t('nav.connect')}
          </Link>
          
          {/* Language Selector */}
          <div className="flex items-center space-x-2">
            {Object.keys(languages).map((code) => (
              <Link
                key={code}
                href={`/${code}`}
                className={`px-2 py-1 rounded text-sm font-medium transition-colors ${
                  code.toUpperCase() === language
                    ? 'bg-brand-600 text-white'
                    : 'text-gray-600 hover:text-brand-600'
                }`}
              >
                {code.toUpperCase()}
              </Link>
            ))}
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-gray-700"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-gray-200">
          <div className="container mx-auto px-4 py-4">
            <div className="flex flex-col space-y-4">
              {/* Mobile Navigation Items */}
              {navigationItemsBefore.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`transition-colors font-medium ${
                    isActivePath(item.href)
                      ? 'text-brand-600'
                      : 'text-gray-700 hover:text-brand-600'
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              
              {/* Mobile Services */}
              <div className="border-t pt-4">
                <h3 className="font-semibold text-gray-900 mb-2">{t('nav.services')}</h3>
                {serviceItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`block py-2 pl-4 transition-colors ${
                      isActivePath(item.href)
                        ? 'text-brand-600'
                        : 'text-gray-600 hover:text-brand-600'
                    }`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
              
              {/* Other Mobile Navigation Items */}
              {navigationItemsAfter.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`transition-colors font-medium ${
                    isActivePath(item.href)
                      ? 'text-brand-600'
                      : 'text-gray-700 hover:text-brand-600'
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              
              {/* Mobile Connect Button */}
              <Link
                href={`/${currentLang}/yhteystiedot`}
                className="bg-brand-600 hover:bg-brand-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors text-center"
                onClick={() => setMobileMenuOpen(false)}
              >
                {t('nav.connect')}
              </Link>
              
              {/* Mobile Language Selector */}
              <div className="flex items-center justify-center space-x-2 border-t pt-4">
                {Object.keys(languages).map((code) => (
                  <Link
                    key={code}
                    href={`/${code}`}
                    className={`px-3 py-2 rounded text-sm font-medium transition-colors ${
                      code.toUpperCase() === language
                        ? 'bg-brand-600 text-white'
                        : 'text-gray-600 hover:text-brand-600'
                    }`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {code.toUpperCase()}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}