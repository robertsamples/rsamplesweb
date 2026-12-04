import type { MetadataRoute } from 'next';
import { SITE } from '@/data/site';

/** Served at /robots.txt. Everything is public; the tool's API endpoint is not a
 *  page, so crawlers are kept off it. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: '/antismashtableconverter/api/',
    },
    sitemap: `${SITE}/sitemap.xml`,
  };
}
