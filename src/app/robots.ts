import type { MetadataRoute } from 'next';
import { site } from '@/config/site';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/admin', '/api/'],
    },
    // Sitemap URLs must be absolute, so it is only advertised once NEXT_PUBLIC_SITE_URL is set.
    ...(site.url && { sitemap: `${site.url}/sitemap.xml`, host: site.url }),
  };
}
