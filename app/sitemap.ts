import type { MetadataRoute } from 'next';
import { absoluteUrl, locales, serviceSlugs } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = ['', 'portfolio', 'contacto', 'privacidade', 'termos'];
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    for (const path of staticPaths) {
      entries.push({
        url: absoluteUrl(locale, path),
        lastModified: new Date(),
        changeFrequency: path === '' ? 'weekly' : 'monthly',
        priority: path === '' ? 1 : 0.7
      });
    }

    for (const service of serviceSlugs) {
      entries.push({
        url: absoluteUrl(locale, service),
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 0.85
      });
    }
  }

  return entries;
}
