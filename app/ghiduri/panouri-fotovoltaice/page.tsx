import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import GuideCategoryPage from '../../../components/guides/GuideCategoryPage';
import { guideArticles } from '../../../content/guides';
import type { GuideArticle } from '../../../content/guides/types';
import { getGuideArticlesByCategory, getGuideCategory } from '../../../lib/guides';

const categoryId = 'panouri-fotovoltaice';

const topics = [
  {
    title: 'Cum funcționează panourile fotovoltaice',
    description: 'Noțiuni introductive despre funcționarea panourilor și rolul componentelor.',
  },
  {
    title: 'Dimensionarea sistemului',
    description: 'Întrebări și factori de analizat când alegi puterea unui sistem pentru locuință.',
  },
  {
    title: 'Producția de energie',
    description: 'Cum să interpretezi estimările de producție și ipotezele din spatele lor.',
  },
  {
    title: 'Costuri și investiții',
    description: 'Elementele unei investiții și informațiile utile pentru compararea ofertelor.',
  },
  {
    title: 'Instalare și alegerea echipamentelor',
    description: 'Aspecte de urmărit în proiect, în lista componentelor și în lucrările incluse.',
  },
  {
    title: 'Factori care influențează producția',
    description: 'Condițiile amplasării și ale sistemului care intră în evaluarea producției.',
  },
];

const calculators = [
  {
    href: '/calculator-baterie',
    title: 'Calculator baterie',
    description:
      'Estimează o zonă de capacitate pornind de la consumul de seară și situația sistemului tău.',
  },
] satisfies GuideArticle['calculators'];

export const metadata: Metadata = {
  title: 'Panouri fotovoltaice: ghiduri pentru locuință',
  description:
    'Ghiduri despre funcționarea panourilor fotovoltaice, dimensionarea sistemului, producție, costuri, instalare și alegerea echipamentelor.',
  alternates: { canonical: '/ghiduri/panouri-fotovoltaice' },
  openGraph: {
    type: 'website',
    title: 'Panouri fotovoltaice: ghiduri pentru locuință | Merită sau Nu',
    description:
      'Explorează subiecte despre sistemele fotovoltaice, producția de energie și alegerea echipamentelor.',
    url: '/ghiduri/panouri-fotovoltaice',
  },
};

export default function PanouriFotovoltaicePage() {
  const category = getGuideCategory(categoryId);
  if (!category) notFound();

  return (
    <GuideCategoryPage
      category={category}
      articles={getGuideArticlesByCategory(guideArticles, categoryId)}
      topics={topics}
      calculators={calculators}
    />
  );
}
