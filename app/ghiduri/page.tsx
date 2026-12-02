import type { Metadata } from 'next';
import SectionHub from '../../components/SectionHub';

export const metadata: Metadata = {
  title: 'Ghiduri despre panouri fotovoltaice și energie pentru locuință',
  description:
    'Ghiduri practice despre sisteme fotovoltaice, baterii, costuri, echipamente și mentenanță.',
  alternates: { canonical: '/ghiduri' },
  openGraph: {
    title: 'Ghiduri despre panouri fotovoltaice și energie pentru locuință | Merită sau Nu',
    description:
      'Ghiduri practice despre sisteme fotovoltaice, baterii, costuri, echipamente și mentenanță.',
    url: '/ghiduri',
  },
};

export default function GhiduriPage() {
  return (
    <SectionHub
      eyebrow="INFORMAȚII PENTRU DECIZII MAI BUNE"
      title="Ghiduri"
      intro="Aici organizăm explicațiile practice despre energia pentru locuință. Fiecare ghid va arăta sursele consultate și când au fost verificate."
      topics={[
        {
          title: 'Panouri fotovoltaice',
          description:
            'Alegerea sistemului, puterea potrivită, acoperișul și documentele necesare.',
        },
        {
          title: 'Baterii',
          description:
            'Capacitate, tehnologii, durată de viață și situațiile în care bateria poate să nu merite.',
        },
        {
          title: 'Costuri și economii',
          description: 'Costuri inițiale, autoconsum, energie injectată și amortizare.',
        },
        {
          title: 'Echipamente și oferte',
          description: 'Panouri, invertoare, garanții și elementele unei oferte complete.',
        },
        {
          title: 'Mentenanță și optimizare',
          description: 'Monitorizare, probleme frecvente, întreținere și extinderea sistemului.',
        },
      ]}
      note="Articolele individuale nu sunt publicate încă. Categoriile de mai sus indică structura ghidurilor, nu pagini separate."
    />
  );
}
