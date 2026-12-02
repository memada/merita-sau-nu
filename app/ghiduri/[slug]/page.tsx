import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import GuideArticlePage from '../../../components/guides/GuideArticle';
import { guideArticles } from '../../../content/guides';
import { createGuideMetadata } from '../../../lib/guides';

export const dynamicParams = false;

export function generateStaticParams() {
  return guideArticles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = guideArticles.find((item) => item.slug === slug);

  return article
    ? createGuideMetadata(article)
    : { title: 'Ghid negăsit', robots: { index: false, follow: false } };
}

export default async function GuideArticleRoute({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = guideArticles.find((item) => item.slug === slug);
  if (!article) notFound();

  const relatedArticles = article.relatedSlugs
    .map((relatedSlug) => guideArticles.find((item) => item.slug === relatedSlug))
    .filter((item) => item !== undefined);

  return <GuideArticlePage article={article} relatedArticles={relatedArticles} />;
}
