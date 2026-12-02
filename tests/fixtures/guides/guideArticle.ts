import type { GuideArticle } from '../../../content/guides/types';

export const guideArticleTestFixture: GuideArticle = {
  slug: 'articol-test-template',
  title: 'Articol de test pentru template',
  subtitle: 'Subtitlu demonstrativ folosit numai în verificările automate.',
  introduction:
    'Acesta este un fixture de test. Textul nu conține recomandări tehnice și nu este publicat în registrul de articole.',
  seoDescription: 'Metadate demonstrative pentru testarea template-ului de articol.',
  categoryId: 'baterii',
  coverImage: {
    src: '/guides/home-battery.svg',
    alt: 'Imagine de test pentru coperta articolului',
    width: 720,
    height: 450,
    caption: 'Legendă demonstrativă pentru imaginea principală.',
  },
  publishedAt: '2026-11-15',
  updatedAt: '2026-11-20',
  keyPoints: ['Punct demonstrativ unu.', 'Punct demonstrativ doi.'],
  content: [
    { type: 'heading', level: 2, text: 'Prima secțiune' },
    { type: 'paragraph', text: 'Paragraf demonstrativ pentru testarea randării.' },
    { type: 'heading', level: 3, text: 'Subsecțiune cu diacritice' },
    { type: 'list', items: ['Element demonstrativ unu.', 'Element demonstrativ doi.'] },
    {
      type: 'list',
      ordered: true,
      items: ['Pas demonstrativ unu.', 'Pas demonstrativ doi.'],
    },
    {
      type: 'table',
      caption: 'Tabel de test cu derulare pe ecrane înguste.',
      headers: ['Câmp', 'Valoare', 'Observație'],
      rows: [['Exemplu', 'Test', 'Conținut demonstrativ']],
    },
    {
      type: 'image',
      src: '/guides/maintenance.svg',
      alt: 'Imagine demonstrativă în corpul articolului',
      width: 720,
      height: 450,
      caption: 'Legendă pentru ilustrația de test.',
    },
    {
      type: 'callout',
      tone: 'info',
      title: 'Casetă informativă de test',
      text: 'Acest text verifică randarea unei casete informative.',
    },
    {
      type: 'callout',
      tone: 'warning',
      title: 'Atenționare de test',
      text: 'Acest text verifică randarea unei atenționări.',
    },
  ],
  sources: [
    {
      title: 'Referință simulată pentru test',
      url: 'https://example.com/test-reference',
      publisher: 'Domeniu rezervat pentru exemple',
    },
  ],
  faqs: [
    {
      question: 'Ce conține acest articol?',
      answer: 'Doar date demonstrative pentru testarea interfeței.',
    },
  ],
  relatedSlugs: ['articol-test-asemanator'],
  calculators: [
    {
      href: '/calculator-baterie',
      title: 'Calculator de test',
      description: 'Legătură demonstrativă către un instrument existent.',
    },
  ],
};

export const relatedGuideArticleTestFixture: GuideArticle = {
  ...guideArticleTestFixture,
  slug: 'articol-test-asemanator',
  title: 'Articol asemănător de test',
  relatedSlugs: [],
};
