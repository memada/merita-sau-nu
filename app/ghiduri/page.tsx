import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import Icon from '../../components/Icon';
import { GUIDE_CATEGORIES } from '../../content/guides/categories';
import { guideArticles } from '../../content/guides';
import { getGuideCategory } from '../../lib/guides';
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

const categories = GUIDE_CATEGORIES;
const featuredArticles = [...guideArticles].sort(
  (first, second) =>
    Number(Boolean(second.featured)) - Number(Boolean(first.featured)) ||
    second.publishedAt.localeCompare(first.publishedAt),
);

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
              href={
                category.id === 'panouri-fotovoltaice'
                  ? '/ghiduri/panouri-fotovoltaice'
                  : `/ghiduri#${category.id}`
              }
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
          {categories.map((category, index) => {
            const articleCount = guideArticles.filter(
              (article) => article.categoryId === category.id,
            ).length;

            return (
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
                  {'action' in category && category.action && (
                    <Link className={styles.detailAction} href={category.action.href}>
                      {category.action.label} <Icon name="arrow" size={15} />
                    </Link>
                  )}
                </div>
                <span className={styles.detailStatus}>
                  {articleCount === 0
                    ? 'Articole în pregătire'
                    : `${articleCount} ${articleCount === 1 ? 'articol publicat' : 'articole publicate'}`}
                </span>
              </article>
            );
          })}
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
              <Link
                className={styles.articleCard}
                href={`/ghiduri/${article.slug}`}
                key={article.slug}
              >
                <Image
                  src={article.coverImage.src}
                  alt={article.coverImage.alt}
                  width={article.coverImage.width}
                  height={article.coverImage.height}
                  sizes="(max-width: 640px) 100vw, (max-width: 960px) 50vw, 33vw"
                  className={styles.articleImage}
                />
                <div className={styles.articleBody}>
                  <span>{getGuideCategory(article.categoryId)?.title}</span>
                  <h3>{article.title}</h3>
                  <p>{article.introduction}</p>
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
