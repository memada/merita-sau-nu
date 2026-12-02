import type { Metadata } from 'next';
import SectionHub from '../../components/SectionHub';

export const metadata: Metadata = {
  title: 'Calculatoare pentru energie și panouri fotovoltaice',
  description:
    'Instrumente orientative pentru decizii despre baterii și sisteme fotovoltaice pentru locuință.',
  alternates: { canonical: '/calculatoare' },
  openGraph: {
    title: 'Calculatoare pentru energie și panouri fotovoltaice | Merită sau Nu',
    description:
      'Instrumente orientative pentru decizii despre baterii și sisteme fotovoltaice pentru locuință.',
    url: '/calculatoare',
  },
};

export default function CalculatoarePage() {
  return (
    <SectionHub
      eyebrow="INSTRUMENTE DE DECIZIE"
      title="Calculatoare"
      intro="Alege instrumentul potrivit întrebării tale. Estimările sunt orientative și explică ipotezele folosite."
      topics={[
        {
          title: 'Calculator baterie',
          description:
            'Estimează o zonă de capacitate pornind de la consumul de seară și situația sistemului tău.',
          href: '/calculator-baterie',
          actionLabel: 'Deschide calculatorul',
          status: 'Disponibil',
        },
        {
          title: 'Dimensionare fotovoltaică',
          description:
            'Instrumentul pentru estimarea puterii și producției anuale este în pregătire.',
          status: 'În pregătire',
        },
        {
          title: 'Costuri și amortizare',
          description:
            'Estimarea economiilor și a perioadei de recuperare va fi adăugată după definirea ipotezelor.',
          status: 'În pregătire',
        },
      ]}
      note="Calculatorul de baterie nu dimensionează sistemul fotovoltaic și nu calculează economii sau amortizare."
    />
  );
}
