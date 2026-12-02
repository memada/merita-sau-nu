import type { Metadata } from 'next';
import SectionHub from '../../components/SectionHub';

export const metadata: Metadata = {
  title: 'Ghidul prosumatorului',
  description:
    'Informații organizate despre pașii, documentele, facturarea și drepturile prosumatorilor.',
  alternates: { canonical: '/prosumator' },
  openGraph: {
    title: 'Ghidul prosumatorului | Merită sau Nu',
    description:
      'Informații organizate despre pașii, documentele, facturarea și drepturile prosumatorilor.',
    url: '/prosumator',
  },
};

export default function ProsumatorPage() {
  return (
    <SectionHub
      eyebrow="PROSUMATORI ÎN ROMÂNIA"
      title="Ghidul prosumatorului"
      intro="Un punct de plecare pentru pașii și documentele întâlnite înainte și după conectarea unui sistem fotovoltaic."
      topics={[
        {
          title: 'Pașii pentru a deveni prosumator',
          description: 'O prezentare a procesului și a actorilor implicați.',
        },
        {
          title: 'Documente și autorizări',
          description: 'Ce documente pot fi cerute și unde se verifică cerințele actuale.',
        },
        {
          title: 'Compensarea energiei și factura',
          description: 'Cum să urmărești energia consumată, produsă și facturată.',
        },
        {
          title: 'Drepturi, furnizor și finanțare',
          description:
            'Informații despre contract, schimbarea furnizorului și programe de finanțare.',
        },
      ]}
      note="Paginile cu informații legislative vor indica sursele oficiale și data ultimei verificări. Hubul nu oferă încă explicații juridice sau pași actualizați."
    />
  );
}
