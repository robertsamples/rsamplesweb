import type { MetadataRoute } from 'next';
import { SITE } from '@/data/site';

/** Served at /sitemap.xml. Add a route here when a page is added. The antiSMASH
 *  tool is a rewrite onto its own deployment (next.config.ts) but is served from
 *  this domain, so it is listed too. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE}/`, changeFrequency: 'monthly', priority: 1 },
    { url: `${SITE}/publications`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE}/tools`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE}/antismashtableconverter/`, changeFrequency: 'yearly', priority: 0.5 },
  ];
}
