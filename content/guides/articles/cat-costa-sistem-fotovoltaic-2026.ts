import type { GuideArticle } from '../types';

const article: GuideArticle = {
  slug: 'cat-costa-sistem-fotovoltaic-romania-2026',
  title: 'Cât costă un sistem fotovoltaic în România în 2026?',
  subtitle:
    'Exemple de preț publice, cu includerile și limitele lor, verificate la 3 decembrie 2026.',
  introduction:
    'Prețul depinde de putere, echipamente, acoperiș, montaj și documentație. Mai jos găsești exemple publicate de instalatori, nu un tarif garantat sau o medie națională; compară întotdeauna ofertele cu aceeași configurație.',
  seoDescription:
    'Prețuri orientative pentru sisteme fotovoltaice de 3, 5 și 10 kW în România, componente, baterii, montaj și factori care influențează amortizarea.',
  categoryId: 'panouri-fotovoltaice',
  coverImage: {
    src: '/guides/solar-panels.svg',
    alt: 'Ilustrație cu panouri fotovoltaice montate pe acoperiș',
    width: 720,
    height: 450,
    caption:
      'Ilustrație; configurațiile și prețurile din articol sunt exemple publice atribuite surselor.',
  },
  publishedAt: '2026-12-03',
  updatedAt: '2026-12-03',
  featured: true,
  keyPoints: [
    'Un preț public trebuie citit împreună cu lista componentelor, TVA-ul, montajul și lucrările excluse.',
    'Exemplele găsite pentru 3, 5 și 10 kW provin din configurații diferite și nu formează o medie a pieței.',
    'O baterie și funcția de backup pot schimba mult atât prețul, cât și modul în care funcționează sistemul.',
    'Amortizarea se calculează cu factura, producția estimată pentru adresă și regulile contractuale actuale, nu doar cu puterea panourilor.',
  ],
  content: [
    { type: 'heading', level: 2, text: 'Cât costă un sistem fotovoltaic în România?' },
    {
      type: 'paragraph',
      text: 'La data verificării, ofertele publice consultate indicau 15.500–16.700 lei pentru un exemplu de sistem on-grid de 3 kW, 22.568–28.241 lei pentru două variante de 5 kW și 39.422–48.678 lei pentru două variante de 10 kW fără baterie. Aceste valori sunt prețuri listate de instalatori, cu echipamente și servicii diferite; nu sunt un interval statistic pentru toată România. [1] [2]',
    },
    {
      type: 'callout',
      tone: 'warning',
      title: 'Verifică oferta, nu doar cifra mare',
      text: 'Un preț poate exclude bateria, dosarul de prosumator, lucrările la instalația electrică ori anumite costuri de racordare. Exemplele de mai jos precizează ce spun paginile consultate și ce rămâne de confirmat în scris.',
    },
    {
      type: 'heading',
      level: 2,
      text: 'Prețuri orientative pentru sisteme de 3 kW, 5 kW și 10 kW',
    },
    {
      type: 'paragraph',
      text: 'Am verificat paginile sursă la 3 decembrie 2026. Pentru articol, „cu montaj” înseamnă că pagina declară manopera/instalarea și punerea în funcțiune incluse; nu presupune automat că sunt incluse orice modificări ale branșamentului sau ale acoperișului. TVA-ul trebuie să apară explicit în oferta finală. [4]',
    },
    {
      type: 'table',
      caption: 'Exemple de prețuri publice verificate la 3 decembrie 2026',
      headers: [
        'Putere și configurație',
        'Preț public',
        'Componente și lucrări declarate',
        'TVA, montaj, dată și limite',
      ],
      rows: [
        [
          '3 kW, on-grid, fără baterie',
          '15.500–16.700 lei',
          '6–7 panouri de 450–500 W, invertor on-grid monofazat de 3 kW, structură, cabluri, protecții DC/AC, manoperă, punere în funcțiune și monitorizare.',
          'Pagina declară TVA și montaj incluse. Exclude bateria, avizele distribuitorului și taxele de racordare/prosumator. Articol publicat la 17 aprilie 2026, recitit la 3 decembrie 2026. Sursa [1].',
        ],
        [
          '5 kW, fără baterie',
          '22.568–28.241 lei',
          '11 panouri și variante de echipamente Sigenergy sau Huawei; pagina declară structură, cabluri, tablouri/protecții, împământare, manoperă, punere în funcțiune și dosar de prosumator până la certificatul de racordare.',
          'TVA 21% și montaj incluse în lista consultată. Configurația listată este monofazată, pe acoperiș din tablă, orientat spre sud, pentru zona Craiova. Fără baterie; prețul final se confirmă după vizita tehnică. Sursa [2], verificată la 3 decembrie 2026.',
        ],
        [
          '10 kW, fără baterie',
          '39.422–48.678 lei',
          '22 panouri și variante de echipamente Sigenergy sau Huawei; aceeași pagină declară panouri, invertor, structură, cabluri, tablou de protecție, împământare, montaj, punere în funcțiune și dosar de prosumator.',
          'TVA 21% și montaj incluse. Configurație trifazată, standardul de preț fiind acoperișul din tablă; pagina indică aproximativ +1.300 lei pentru țiglă și +2.600 lei pentru terasă. Fără baterie; prețul final se confirmă la locație. Sursa [2], verificată la 3 decembrie 2026.',
        ],
      ],
    },
    {
      type: 'paragraph',
      text: 'ANAF indică o cotă standard de TVA de 21% începând cu 1 august 2025 pentru operațiunile care nu intră la o cotă redusă sau scutire. Cere ca oferta să arate baza, cota și totalul cu TVA; serviciile și componentele dintr-un proiect pot avea încadrări diferite. [4]',
    },
    {
      type: 'heading',
      level: 3,
      text: 'Cum interpretezi intervalele',
    },
    {
      type: 'paragraph',
      text: 'Intervalul pentru 5 kW și cel pentru 10 kW reprezintă două variante de echipamente ale aceluiași instalator, nu minimul și maximul pieței. Exemplul de 3 kW provine dintr-un alt instalator și exclude documentația/taxele de racordare. Prin urmare, cifrele nu se compară direct fără normalizarea componentelor și a lucrărilor. Toate sunt orientative și se pot schimba după verificarea acoperișului și a instalației.',
    },
    { type: 'heading', level: 2, text: 'Ce componente influențează prețul?' },
    {
      type: 'list',
      items: [
        'Panourile: numărul, puterea nominală, tehnologia, garanțiile și brandul. Puterea totală a modulelor se exprimă de regulă în kWp.',
        'Invertorul: puterea AC, numărul de faze, numărul de trackere MPPT, funcțiile de monitorizare și compatibilitatea cu baterii.',
        'Bateria: capacitatea nominală și utilizabilă, puterea de încărcare/descărcare, chimia, compatibilitatea și funcția de rezervă.',
        'Structura și protecțiile: soluția diferă pentru tablă, țiglă sau terasă; pot fi necesare tablouri, protecții, cabluri și împământare suplimentare.',
        'Montajul și documentația: accesul pe acoperiș, cablarea, punerea în funcțiune și dosarul pentru operator/furnizor pot fi ofertate separat.',
        'Lucrările neprevăzute: reparații la acoperiș, înlocuirea tabloului electric, trasee lungi, schelă/platformă sau modificări ale branșamentului.',
      ],
    },
    {
      type: 'paragraph',
      text: 'Producția estimată depinde și de adresă, orientare, înclinație, umbrire, temperatură și pierderile sistemului. Instrumentul PVGIS al Comisiei Europene permite estimarea producției pentru o locație și parametri aleși; o estimare generică în kWh/an nu înlocuiește evaluarea acoperișului. [7]',
    },
    { type: 'heading', level: 2, text: 'On-grid vs. hibrid vs. off-grid' },
    {
      type: 'table',
      caption: 'Diferențe de configurație care pot schimba prețul și funcționarea',
      headers: ['Tip', 'Ce înseamnă', 'Ce trebuie verificat în ofertă'],
      rows: [
        [
          'On-grid',
          'Sistem conectat la rețea, de regulă fără baterie. Este configurația de bază din exemplul de 3 kW [1].',
          'Un invertor obișnuit conectat la rețea se oprește la întreruperea alimentării pentru a nu energiza rețeaua. Nu presupune că ai curent de rezervă.',
        ],
        [
          'Hibrid',
          'Invertorul poate gestiona panourile, rețeaua și o baterie compatibilă.',
          '„Hibrid” nu garantează automat backup. Cere modelul exact, echipamentul de comutare/backup, circuitele alimentate și puterea disponibilă la pană. Producătorii indică echipamente compatibile separate pentru ieșirea de rezervă. [8]',
        ],
        [
          'Off-grid',
          'Sistem proiectat să funcționeze fără rețeaua publică, cu stocare și gestionarea consumului.',
          'Capacitatea bateriei și autonomia trebuie dimensionate după consum, sezon și perioade cu producție mică. Nu există un preț orientativ comparabil pentru această configurație în ofertele analizate.',
        ],
      ],
    },
    {
      type: 'callout',
      tone: 'info',
      title: 'Backup-ul este o specificație separată',
      text: 'Cere să fie trecute în ofertă modelul echipamentului de backup, consumatorii alimentați și puterea continuă disponibilă. Prezența unei baterii sau a unui invertor hibrid nu înseamnă, singură, alimentarea întregii case la întreruperea rețelei.',
    },
    { type: 'heading', level: 2, text: 'Cât costă o baterie suplimentară?' },
    {
      type: 'paragraph',
      text: 'Nu am găsit suficiente oferte publice comparabile pentru a publica un interval credibil al prețului unei baterii montate separat. Ca reper de pachet, ElitEnergy listează un sistem de 10 kW cu baterie LiFePO4 de 10 kWh la 45.980 lei cu TVA 21% și un pachet de 16 kWh la 52.635 lei cu TVA 21%; diferența dintre cele două pachete este 6.655 lei pentru încă 6 kWh. Ambele includ panourile, invertorul, bateria, structura, montajul și dosarul de prosumator, iar prețul final depinde de vizita tehnică. Pagina a fost verificată la 3 decembrie 2026. Diferența nu este un preț universal al bateriei și nici o ofertă pentru un modul separat. [3]',
    },
    {
      type: 'list',
      items: [
        'Verifică dacă prețul se referă la capacitatea nominală sau la energia utilizabilă.',
        'Confirmă compatibilitatea bateriei cu invertorul și dacă sunt incluse BMS, cabluri, protecții și montajul.',
        'Întreabă separat dacă bateria permite backup, ce echipament suplimentar cere și ce circuite poate alimenta.',
        'Compară garanția, ciclurile/energia garantată și condițiile de instalare, nu doar lei per kWh.',
      ],
    },
    { type: 'heading', level: 2, text: 'Ce influențează costul montajului?' },
    {
      type: 'list',
      items: [
        'Tipul, starea și accesul la acoperiș; țigla și terasa pot cere structură sau etanșare diferite față de tabla simplă.',
        'Distanța și traseul dintre panouri, invertor, baterie și tabloul electric; traseele lungi cresc materialele și timpul de lucru.',
        'Lucrările necesare la tabloul electric, împământare, protecții, branșament sau instalația interioară.',
        'Transportul, accesul pentru schelă sau platformă și distanța echipei până la locație.',
        'Punerea în funcțiune, testele, documentația de prosumator și serviciile care sunt incluse sau tarifate distinct.',
      ],
    },
    {
      type: 'paragraph',
      text: 'Cere o vizită tehnică înainte de semnare sau o listă explicită a condițiilor care pot schimba prețul. În exemplele publice, standardul acoperișului este precizat, iar oferta finală se confirmă după evaluarea locației. [1] [2] Pentru pașii oficiali ai racordării și certificării, consultă informațiile ANRE. [5]',
    },
    { type: 'heading', level: 2, text: 'Ce trebuie să verifici într-o ofertă?' },
    {
      type: 'list',
      ordered: true,
      items: [
        'Puterea panourilor în kWp și puterea invertorului în kW, modelul fiecărei componente și configurația monofazată/trifazată.',
        'Numărul și modelul panourilor, invertorul, bateria dacă există, structura, protecțiile, cablurile și accesoriile.',
        'Prețul fără TVA, cota TVA și totalul de plată; marchează clar ce este inclus în montaj și ce se facturează separat.',
        'Dacă sunt incluse transportul, punerea în funcțiune, monitorizarea, dosarul de prosumator și eventualele teste.',
        'Ce nu este inclus: reparații la acoperiș, schimbarea tabloului, lucrări de racordare, echipament de backup ori costuri ale operatorului.',
        'Garanțiile pentru produse și manoperă, condițiile de intervenție, termenul de instalare și graficul de plată.',
        'Estimarea producției pentru adresa ta, ipotezele de orientare/umbrire și cum a fost evaluată energia autoconsumată față de energia injectată.',
      ],
    },
    {
      type: 'paragraph',
      text: 'ANRE descrie pașii de racordare, depunere a documentației și contractare a energiei livrate în rețea. În noiembrie 2026, autoritatea a anunțat o metodologie nouă cu reguli de compensare lunară și de utilizare a excedentului; verifică aplicarea curentă și contractul furnizorului înainte să folosești venitul din surplus într-un calcul. [5] [6]',
    },
    { type: 'heading', level: 2, text: 'În cât timp îți recuperezi investiția?' },
    {
      type: 'paragraph',
      text: 'O estimare simplă împarte costul net al investiției la beneficiul net anual. Beneficiul include valoarea energiei pe care nu o mai cumperi din rețea și valoarea energiei injectate conform contractului, din care scazi costurile de funcționare. Producția trebuie estimată pentru locația și acoperișul tău, iar prețul energiei și compensarea surplusului trebuie luate din contract și factură. [6] [7]',
    },
    {
      type: 'table',
      caption: 'Exemplu aritmetic, nu prognoză de economii',
      headers: ['Preț inițial folosit', 'Beneficiu net anual ipotetic', 'Amortizare simplă'],
      rows: [
        ['22.568 lei (exemplul de 5 kW fără baterie [2])', '1.500 lei/an', 'aproximativ 15,0 ani'],
        ['22.568 lei (exemplul de 5 kW fără baterie [2])', '2.500 lei/an', 'aproximativ 9,0 ani'],
        ['22.568 lei (exemplul de 5 kW fără baterie [2])', '3.500 lei/an', 'aproximativ 6,4 ani'],
      ],
    },
    {
      type: 'callout',
      tone: 'warning',
      title: 'Valorile anuale sunt scenarii ipotetice',
      text: 'Tabelul arată doar efectul matematic al unui beneficiu anual diferit. Nu afirmă că un sistem de 5 kW va economisi aceste sume. Calculul simplu nu include dobândă, degradarea echipamentelor, reparații, înlocuirea invertorului sau schimbări viitoare ale tarifelor și regulilor.',
    },
    { type: 'heading', level: 2, text: 'Când merită și când nu merită investiția?' },
    {
      type: 'heading',
      level: 3,
      text: 'Poate avea sens când',
    },
    {
      type: 'list',
      items: [
        'acoperișul este potrivit, cu umbrire redusă și structură în stare bună;',
        'consumul și programul casei permit folosirea unei părți semnificative din energie în timpul producției;',
        'dimensionezi sistemul după facturi și planuri realiste de consum, nu doar după puterea maximă care încape pe acoperiș;',
        'ai o ofertă completă, cu preț total, garanții și lucrări clar descrise.',
      ],
    },
    {
      type: 'heading',
      level: 3,
      text: 'Poate să nu fie potrivită acum când',
    },
    {
      type: 'list',
      items: [
        'acoperișul necesită reparații costisitoare sau este umbrit o mare parte din zi;',
        'sistemul este mult mai mare decât consumul și nu ai un plan pentru energia livrată în rețea;',
        'oferta nu explică prețul total, echipamentele sau excluderile;',
        'decizia depinde de o amortizare rapidă, dar calculul se bazează pe economii sau finanțări neconfirmate.',
      ],
    },
    {
      type: 'paragraph',
      text: 'Înainte de investiție, folosește facturile și o estimare de producție pentru adresă; apoi compară oferte pe aceeași listă de componente și servicii. Pentru verificarea capacității de stocare în funcție de consumul de noapte, poți consulta calculatorul bateriei.',
    },
  ],
  sources: [
    {
      title: 'Sistem fotovoltaic 3 kW: preț complet cu montaj în 2026',
      url: 'https://www.greenlead.ro/blog/sistem-fotovoltaic-3kw-pret-complet-montaj-2026',
      publisher: 'GreenLead; articol datat 17 aprilie 2026',
    },
    {
      title: 'Prețuri sisteme fotovoltaice 2026, cu montaj inclus',
      url: 'https://solarsud.ro/preturi-sisteme-fotovoltaice/',
      publisher: 'SolarSud; listă publică de prețuri',
    },
    {
      title: 'Sistem fotovoltaic 10 kW cu baterie, la cheie',
      url: 'https://elitenergy.ro/sisteme-fotovoltaice/10-kwp',
      publisher: 'ElitEnergy; listă de configurații și prețuri 2026',
    },
    {
      title: 'Principalele modificări ale cotelor de TVA reglementate prin Legea nr. 141/2025',
      url: 'https://static.anaf.ro/static/10/Anaf/AsistentaContribuabili_r/Cotele_de_TVA_09.2025.pdf',
      publisher: 'Agenția Națională de Administrare Fiscală',
    },
    {
      title: 'Cum devin prosumator',
      url: 'https://anre.ro/consumatori/energie-electrica/cum-devin-prosumator/',
      publisher: 'Autoritatea Națională de Reglementare în Domeniul Energiei',
    },
    {
      title:
        'ANRE aprobă noi reguli pentru prosumatori: compensare lunară și utilizarea excedentului',
      url: 'https://anre.ro/comunicat-de-presa-anre-aproba-noi-reguli-pentru-prosumatori-compensare-lunara-utilizarea-excedentului-pentru-mai-multe-locuri-de-consum-si-plata-sumelor-restante/',
      publisher: 'ANRE; comunicat din 10 noiembrie 2026',
    },
    {
      title: 'PVGIS: metode și surse de date pentru estimarea producției fotovoltaice',
      url: 'https://joint-research-centre.ec.europa.eu/photovoltaic-geographical-information-system-pvgis/general-information/data-sources-calculation-methods_en',
      publisher: 'Centrul Comun de Cercetare al Comisiei Europene',
    },
    {
      title: 'Specificații SUN2000-5-12K-MAP0',
      url: 'https://solar.huawei.com/en/products/SUN2000-5-12K-MAP0/specs/',
      publisher: 'Huawei Smart PV; ieșire de backup cu echipament compatibil',
    },
    {
      title: 'Instrucțiuni de utilizare și sesiuni de finanțare',
      url: 'https://inscrierionline.afm.ro/Instructiuni',
      publisher: 'Administrația Fondului pentru Mediu',
    },
  ],
  faqs: [
    {
      question: 'Cât costă un sistem fotovoltaic de 5 kW?',
      answer:
        'În lista SolarSud verificată la 3 decembrie 2026, două variante fără baterie costau 22.568 lei și 28.241 lei, cu TVA și montaj declarate incluse. Prețul este pentru o configurație și un acoperiș precizate de instalator, nu o medie națională.',
    },
    {
      question: 'Prețurile din articol includ TVA și montaj?',
      answer:
        'Sursele indică TVA și instalarea incluse pentru exemplele din tabel, dar excluderile diferă. Verifică în oferta ta cota TVA, manopera, punerea în funcțiune, dosarul de prosumator și lucrările suplimentare.',
    },
    {
      question: 'Este inclusă bateria în prețul unui sistem de 5 sau 10 kW?',
      answer:
        'Nu în exemplele de bază de 5 kW și 10 kW din tabel. Bateria apare separat într-un pachet ElitEnergy de 10 kW, la 45.980 lei pentru configurația cu 10 kWh; verifică dacă prețul include backup și echipamentele necesare.',
    },
    {
      question: 'Un sistem fotovoltaic produce curent când pică rețeaua?',
      answer:
        'Un sistem on-grid obișnuit se oprește la întreruperea rețelei. Pentru alimentare de rezervă este nevoie de echipamente și circuite configurate pentru backup, specificate separat în ofertă.',
    },
    {
      question: 'În cât timp se amortizează sistemul?',
      answer:
        'Nu există o durată universală. Împarte investiția netă la beneficiul net anual calculat din producția estimată, autoconsum, contractul de prosumator și factura ta. Scenariile din articol sunt doar calcule aritmetice, nu promisiuni de economii.',
    },
    {
      question: 'Prețurile includ finanțări sau programe publice?',
      answer:
        'Nu. Exemplele sunt prețurile publice ale pachetelor și nu scad nicio finanțare. Verifică pe platforma AFM [9] dacă există o sesiune aplicabilă și confirmă eligibilitatea înainte să incluzi o contribuție în buget.',
    },
  ],
  relatedSlugs: [],
  calculators: [
    {
      href: '/calculator-baterie',
      title: 'Calculatorul bateriei',
      description: 'Estimează orientativ capacitatea bateriei pornind de la consumul de noapte.',
    },
  ],
};

export default article;
