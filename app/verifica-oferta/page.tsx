import type { Metadata } from 'next';
import SectionHub from '../../components/SectionHub';

export const metadata: Metadata = {
  title: 'Verifică o ofertă fotovoltaică',
  description:
    'Vezi ce informații merită comparate într-o ofertă pentru un sistem fotovoltaic și baterie.',
  alternates: { canonical: '/verifica-oferta' },
  openGraph: {
    title: 'Verifică o ofertă fotovoltaică | Merită sau Nu',
    description:
      'Vezi ce informații merită comparate într-o ofertă pentru un sistem fotovoltaic și baterie.',
    url: '/verifica-oferta',
  },
};

export default function VerificaOfertaPage() {
  return (
    <SectionHub
      eyebrow="ÎNAINTE SĂ IEI O DECIZIE"
      title="Verifică oferta"
      intro="O ofertă bună trebuie să explice ce se instalează, cum funcționează componentele împreună și ce costuri și garanții sunt incluse."
      topics={[
        {
          title: 'Panouri și invertor',
          description: 'Model, putere, configurație și compatibilitatea declarată a componentelor.',
        },
        {
          title: 'Baterie și backup',
          description: 'Capacitate nominală și utilizabilă, putere și funcțiile de backup incluse.',
        },
        {
          title: 'Protecții, structură și montaj',
          description: 'Componentele electrice și lucrările incluse în prețul total.',
        },
        {
          title: 'Garanții și costuri',
          description:
            'Durata și condițiile garanțiilor, serviciile incluse și eventualele costuri separate.',
        },
      ]}
      note="Verificatorul automat și încărcarea documentelor nu sunt disponibile încă. Această pagină descrie criteriile pregătite pentru viitoarea analiză; nu trimite și nu analiza automat o ofertă."
      action={{ href: '/calculator-baterie', label: 'Deschide calculatorul bateriei' }}
    />
  );
}
