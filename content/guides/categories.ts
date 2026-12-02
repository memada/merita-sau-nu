export const GUIDE_CATEGORIES = [
  {
    id: 'panouri-fotovoltaice',
    title: 'Panouri fotovoltaice',
    description: 'Puterea sistemului, acoperișul și producția de energie.',
    detail:
      'Aici vei găsi explicații despre alegerea puterii potrivite, orientarea și umbrirea acoperișului, producția estimată și pașii de planificare a unui sistem.',
    image: '/guides/solar-panels.svg',
    imageAlt: 'Ilustrație cu panouri fotovoltaice montate pe acoperiș și soarele pe cer',
    action: { href: '/calculatoare', label: 'Vezi instrumentele disponibile' },
  },
  {
    id: 'baterii',
    title: 'Baterii',
    description: 'Capacitate, utilizare, backup și durata de viață.',
    detail:
      'Ghidurile despre baterii vor explica diferența dintre capacitatea nominală și cea utilizabilă, puterea de încărcare, funcția de backup și condițiile în care o baterie poate avea sens.',
    image: '/guides/home-battery.svg',
    imageAlt: 'Ilustrație cu o baterie pentru locuință și un simbol de energie',
    action: { href: '/calculator-baterie', label: 'Deschide calculatorul bateriei' },
  },
  {
    id: 'costuri-si-economii',
    title: 'Costuri și economii',
    description: 'Investiția, autoconsumul și ipotezele de amortizare.',
    detail:
      'Vom separa costurile inițiale de cheltuielile recurente și vom explica modul în care autoconsumul, energia injectată și ipotezele de calcul influențează o estimare de economie.',
    image: '/guides/costs-savings.svg',
    imageAlt: 'Ilustrație cu un grafic de economii și monede',
    action: { href: '/calculatoare', label: 'Vezi instrumentele disponibile' },
  },
  {
    id: 'echipamente-si-oferte',
    title: 'Echipamente și oferte',
    description: 'Panouri, invertoare, garanții și lucrări incluse.',
    detail:
      'Această categorie va ajuta la citirea specificațiilor, verificarea compatibilității dintre componente și înțelegerea garanțiilor și a lucrărilor care trebuie să apară într-o ofertă.',
    image: '/guides/equipment-offer.svg',
    imageAlt: 'Ilustrație cu echipamente fotovoltaice și o ofertă cu elemente bifate',
    action: { href: '/verifica-oferta', label: 'Vezi criteriile de verificare' },
  },
  {
    id: 'mentenanta-si-optimizare',
    title: 'Mentenanță și optimizare',
    description: 'Monitorizare, verificări și funcționarea sistemului.',
    detail:
      'Vom organiza recomandări despre monitorizarea producției, verificările periodice, depistarea problemelor uzuale și evaluarea unei extinderi a sistemului.',
    image: '/guides/maintenance.svg',
    imageAlt: 'Ilustrație cu o unealtă de mentenanță lângă un panou fotovoltaic',
  },
] as const;
