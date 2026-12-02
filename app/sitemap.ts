import type { MetadataRoute } from 'next';
import { appUrl } from '../lib/config';
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    '',
    '/calculatoare',
    '/calculator-baterie',
    '/ghiduri',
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
}
