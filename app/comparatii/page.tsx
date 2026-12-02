import type { Metadata } from 'next';
import SectionHub from '../../components/SectionHub';

export const metadata: Metadata = {
  title: 'Comparații de sisteme fotovoltaice și baterii',
  description:
    'Comparații practice între configurații și tehnologii, cu criterii și ipoteze explicate.',
  alternates: { canonical: '/comparatii' },
  openGraph: {
    title: 'Comparații de sisteme fotovoltaice și baterii | Merită sau Nu',
    description:
      'Comparații practice între configurații și tehnologii, cu criterii și ipoteze explicate.',
    url: '/comparatii',
  },
};

export default function ComparatiiPage() {
  return (
    <SectionHub
      eyebrow="SCENARII EXPLICATE"
      title="Comparații"
      intro="O soluție potrivită depinde de locuință, consum și obiectiv. Comparațiile vor pune aceleași criterii alături și vor arăta unde se schimbă rezultatul."
      topics={[
        {
          title: 'Cu baterie sau fără baterie',
          description: 'Cost, autoconsum, utilizarea energiei și limitele fiecărui scenariu.',
        },
        {
          title: 'Sisteme de 3, 5 și 10 kW',
          description: 'Cum diferă producția estimată și pentru ce profil de consum pot avea sens.',
        },
        {
          title: 'Tehnologii de baterii',
          description: 'Capacitate utilizabilă, durată de viață, garanții și criterii de selecție.',
        },
        {
          title: 'Tipuri de invertoare',
          description: 'Diferențe relevante pentru extindere, baterie și funcționarea sistemului.',
        },
      ]}
      note="Comparațiile detaliate nu sunt publicate încă. Nu recomandăm un brand sau o configurație fără date și ipoteze comparabile."
      action={{ href: '/calculator-baterie', label: 'Începe cu calculatorul bateriei' }}
    />
  );
}
