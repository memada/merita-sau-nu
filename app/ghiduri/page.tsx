import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import Icon from '../../components/Icon';
import styles from './guides.module.css';

export const metadata: Metadata = {
  title: 'Ghiduri fotovoltaice și baterii pentru casă',
  description:
    'Ghiduri despre panouri fotovoltaice, baterii, costuri, echipamente și eficiență energetică. Informații clare pentru decizii mai bune acasă.',
  alternates: { canonical: '/ghiduri' },
  openGraph: {
    title: 'Ghiduri fotovoltaice și baterii pentru casă | Merită sau Nu',
    description:
      'Explorează subiecte despre panouri, baterii, costuri și eficiență energetică pentru locuință.',
    url: '/ghiduri',
  },
};

type GuideCategory = {
  id: string;
  title: string;
  description: string;
  detail: string;
  image: string;
  imageAlt: string;
  action?: { href: string; label: string };
};

type FeaturedArticle = {
  title: string;
  summary: string;
  category: string;
  href: string;
  image: string;
  imageAlt: string;
};

const categories: GuideCategory[] = [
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
];

const featuredArticles: FeaturedArticle[] = [];

export default function GhiduriPage() {
  return (
    <main id="main" className={`container ${styles.page}`}>
      <nav className={styles.breadcrumbs} aria-label="Firimituri de navigare">
        <Link href="/">Acasă</Link>
        <Icon name="chevron" size={13} />
        <span aria-current="page">Ghiduri</span>
      </nav>

      <section className={styles.hero} aria-labelledby="guides-title">
        <div className={styles.heroCopy}>
          <span className={styles.eyebrow}>INFORMAȚII PENTRU DECIZII MAI BUNE</span>
          <h1 id="guides-title">Ghiduri pentru energie mai bună acasă</h1>
          <p className={styles.heroIntro}>
            Înțelege panourile fotovoltaice, bateriile și costurile înainte să alegi o soluție
            pentru locuința ta. Organizăm informațiile pe subiecte, cu explicații clare și ipoteze
            vizibile.
          </p>
          <div className={styles.heroActions}>
            <Link href="#categorii" className="button">
              Explorează categoriile <Icon name="arrow" size={17} />
            </Link>
            <Link href="/calculator-baterie" className={styles.secondaryAction}>
              Deschide calculatorul bateriei <Icon name="arrow" size={16} />
            </Link>
          </div>
        </div>

        <div className={styles.heroVisual} aria-hidden="true">
          <div className={styles.visualSun}>
            <Icon name="sun" size={32} />
          </div>
          <p className={styles.visualKicker}>DE LA ÎNTREBARE LA DECIZIE</p>
          <div className={styles.visualSteps}>
            <div>
              <span>01</span>
              <strong>Înțelege sistemul</strong>
            </div>
            <div>
              <span>02</span>
              <strong>Compară opțiunile</strong>
            </div>
            <div>
              <span>03</span>
              <strong>Verifică oferta</strong>
            </div>
          </div>
          <span className={styles.visualDecoration} />
        </div>
      </section>

      <section id="categorii" className={styles.section} aria-labelledby="categories-title">
        <div className={styles.sectionHeading}>
          <div>
            <span className={styles.eyebrow}>ALEGE SUBIECTUL</span>
            <h2 id="categories-title">Categorii de ghiduri</h2>
          </div>
          <p>Pornește de la întrebarea pe care o ai acum.</p>
        </div>

        <div className={styles.categoryGrid}>
          {categories.map((category, index) => (
            <Link
              className={styles.categoryCard}
              href={`/ghiduri#${category.id}`}
              key={category.id}
              aria-label={`Explorează categoria ${category.title}`}
            >
              <div className={styles.categoryImageWrap}>
                <Image
                  src={category.image}
                  alt={category.imageAlt}
                  width={720}
                  height={450}
                  sizes="(max-width: 640px) 100vw, (max-width: 960px) 50vw, 33vw"
                  className={styles.categoryImage}
                />
              </div>
              <div className={styles.categoryBody}>
                <span className={styles.categoryNumber}>0{index + 1}</span>
                <h3>{category.title}</h3>
                <p>{category.description}</p>
                <span className={styles.categoryAction}>
                  Vezi categoria <Icon name="arrow" size={16} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className={styles.categoryDetails} aria-labelledby="category-details-title">
        <div className={styles.detailHeading}>
          <span className={styles.eyebrow}>CE VEI GĂSI</span>
          <h2 id="category-details-title">Subiecte explicate pe înțelesul tău</h2>
        </div>
        <div className={styles.detailList}>
          {categories.map((category, index) => (
            <article
              id={category.id}
              className={styles.detailRow}
              key={category.id}
              aria-labelledby={`${category.id}-title`}
            >
              <span className={styles.detailNumber}>0{index + 1}</span>
              <div className={styles.detailCopy}>
                <h3 id={`${category.id}-title`}>{category.title}</h3>
                <p>{category.detail}</p>
                {category.action && (
                  <Link className={styles.detailAction} href={category.action.href}>
                    {category.action.label} <Icon name="arrow" size={15} />
                  </Link>
                )}
              </div>
              <span className={styles.detailStatus}>Articole în pregătire</span>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.articlesSection} aria-labelledby="articles-title">
        <div className={styles.sectionHeading}>
          <div>
            <span className={styles.eyebrow}>LECTURĂ RECOMANDATĂ</span>
            <h2 id="articles-title">Articole recomandate</h2>
          </div>
        </div>

        {featuredArticles.length > 0 ? (
          <div className={styles.articleGrid}>
            {featuredArticles.map((article) => (
              <Link className={styles.articleCard} href={article.href} key={article.href}>
                <Image
                  src={article.image}
                  alt={article.imageAlt}
                  width={720}
                  height={450}
                  sizes="(max-width: 640px) 100vw, (max-width: 960px) 50vw, 33vw"
                  className={styles.articleImage}
                />
                <div className={styles.articleBody}>
                  <span>{article.category}</span>
                  <h3>{article.title}</h3>
                  <p>{article.summary}</p>
                  <strong>
                    Citește articolul <Icon name="arrow" size={15} />
                  </strong>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className={styles.emptyArticles}>
            <span className={styles.emptyMark} aria-hidden="true">
              <Icon name="chart" size={21} />
            </span>
            <div>
              <h3>Pregătim primele ghiduri</h3>
              <p>
                Nu există încă articole publicate. Vom adăuga recomandări după verificarea surselor
                și a ipotezelor folosite.
              </p>
            </div>
          </div>
        )}
      </section>

      <section className={styles.calculatorsSection} aria-labelledby="calculators-title">
        <div className={styles.sectionHeading}>
          <div>
            <span className={styles.eyebrow}>TRECERE LA PRACTICĂ</span>
            <h2 id="calculators-title">Instrumente utile</h2>
          </div>
          <p>Folosește instrumentele deja disponibile pentru a explora scenarii.</p>
        </div>
        <div className={styles.toolGrid}>
          <article className={styles.toolCard}>
            <span className={styles.toolIcon} aria-hidden="true">
              <Icon name="battery" size={24} />
            </span>
            <div>
              <span className={styles.toolStatus}>Disponibil</span>
              <h3>Calculator baterie</h3>
              <p>Estimează o zonă de capacitate în funcție de consumul de seară și sistemul tău.</p>
              <Link href="/calculator-baterie" className={styles.detailAction}>
                Deschide calculatorul <Icon name="arrow" size={15} />
              </Link>
            </div>
          </article>
          <article className={styles.toolCard}>
            <span className={styles.toolIcon} aria-hidden="true">
              <Icon name="chart" size={24} />
            </span>
            <div>
              <span className={styles.toolStatus}>Catalog</span>
              <h3>Toate calculatoarele</h3>
              <p>Vezi instrumentul disponibil și află ce alte calcule sunt în pregătire.</p>
              <Link href="/calculatoare" className={styles.detailAction}>
                Vezi calculatoarele <Icon name="arrow" size={15} />
              </Link>
            </div>
          </article>
        </div>
      </section>

      <section className={styles.offerCta} aria-labelledby="offer-title">
        <div>
          <span className={styles.eyebrow}>AI PRIMIT O OFERTĂ?</span>
          <h2 id="offer-title">Înțelege ce ar trebui să includă.</h2>
          <p>
            Vezi criteriile după care poți compara componentele, garanțiile și costurile unei oferte
            fotovoltaice.
          </p>
        </div>
        <Link href="/verifica-oferta" className="button">
          Verifică oferta <Icon name="arrow" size={17} />
        </Link>
      </section>
    </main>
  );
}
