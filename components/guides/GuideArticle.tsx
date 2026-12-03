import Image from 'next/image';
import Link from 'next/link';
import Icon from '../Icon';
import {
  createArticleStructuredData,
  createBreadcrumbStructuredData,
  estimateGuideReadingMinutes,
  formatGuideDate,
  getGuideCategory,
  prepareGuideBlocks,
  serializeJsonLd,
} from '../../lib/guides';
import { appUrl } from '../../lib/config';
import type { GuideArticle, GuideBlock, PreparedGuideBlock } from '../../content/guides/types';
import styles from './guideArticle.module.css';

export default function GuideArticlePage({
  article,
  relatedArticles,
}: {
  article: GuideArticle;
  relatedArticles: GuideArticle[];
}) {
  const category = getGuideCategory(article.categoryId);
  const blocks = prepareGuideBlocks(article.content);
  const toc = blocks.filter((block) => block.type === 'heading');

  return (
    <main id="main" className={`container ${styles.page}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(createArticleStructuredData(article, appUrl())),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(createBreadcrumbStructuredData(article, appUrl())),
        }}
      />

      <nav className={styles.breadcrumbs} aria-label="Firimituri de navigare">
        <Link href="/">Acasă</Link>
        <Icon name="chevron" size={13} />
        <Link href="/ghiduri">Ghiduri</Link>
        <Icon name="chevron" size={13} />
        <span aria-current="page">{article.title}</span>
      </nav>

      <article className={styles.article}>
        <header className={styles.articleHeader}>
          {category && (
            <Link className={styles.category} href={`/ghiduri#${category.id}`}>
              {category.title}
            </Link>
          )}
          <h1>{article.title}</h1>
          <p className={styles.subtitle}>{article.subtitle}</p>
          <p className={styles.introduction}>{article.introduction}</p>

          <div className={styles.metadata} aria-label="Detalii articol">
            <span>
              Publicat{' '}
              <time dateTime={article.publishedAt}>{formatGuideDate(article.publishedAt)}</time>
            </span>
            <span>
              Actualizat{' '}
              <time dateTime={article.updatedAt}>{formatGuideDate(article.updatedAt)}</time>
            </span>
            <span>{estimateGuideReadingMinutes(article)} min de citit</span>
          </div>

          <figure className={styles.coverFigure}>
            <Image
              src={article.coverImage.src}
              alt={article.coverImage.alt}
              width={article.coverImage.width}
              height={article.coverImage.height}
              priority
              sizes="(max-width: 760px) 100vw, 1120px"
              className={styles.coverImage}
            />
            {article.coverImage.caption && <figcaption>{article.coverImage.caption}</figcaption>}
          </figure>
        </header>

        <aside className={styles.keyPoints} aria-labelledby="key-points-title">
          <h2 id="key-points-title">Pe scurt</h2>
          <ul>
            {article.keyPoints.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </aside>

        <div className={styles.readingLayout}>
          {toc.length > 0 && (
            <aside className={styles.toc} aria-labelledby="toc-title">
              <details open>
                <summary id="toc-title">Cuprins</summary>
                <nav aria-label="Cuprins articol">
                  <ol>
                    {toc.map((block) =>
                      block.type === 'heading' ? (
                        <li
                          key={block.id}
                          className={block.level === 3 ? styles.tocSubheading : undefined}
                        >
                          <a href={`#${block.id}`}>{block.text}</a>
                        </li>
                      ) : null,
                    )}
                  </ol>
                </nav>
              </details>
            </aside>
          )}

          <div className={styles.articleColumn}>
            <div className={styles.articleBody}>
              {blocks.map((block, index) => renderGuideBlock(block, index))}
            </div>

            {article.calculators.length > 0 && (
              <section className={styles.calculators} aria-labelledby="article-tools-title">
                <h2 id="article-tools-title">Instrumente utile</h2>
                <div className={styles.calculatorGrid}>
                  {article.calculators.map((calculator) => (
                    <Link
                      className={styles.calculatorCard}
                      href={calculator.href}
                      key={`${calculator.href}-${calculator.title}`}
                    >
                      <span>{calculator.title}</span>
                      <p>{calculator.description}</p>
                      <strong>
                        Deschide instrumentul <Icon name="arrow" size={15} />
                      </strong>
                    </Link>
                  ))}
                </div>
              </section>
            )}

            <section className={styles.offerCta} aria-labelledby="offer-check-title">
              <div>
                <span className={styles.offerEyebrow}>ÎNAINTE SĂ ALEGI</span>
                <h2 id="offer-check-title">Ai primit o ofertă? Verifică ce include.</h2>
                <p>
                  Consultă criteriile de comparare pentru echipamente, montaj și costuri. Analiza
                  automată a documentelor nu este disponibilă momentan.
                </p>
              </div>
              <Link className={styles.offerCtaLink} href="/verifica-oferta">
                Vezi criteriile <Icon name="arrow" size={16} />
              </Link>
            </section>

            {article.sources.length > 0 && (
              <section className={styles.sources} aria-labelledby="sources-title">
                <h2 id="sources-title">Surse și referințe</h2>
                <ol>
                  {article.sources.map((source) => (
                    <li key={source.url}>
                      <a href={source.url} target="_blank" rel="noreferrer">
                        {source.title}
                        <span
                          className={styles.externalMark}
                          aria-label="se deschide într-o filă nouă"
                        >
                          ↗
                        </span>
                      </a>
                      {source.publisher && <span> — {source.publisher}</span>}
                    </li>
                  ))}
                </ol>
              </section>
            )}

            {article.faqs.length > 0 && (
              <section className={styles.faq} aria-labelledby="faq-title">
                <h2 id="faq-title">Întrebări frecvente</h2>
                <div className={styles.faqList}>
                  {article.faqs.map((faq) => (
                    <details key={faq.question}>
                      <summary>{faq.question}</summary>
                      <p>{faq.answer}</p>
                    </details>
                  ))}
                </div>
              </section>
            )}

            {relatedArticles.length > 0 && (
              <section className={styles.related} aria-labelledby="related-title">
                <h2 id="related-title">Articole similare</h2>
                <div className={styles.relatedGrid}>
                  {relatedArticles.map((related) => (
                    <Link
                      className={styles.relatedCard}
                      href={`/ghiduri/${related.slug}`}
                      key={related.slug}
                    >
                      <Image
                        src={related.coverImage.src}
                        alt={related.coverImage.alt}
                        width={related.coverImage.width}
                        height={related.coverImage.height}
                        sizes="(max-width: 640px) 100vw, 50vw"
                      />
                      <span>{getGuideCategory(related.categoryId)?.title}</span>
                      <strong>{related.title}</strong>
                    </Link>
                  ))}
                </div>
              </section>
            )}

            <Link href="/ghiduri" className={styles.backLink}>
              <Icon name="arrow" size={15} /> Toate ghidurile
            </Link>
          </div>
        </div>
      </article>
    </main>
  );
}

function renderGuideBlock(block: PreparedGuideBlock, index: number) {
  switch (block.type) {
    case 'heading': {
      const Heading = block.level === 2 ? 'h2' : 'h3';
      return (
        <Heading id={block.id} key={`${block.id}-${index}`}>
          {block.text}
        </Heading>
      );
    }
    case 'paragraph':
      return <p key={`paragraph-${index}`}>{block.text}</p>;
    case 'list': {
      const List = block.ordered ? 'ol' : 'ul';
      return (
        <List key={`list-${index}`}>
          {block.items.map((item, itemIndex) => (
            <li key={`${itemIndex}-${item}`}>{item}</li>
          ))}
        </List>
      );
    }
    case 'image':
      return (
        <figure className={styles.bodyFigure} key={`image-${index}`}>
          <Image
            src={block.src}
            alt={block.alt}
            width={block.width}
            height={block.height}
            sizes="(max-width: 760px) 100vw, 760px"
          />
          {block.caption && <figcaption>{block.caption}</figcaption>}
        </figure>
      );
    case 'table':
      return (
        <div
          className={styles.tableScroller}
          role="region"
          aria-label={`Tabel: ${block.caption}`}
          tabIndex={0}
          key={`table-${index}`}
        >
          <table>
            <caption>{block.caption}</caption>
            <thead>
              <tr>
                {block.headers.map((header) => (
                  <th scope="col" key={header}>
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, rowIndex) => (
                <tr key={`row-${rowIndex}`}>
                  {row.map((cell, cellIndex) =>
                    cellIndex === 0 ? (
                      <th scope="row" key={`cell-${cellIndex}`}>
                        {cell}
                      </th>
                    ) : (
                      <td key={`cell-${cellIndex}`}>{cell}</td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case 'callout':
      return (
        <aside className={`${styles.callout} ${styles[block.tone]}`} key={`callout-${index}`}>
          <strong>{block.title}</strong>
          <p>{block.text}</p>
        </aside>
      );
  }
}
