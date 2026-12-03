import Image from 'next/image';
import Link from 'next/link';
import Icon from '../Icon';
import type { GuideArticle, GuideCategory } from '../../content/guides/types';
import { formatGuideDate } from '../../lib/guides';
import styles from './guideCategory.module.css';

type GuideTopic = { title: string; description: string };
type GuideCalculator = GuideArticle['calculators'][number];

export default function GuideCategoryPage({
  category,
  articles,
  topics,
  calculators,
}: {
  category: GuideCategory;
  articles: GuideArticle[];
  topics: GuideTopic[];
  calculators: GuideCalculator[];
}) {
  return (
    <main id="main" className={`container ${styles.page}`}>
      <nav className={styles.breadcrumbs} aria-label="Firimituri de navigare">
        <Link href="/">Acasă</Link>
        <Icon name="chevron" size={13} />
        <Link href="/ghiduri">Ghiduri</Link>
        <Icon name="chevron" size={13} />
        <span aria-current="page">{category.title}</span>
      </nav>

      <section className={styles.hero} aria-labelledby="category-title">
        <div className={styles.heroCopy}>
          <span className={styles.eyebrow}>GHIDURI PRACTICE</span>
          <h1 id="category-title">{category.title}</h1>
          <p className={styles.heroIntro}>{category.detail}</p>
        </div>
        <div className={styles.heroImage}>
          <Image
            src={category.image}
            alt={category.imageAlt}
            fill
            priority
            sizes="(max-width: 760px) 100vw, 45vw"
            className={styles.heroImageContent}
          />
        </div>
      </section>

      <section className={styles.section} aria-labelledby="topics-title">
        <div className={styles.sectionHeading}>
          <span className={styles.eyebrow}>CE POȚI EXPLORA</span>
          <h2 id="topics-title">Subiecte principale</h2>
          <p>Organizăm informațiile despre panouri fotovoltaice pe teme ușor de parcurs.</p>
        </div>
        <div className={styles.topicGrid} data-topic-grid>
          {topics.map((topic, index) => (
            <article className={styles.topicCard} key={topic.title}>
              <span className={styles.topicNumber}>{String(index + 1).padStart(2, '0')}</span>
              <h3>{topic.title}</h3>
              <p>{topic.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.section} aria-labelledby="articles-title">
        <div className={styles.sectionHeading}>
          <span className={styles.eyebrow}>DIN REGISTRUL EDITORIAL</span>
          <h2 id="articles-title">Articole publicate</h2>
          <p>Aici apar materialele verificate și înregistrate pentru această categorie.</p>
        </div>

        {articles.length > 0 ? (
          <div className={styles.articleGrid}>
            {articles.map((article) => (
              <article className={styles.articleCard} data-article-card key={article.slug}>
                <Link href={`/ghiduri/${article.slug}`} className={styles.articleLink}>
                  <div className={styles.articleImageWrap}>
                    <Image
                      src={article.coverImage.src}
                      alt={article.coverImage.alt}
                      width={article.coverImage.width}
                      height={article.coverImage.height}
                      sizes="(max-width: 680px) 100vw, (max-width: 1020px) 50vw, 33vw"
                      className={styles.articleImage}
                    />
                  </div>
                  <div className={styles.articleBody}>
                    <time dateTime={article.updatedAt}>
                      Actualizat {formatGuideDate(article.updatedAt)}
                    </time>
                    <h3>{article.title}</h3>
                    <p>{article.introduction}</p>
                    <strong>
                      Citește articolul <Icon name="arrow" size={15} />
                    </strong>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        ) : (
          <div className={styles.emptyState}>
            <span className={styles.emptyIcon} aria-hidden="true">
              <Icon name="sun" size={21} />
            </span>
            <div>
              <h3>Pregătim primele articole</h3>
              <p>
                Momentan nu sunt articole publicate în această categorie. Vom adăuga aici materiale
                după ce conținutul și sursele sunt verificate.
              </p>
            </div>
          </div>
        )}
      </section>

      <section className={styles.section} aria-labelledby="calculators-title">
        <div className={styles.sectionHeading}>
          <span className={styles.eyebrow}>INSTRUMENTE DISPONIBILE</span>
          <h2 id="calculators-title">Calculator relevant</h2>
          <p>Folosește instrumentele disponibile pentru a explora o întrebare apropiată.</p>
        </div>
        <div className={styles.calculatorGrid}>
          {calculators.map((calculator) => (
            <article className={styles.calculatorCard} key={calculator.href}>
              <span className={styles.calculatorIcon} aria-hidden="true">
                <Icon name="chart" size={20} />
              </span>
              <div>
                <span className={styles.calculatorStatus}>Disponibil</span>
                <h3>{calculator.title}</h3>
                <p>{calculator.description}</p>
                <Link href={calculator.href} className={styles.textLink}>
                  Deschide calculatorul <Icon name="arrow" size={15} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.offerCta} aria-labelledby="offer-title">
        <div>
          <span className={styles.eyebrow}>URMĂTORUL PAS</span>
          <h2 id="offer-title">Ai o ofertă pentru un sistem fotovoltaic?</h2>
          <p>Parcurge criteriile de verificare înainte să iei o decizie.</p>
        </div>
        <Link href="/verifica-oferta" className="button">
          Verifică oferta <Icon name="arrow" size={17} />
        </Link>
      </section>
    </main>
  );
}
