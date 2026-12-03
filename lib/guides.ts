import type { Metadata } from 'next';
import { GUIDE_CATEGORIES } from '../content/guides/categories';
import type { GuideArticle, GuideBlock, PreparedGuideBlock } from '../content/guides/types';

const READING_WORDS_PER_MINUTE = 200;

export function getGuideCategory(categoryId: GuideArticle['categoryId']) {
  return GUIDE_CATEGORIES.find((category) => category.id === categoryId);
}

/** The content registry is the public set; order category listings by latest update. */
export function getGuideArticlesByCategory(
  articles: readonly GuideArticle[],
  categoryId: GuideArticle['categoryId'],
): GuideArticle[] {
  return articles
    .filter((article) => article.categoryId === categoryId)
    .sort(
      (first, second) =>
        second.updatedAt.localeCompare(first.updatedAt) ||
        second.publishedAt.localeCompare(first.publishedAt),
    );
}

export function prepareGuideBlocks(blocks: GuideBlock[]): PreparedGuideBlock[] {
  const usedIds = new Set<string>();

  return blocks.map((block) => {
    if (block.type !== 'heading') return block;

    const baseId = slugifyHeading(block.text);
    let id = baseId;
    let suffix = 2;
    while (usedIds.has(id)) {
      id = `${baseId}-${suffix}`;
      suffix += 1;
    }
    usedIds.add(id);
    return { ...block, id };
  });
}

export function slugifyHeading(text: string): string {
  const slug = text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .replace(/&/g, ' si ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

  return slug || 'sectiune';
}

export function estimateGuideReadingMinutes(article: GuideArticle): number {
  const textParts = [article.title, article.subtitle, article.introduction, ...article.keyPoints];

  for (const block of article.content) {
    switch (block.type) {
      case 'heading':
      case 'paragraph':
      case 'callout':
        textParts.push(block.text);
        if (block.type === 'callout') textParts.push(block.title);
        break;
      case 'list':
        textParts.push(...block.items);
        break;
      case 'table':
        textParts.push(block.caption, ...block.headers, ...block.rows.flat());
        break;
      case 'image':
        if (block.caption) textParts.push(block.caption);
        break;
    }
  }

  for (const faq of article.faqs) textParts.push(faq.question, faq.answer);

  const wordCount = textParts.join(' ').match(/[\p{L}\p{N}]+(?:['’.-][\p{L}\p{N}]+)*/gu)?.length;

  return Math.max(1, Math.ceil((wordCount || 0) / READING_WORDS_PER_MINUTE));
}

export function formatGuideDate(date: string): string {
  return new Intl.DateTimeFormat('ro-RO', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${date}T00:00:00.000Z`));
}

export function createGuideMetadata(article: GuideArticle): Metadata {
  const canonical = `/ghiduri/${article.slug}`;
  const openGraphTitle = `${article.title} | Merită sau Nu`;

  return {
    title: article.title,
    description: article.seoDescription,
    alternates: { canonical },
    robots: { index: true, follow: true },
    openGraph: {
      type: 'article',
      title: openGraphTitle,
      description: article.seoDescription,
      url: canonical,
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
      images: [
        {
          url: article.coverImage.src,
          alt: article.coverImage.alt,
          width: article.coverImage.width,
          height: article.coverImage.height,
        },
      ],
    },
  };
}

export function createArticleStructuredData(article: GuideArticle, siteUrl: string) {
  const category = getGuideCategory(article.categoryId);
  const url = new URL(`/ghiduri/${article.slug}`, siteUrl).toString();

  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.seoDescription,
    image: [new URL(article.coverImage.src, siteUrl).toString()],
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    articleSection: category?.title,
    mainEntityOfPage: url,
    publisher: {
      '@type': 'Organization',
      name: 'Merită sau Nu',
      url: siteUrl,
    },
  };
}

export function createBreadcrumbStructuredData(article: GuideArticle, siteUrl: string) {
  const items = [
    { name: 'Acasă', url: new URL('/', siteUrl).toString() },
    { name: 'Ghiduri', url: new URL('/ghiduri', siteUrl).toString() },
    { name: article.title, url: new URL(`/ghiduri/${article.slug}`, siteUrl).toString() },
  ];

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
