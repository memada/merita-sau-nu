import { GUIDE_CATEGORIES } from './categories';

export type GuideCategoryId = (typeof GUIDE_CATEGORIES)[number]['id'];
export type GuideCategory = (typeof GUIDE_CATEGORIES)[number];

export type GuideHeadingBlock = {
  type: 'heading';
  level: 2 | 3;
  text: string;
};

export type GuideBlock =
  | GuideHeadingBlock
  | { type: 'paragraph'; text: string }
  | { type: 'list'; ordered?: boolean; items: string[] }
  | {
      type: 'image';
      src: string;
      alt: string;
      width: number;
      height: number;
      caption?: string;
    }
  | {
      type: 'table';
      caption: string;
      headers: string[];
      rows: string[][];
    }
  | {
      type: 'callout';
      tone: 'info' | 'warning';
      title: string;
      text: string;
    };

export type GuideArticle = {
  slug: string;
  title: string;
  subtitle: string;
  introduction: string;
  seoDescription: string;
  categoryId: GuideCategoryId;
  coverImage: {
    src: string;
    alt: string;
    width: number;
    height: number;
    caption?: string;
  };
  publishedAt: string;
  updatedAt: string;
  keyPoints: string[];
  content: GuideBlock[];
  sources: { title: string; url: string; publisher?: string }[];
  faqs: { question: string; answer: string }[];
  relatedSlugs: string[];
  calculators: {
    href: '/calculator-baterie' | '/calculatoare';
    title: string;
    description: string;
  }[];
  featured?: boolean;
};

export type PreparedGuideBlock =
  | Exclude<GuideBlock, GuideHeadingBlock>
  | (GuideHeadingBlock & { id: string });
