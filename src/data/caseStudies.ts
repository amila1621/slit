import type { Language } from '@/types/database';

// Client case studies shown on /[lang]/tarinat.
//
// Only add REAL projects, with the client's permission. While this list is
// empty, the stories page returns 404 and is hidden from the navigation and
// footer; adding the first entry brings it back automatically.

/** Finnish is required; other languages fall back to Finnish. */
export type LocalizedText = { FI: string } & Partial<Record<Exclude<Language, 'FI'>, string>>;

export interface CaseStudy {
  slug: string;
  company: string;
  industry: LocalizedText;
  title: LocalizedText;
  challenge: LocalizedText;
  solution: LocalizedText;
  /** Only results the client has agreed to publish and that can be backed up. */
  results: LocalizedText[];
  testimonial?: {
    quote: LocalizedText;
    author: string;
    authorTitle: LocalizedText;
  };
  /** Path under /public, e.g. '/images/cases/company.jpg' */
  image?: string;
  /** Live site, if the client is happy to be linked. */
  url?: string;
}

export const caseStudies: CaseStudy[] = [];

export const hasCaseStudies = caseStudies.length > 0;

export function localize(text: LocalizedText, language: Language): string {
  return text[language] ?? text.FI;
}
