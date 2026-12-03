import type { MetadataRoute } from 'next';
import { guideArticles } from '../content/guides';
import { appUrl } from '../lib/config';
export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = [
    '',
    '/calculatoare',
    '/calculator-baterie',
    '/ghiduri',
    '/ghiduri/panouri-fotovoltaice',
    '/comparatii',
    '/prosumator',
    '/verifica-oferta',
    '/confidentialitate',
    '/termeni',
  ].map((path) => ({
    url: `${appUrl()}${path}`,
    changeFrequency: 'monthly',
    priority: path ? 0.7 : 1,
  }));

  const articles = guideArticles.map((article) => ({
    url: `${appUrl()}/ghiduri/${article.slug}`,
    lastModified: new Date(`${article.updatedAt}T00:00:00.000Z`),
    changeFrequency: 'yearly' as const,
    priority: 0.6,
  }));

  return [...pages, ...articles];
}
