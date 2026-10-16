import type { Metadata } from 'next';
import { site } from '@/config/site';
import { getLanguageFromCode } from '@/lib/i18n';

const languageCodes = ['fi', 'en', 'sv'] as const;

/**
 * Canonical URL and hreflang links for a page under /[lang]/.
 * `path` is the route segment shared by all languages ('' for the home page).
 * Every page must set this itself: metadata from the [lang] layout cannot know
 * the current path, so a canonical there would point every page at the home page.
 */
export function localizedAlternates(lang: string, path = ''): Metadata['alternates'] {
  if (!site.url) return undefined;
  const url = (code: string) => `${site.url}/${code}${path ? `/${path}` : ''}`;
  const current = getLanguageFromCode(lang).toLowerCase();

  return {
    canonical: url(current),
    languages: {
      ...Object.fromEntries(languageCodes.map((code) => [code, url(code)])),
      'x-default': url('fi'),
    },
  };
}
