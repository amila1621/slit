import { site } from '@/config/site';
import { t } from '@/lib/i18n';
import { categoryRoutes, coreCategoryIds, getStartingPrice } from '@/data/servicePackages';
import { formatStartingPrice } from '@/lib/formatPackage';
import { hasCaseStudies } from '@/data/caseStudies';

// /llms.txt — a plain-Markdown summary of the site for AI assistants (https://llmstxt.org).
// Built from the same i18n strings, service data and company config as the site,
// so it never says more than the site itself does.

export const dynamic = 'force-static';

export function GET() {
  const lang = 'EN';
  // Links are absolute once NEXT_PUBLIC_SITE_URL is set, root-relative until then.
  const base = site.url ?? '';
  const link = (path: string, langCode = 'en') => `${base}/${langCode}${path ? `/${path}` : ''}`;

  const coreServices = coreCategoryIds.map((id) => {
    const price = getStartingPrice(id);
    const priceText = price !== null ? ` (${formatStartingPrice(price, lang)})` : '';
    return `- [${t(`category.${id}.name`, lang)}](${link(categoryRoutes[id])}): ${t(`overview.${id}.desc`, lang)}${priceText}`;
  });

  const contactLines = [
    site.email && `- Email: ${site.email}`,
    site.phone && `- Phone: ${site.phone}`,
    site.address && `- Location: ${site.address}, Finland`,
    site.businessId && `- Business ID (Y-tunnus): ${site.businessId}`,
  ].filter(Boolean);

  const body = `# ${site.name}

> ${t('meta.description', lang)}

${site.name} is a digital agency for Finnish small businesses. The site is available in Finnish (primary, /fi), English (/en) and Swedish (/sv); the same pages exist under each language prefix.

## Core services

${coreServices.join('\n')}

## Other services

- [${t('nav.services.other', lang)}](${link('muut-palvelut')}): IT support, digital consulting, system design and apps
- [Digital consulting](${link('digitaalinen-konsultointi')})
- [IT support](${link('it-tuki')})

## Company

- [${t('nav.about', lang)}](${link('tietoa')})
- [${t('nav.method', lang)}](${link('metodimme')})
${hasCaseStudies ? `- [${t('nav.stories', lang)}](${link('tarinat')})\n` : ''}- [${t('nav.contact', lang)}](${link('yhteystiedot')})
${contactLines.length > 0 ? `\n## Contact\n\n${contactLines.join('\n')}\n` : ''}
## Optional

- [Finnish home page](${link('', 'fi')})
- [Swedish home page](${link('', 'sv')})
- [Privacy policy](${link('privacy')})
- [Terms of service](${link('terms')})
`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
