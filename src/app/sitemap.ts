import type { MetadataRoute } from 'next';
import { site } from '@/config/site';
import { prisma } from '@/lib/database';
import { hasCaseStudies } from '@/data/caseStudies';

// Re-generate hourly so newly published CMS pages are picked up without a rebuild.
export const revalidate = 3600;

const languageCodes = ['fi', 'en', 'sv'] as const;

// Public route segments under /[lang]/ ('' is the language home page).
const staticRoutes: { path: string; priority: number; changeFrequency: 'weekly' | 'monthly' | 'yearly' }[] = [
  { path: '', priority: 1, changeFrequency: 'weekly' },
  { path: 'verkkosivut', priority: 0.9, changeFrequency: 'monthly' },
  { path: 'brandi', priority: 0.9, changeFrequency: 'monthly' },
  { path: 'hakukoneoptimointi', priority: 0.9, changeFrequency: 'monthly' },
  { path: 'tekoaly', priority: 0.9, changeFrequency: 'monthly' },
  { path: 'muut-palvelut', priority: 0.7, changeFrequency: 'monthly' },
  { path: 'digitaalinen-konsultointi', priority: 0.6, changeFrequency: 'monthly' },
  { path: 'it-tuki', priority: 0.6, changeFrequency: 'monthly' },
  { path: 'metodimme', priority: 0.6, changeFrequency: 'monthly' },
  { path: 'tietoa', priority: 0.6, changeFrequency: 'monthly' },
  { path: 'yhteystiedot', priority: 0.8, changeFrequency: 'monthly' },
  ...(hasCaseStudies ? [{ path: 'tarinat', priority: 0.7, changeFrequency: 'monthly' as const }] : []),
  { path: 'privacy', priority: 0.2, changeFrequency: 'yearly' },
  { path: 'terms', priority: 0.2, changeFrequency: 'yearly' },
  { path: 'cookies', priority: 0.2, changeFrequency: 'yearly' },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Sitemap URLs must be absolute; without a configured origin there is nothing valid to list.
  if (!site.url) return [];
  const base = site.url;

  const url = (lang: string, path: string) => `${base}/${lang}${path ? `/${path}` : ''}`;

  const entries: MetadataRoute.Sitemap = staticRoutes.flatMap(({ path, priority, changeFrequency }) =>
    languageCodes.map((lang) => ({
      url: url(lang, path),
      changeFrequency,
      priority,
      alternates: {
        languages: Object.fromEntries(languageCodes.map((alt) => [alt, url(alt, path)])),
      },
    }))
  );

  // Published CMS content, served by /[lang]/[slug].
  try {
    const published = await prisma.content.findMany({
      where: { status: 'PUBLISHED' },
      select: { slug: true, language: true, updatedAt: true },
    });
    for (const item of published) {
      entries.push({
        url: url(item.language.toLowerCase(), item.slug),
        lastModified: item.updatedAt,
        changeFrequency: 'monthly',
        priority: 0.5,
      });
    }
  } catch (error) {
    console.error('Sitemap: could not load CMS content', error);
  }

  return entries;
}
