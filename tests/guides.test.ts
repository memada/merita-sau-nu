import assert from 'node:assert/strict';
import test from 'node:test';
import {
  createArticleStructuredData,
  createBreadcrumbStructuredData,
  createGuideMetadata,
  estimateGuideReadingMinutes,
  formatGuideDate,
  getGuideArticlesByCategory,
  prepareGuideBlocks,
  serializeJsonLd,
} from '../lib/guides';
import { guideArticleTestFixture } from './fixtures/guides/guideArticle';

test('guide headings produce stable, unique ids for the generated contents list', () => {
  const headings = prepareGuideBlocks([
    { type: 'heading', level: 2, text: 'Capacitate utilizabilă' },
    { type: 'heading', level: 3, text: 'Și condiții de test' },
    { type: 'heading', level: 2, text: 'Capacitate utilizabilă' },
    { type: 'heading', level: 2, text: 'Capacitate utilizabilă 2' },
  ]);

  assert.deepEqual(
    headings.map((heading) => (heading.type === 'heading' ? heading.id : null)),
    [
      'capacitate-utilizabila',
      'si-conditii-de-test',
      'capacitate-utilizabila-2',
      'capacitate-utilizabila-2-2',
    ],
  );
});

test('guide reading time is estimated from article text and has a one minute minimum', () => {
  assert.equal(estimateGuideReadingMinutes(guideArticleTestFixture), 1);
});

test('article metadata includes canonical, description and article Open Graph fields', () => {
  const metadata = createGuideMetadata(guideArticleTestFixture);

  assert.equal(metadata.title, guideArticleTestFixture.title);
  assert.equal(metadata.description, guideArticleTestFixture.seoDescription);
  assert.deepEqual(metadata.alternates, { canonical: '/ghiduri/articol-test-template' });
  assert.equal(
    metadata.openGraph && 'type' in metadata.openGraph ? metadata.openGraph.type : undefined,
    'article',
  );
  assert.equal(metadata.openGraph?.url, '/ghiduri/articol-test-template');
});

test('article and breadcrumb JSON-LD contain canonical public URLs', () => {
  const siteUrl = 'https://meritasaunu.example';
  const articleData = createArticleStructuredData(guideArticleTestFixture, siteUrl);
  const breadcrumbData = createBreadcrumbStructuredData(guideArticleTestFixture, siteUrl);

  assert.equal(articleData['@type'], 'Article');
  assert.equal(articleData.mainEntityOfPage, `${siteUrl}/ghiduri/articol-test-template`);
  assert.equal(breadcrumbData['@type'], 'BreadcrumbList');
  assert.equal(breadcrumbData.itemListElement.length, 3);
  assert.match(serializeJsonLd({ title: '<script>' }), /\\u003cscript>/);
});

test('guide dates format consistently in Romanian', () => {
  assert.equal(formatGuideDate('2026-11-15'), '15 noiembrie 2026');
});

test('category article listings include only that category and sort by latest update', () => {
  const olderSolarArticle = {
    ...guideArticleTestFixture,
    slug: 'panouri-articol-mai-vechi',
    categoryId: 'panouri-fotovoltaice' as const,
    updatedAt: '2026-11-18',
  };
  const newerSolarArticle = {
    ...guideArticleTestFixture,
    slug: 'panouri-articol-mai-nou',
    categoryId: 'panouri-fotovoltaice' as const,
    updatedAt: '2026-11-21',
  };

  const articles = getGuideArticlesByCategory(
    [olderSolarArticle, guideArticleTestFixture, newerSolarArticle],
    'panouri-fotovoltaice',
  );

  assert.deepEqual(
    articles.map((article) => article.slug),
    ['panouri-articol-mai-nou', 'panouri-articol-mai-vechi'],
  );
});
