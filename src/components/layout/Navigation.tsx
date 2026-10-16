'use client';

import Link from 'next/link';
import { useState, useRef, useEffect } from 'react';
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
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileMenuTop, setMobileMenuTop] = useState(0);
  const headerRef = useRef<HTMLElement>(null);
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

  // `icon` is a Heroicons outline path, shown on the mobile service cards.
  const serviceItems = [
    {
      href: `/${currentLang}/verkkosivut`,
      label: t('nav.services.websites'),
      icon: 'M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25m18 0A2.25 2.25 0 0018.75 3H5.25A2.25 2.25 0 003 5.25m18 0V12a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 12V5.25',
    },
    {
      href: `/${currentLang}/brandi`,
      label: t('nav.services.branding'),
      icon: 'M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456z',
    },
    {
      href: `/${currentLang}/hakukoneoptimointi`,
      label: t('nav.services.seo'),
      icon: 'M15 10.5a3 3 0 11-6 0 3 3 0 016 0zM19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z',
    },
    {
      href: `/${currentLang}/tekoaly`,
      label: t('nav.services.ai'),
      icon: 'M8.25 3v1.5M4.5 8.25H3m18 0h-1.5M4.5 12H3m18 0h-1.5m-15 3.75H3m18 0h-1.5M8.25 19.5V21M12 3v1.5m0 15V21m3.75-18v1.5m0 15V21m-9-1.5h10.5a2.25 2.25 0 002.25-2.25V6.75a2.25 2.25 0 00-2.25-2.25H6.75A2.25 2.25 0 004.5 6.75v10.5a2.25 2.25 0 002.25 2.25zm.75-12h9v9h-9v-9z',
    },
    {
      href: `/${currentLang}/muut-palvelut`,
      label: t('nav.services.other'),
      icon: 'M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25a2.25 2.25 0 01-2.25-2.25v-2.25z',
    },
  ];

  const isActivePath = (href: string) => {
    if (href === `/${currentLang}`) {
      return pathname === `/${currentLang}` || pathname === `/${currentLang}/`;
    }
    return pathname.startsWith(href);
  };

  const isServicePath = serviceItems.some((item) => isActivePath(item.href));

  const toggleMobileMenu = () => {
    if (!mobileMenuOpen) {
      // The sheet sits directly under the header, whatever its rendered height.
      setMobileMenuTop(headerRef.current?.getBoundingClientRect().bottom ?? 0);
      setMobileServicesOpen(isServicePath);
    }
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const closeMobileMenu = () => setMobileMenuOpen(false);

  // While the mobile menu is open: lock page scroll, close on Escape or when resized to desktop.
  useEffect(() => {
    if (!mobileMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    const desktopQuery = window.matchMedia('(min-width: 768px)');
    const onDesktopChange = () => {
      if (desktopQuery.matches) setMobileMenuOpen(false);
    };

    window.addEventListener('keydown', onKeyDown);
    desktopQuery.addEventListener('change', onDesktopChange);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
      desktopQuery.removeEventListener('change', onDesktopChange);
    };
  }, [mobileMenuOpen]);

  // Items fade/slide in one after another when the sheet opens.
  const stagger = (index: number) => ({
    className: `transition-all duration-300 ease-out ${
      mobileMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
    }`,
    style: { transitionDelay: mobileMenuOpen ? `${60 + index * 40}ms` : '0ms' },
  });

  const mobileLinkClass = (active: boolean) =>
    `group relative flex items-center justify-between rounded-xl px-4 py-3.5 text-lg font-semibold transition-colors ${
      active
        ? 'bg-brand-50 text-brand-700 before:absolute before:left-0 before:top-3 before:bottom-3 before:w-1 before:rounded-full before:bg-brand-600'
        : 'text-gray-900 hover:bg-gray-50'
    }`;

  const chevron = (
    <svg
      aria-hidden="true"
      className="h-5 w-5 text-gray-300 transition-all group-hover:translate-x-0.5 group-hover:text-brand-600"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
    </svg>
  );

  const mobileItemsAfterOffset = navigationItemsBefore.length + 1;

  return (
    <header ref={headerRef} className="bg-white border-b border-gray-200 sticky top-0 z-50">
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
          type="button"
          className="md:hidden -mr-2 flex h-11 w-11 items-center justify-center rounded-full text-gray-900 transition-colors hover:bg-gray-100"
          onClick={toggleMobileMenu}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-menu"
          aria-label={t(mobileMenuOpen ? 'nav.menu.close' : 'nav.menu.open')}
        >
          <span aria-hidden="true" className="relative block h-4 w-5">
            <span className={`absolute left-0 h-0.5 w-5 rounded-full bg-current transition-all duration-300 ${
              mobileMenuOpen ? 'top-[7px] rotate-45' : 'top-0'
            }`} />
            <span className={`absolute left-0 top-[7px] h-0.5 w-5 rounded-full bg-current transition-opacity duration-200 ${
              mobileMenuOpen ? 'opacity-0' : 'opacity-100'
            }`} />
            <span className={`absolute left-0 h-0.5 rounded-full bg-current transition-all duration-300 ${
              mobileMenuOpen ? 'top-[7px] w-5 -rotate-45' : 'top-[14px] w-3.5'
            }`} />
          </span>
        </button>
      </nav>

      {/* Mobile Menu: full-height sheet under the header */}
      <div
        id="mobile-menu"
        inert={!mobileMenuOpen}
        style={{ top: mobileMenuTop }}
        className={`md:hidden fixed inset-x-0 bottom-0 flex flex-col bg-white transition-all duration-300 ease-out ${
          mobileMenuOpen ? 'opacity-100 translate-y-0' : 'pointer-events-none opacity-0 -translate-y-2'
        }`}
      >
        <nav className="flex-1 overflow-y-auto overscroll-contain px-4 pt-4 pb-8">
          <ul className="space-y-1">
            {navigationItemsBefore.map((item, i) => (
              <li key={item.href} {...stagger(i)}>
                <Link
                  href={item.href}
                  className={mobileLinkClass(isActivePath(item.href))}
                  aria-current={isActivePath(item.href) ? 'page' : undefined}
                  onClick={closeMobileMenu}
                >
                  {item.label}
                  {chevron}
                </Link>
              </li>
            ))}

            {/* Services group */}
            <li {...stagger(navigationItemsBefore.length)}>
              <button
                type="button"
                className={`${mobileLinkClass(isServicePath)} w-full text-left`}
                onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                aria-expanded={mobileServicesOpen}
                aria-controls="mobile-services"
              >
                {t('nav.services')}
                <svg
                  aria-hidden="true"
                  className={`h-5 w-5 transition-transform duration-300 ${mobileServicesOpen ? 'rotate-180 text-brand-600' : 'text-gray-400'}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div
                id="mobile-services"
                inert={!mobileServicesOpen}
                className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                  mobileServicesOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                }`}
              >
                {/* No padding on this clipping wrapper, so the collapsed row is truly 0px tall */}
                <div className="overflow-hidden">
                  <ul className="grid grid-cols-2 gap-2 px-1 pt-2 pb-3">
                    {serviceItems.map((item, i) => {
                      const active = isActivePath(item.href);
                      // Odd item count: the last card spans the full row and lays out horizontally.
                      const wide = i === serviceItems.length - 1 && serviceItems.length % 2 === 1;
                      return (
                        <li key={item.href} className={wide ? 'col-span-2' : undefined}>
                          <Link
                            href={item.href}
                            className={`group flex h-full gap-3 rounded-2xl border p-3.5 transition-colors ${
                              wide ? 'flex-row items-center' : 'flex-col'
                            } ${
                              active
                                ? 'border-brand-200 bg-brand-50 text-brand-700'
                                : 'border-gray-200 bg-white text-gray-900 hover:border-brand-200 hover:bg-brand-50/50'
                            }`}
                            aria-current={active ? 'page' : undefined}
                            onClick={closeMobileMenu}
                          >
                            <span
                              aria-hidden="true"
                              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors ${
                                active ? 'bg-brand-600 text-white' : 'bg-brand-50 text-brand-600 group-hover:bg-brand-100'
                              }`}
                            >
                              <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d={item.icon} />
                              </svg>
                            </span>
                            <span className="hyphens-auto break-words text-sm font-semibold leading-snug">{item.label}</span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </li>

            {navigationItemsAfter.map((item, i) => (
              <li key={item.href} {...stagger(mobileItemsAfterOffset + i)}>
                <Link
                  href={item.href}
                  className={mobileLinkClass(isActivePath(item.href))}
                  aria-current={isActivePath(item.href) ? 'page' : undefined}
                  onClick={closeMobileMenu}
                >
                  {item.label}
                  {chevron}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Pinned footer: primary action + language switch */}
        <div className="space-y-4 border-t border-gray-100 px-4 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
          <Link
            href={`/${currentLang}/yhteystiedot`}
            className="group flex items-center justify-center gap-2 rounded-xl bg-brand-600 py-3.5 font-semibold text-white transition-colors hover:bg-brand-700"
            onClick={closeMobileMenu}
          >
            {t('nav.connect')}
            <svg aria-hidden="true" className="h-5 w-5 transition-transform group-hover:translate-x-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>

          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-500">{t('nav.language')}</span>
            <div role="group" aria-label={t('nav.language')} className="inline-flex rounded-full bg-gray-100 p-1">
              {Object.keys(languages).map((code) => {
                const active = code.toUpperCase() === language;
                return (
                  <Link
                    key={code}
                    href={`/${code}`}
                    hrefLang={code}
                    aria-current={active ? 'true' : undefined}
                    className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-all ${
                      active ? 'bg-white text-brand-700 shadow-sm' : 'text-gray-500 hover:text-gray-900'
                    }`}
                    onClick={closeMobileMenu}
                  >
                    {code.toUpperCase()}
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}