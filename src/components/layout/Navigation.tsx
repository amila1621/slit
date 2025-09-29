'use client';

import Link from 'next/link';
import { useState, useRef } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { languages } from '@/lib/i18n';

export function Navigation() {
  const { language, t } = useLanguage();
  const currentLang = language.toLowerCase();
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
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
    { href: `/${currentLang}/tarinat`, label: t('nav.stories') },
    { href: `/${currentLang}/tietoa`, label: t('nav.about') },
    { href: `/${currentLang}/yhteystiedot`, label: t('nav.contact') },
  ];

  const serviceItems = [
    { href: `/${currentLang}/palvelut`, label: t('nav.services') || 'All Services' },
    { href: `/${currentLang}/verkkosivut`, label: 'Website Development' },
    { href: `/${currentLang}/brandi`, label: 'Brand Positioning' },
    { href: `/${currentLang}/digitaalinen-konsultointi`, label: 'Digital Consulting' },
  ];

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <nav className="container mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href={`/${currentLang}`} className="text-2xl font-bold text-blue-600">
          Connect
        </Link>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center space-x-8">
          {/* Home link */}
          {navigationItemsBefore.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-gray-700 hover:text-blue-600 transition-colors font-medium"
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
            <button className="text-gray-700 hover:text-blue-600 transition-colors font-medium flex items-center py-2">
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
                      className="block px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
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
              className="text-gray-700 hover:text-blue-600 transition-colors font-medium"
            >
              {item.label}
            </Link>
          ))}
        </div>

        {/* Language Selector */}
        <div className="flex items-center space-x-2">
          {Object.entries(languages).map(([code, name]) => (
            <Link
              key={code}
              href={`/${code}`}
              className={`px-2 py-1 rounded text-sm font-medium transition-colors ${
                code.toUpperCase() === language
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 hover:text-blue-600'
              }`}
            >
              {code.toUpperCase()}
            </Link>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden text-gray-700">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </nav>
    </header>
  );
}