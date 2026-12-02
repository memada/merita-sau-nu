import Link from 'next/link';
import Icon from './Icon';

export type HubTopic = {
  title: string;
  description: string;
  href?: string;
  actionLabel?: string;
  status?: string;
};

export default function SectionHub({
  eyebrow,
  title,
  intro,
  topics,
  note,
  action,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  topics: HubTopic[];
  note?: string;
  action?: { href: string; label: string };
}) {
  return (
    <main id="main" className="container tool-page hub-page">
      <nav className="breadcrumbs" aria-label="Firimituri de navigare">
        <Link href="/">Acasă</Link>
        <Icon name="chevron" size={13} />
        <span aria-current="page">{title}</span>
      </nav>
      <span className="eyebrow">{eyebrow}</span>
      <h1>{title}</h1>
      <p className="hub-intro">{intro}</p>
      <div className="hub-grid">
        {topics.map((topic) => {
          const content = (
            <>
              <span className="hub-card-top">
                <span className="hub-card-title">{topic.title}</span>
                {topic.status && <span className="pill">{topic.status}</span>}
              </span>
              <span className="hub-card-description">{topic.description}</span>
              {topic.href && (
                <span className="hub-card-action">
                  {topic.actionLabel || 'Deschide'} <Icon name="arrow" size={16} />
                </span>
              )}
            </>
          );

          return topic.href ? (
            <Link className="hub-card" href={topic.href} key={topic.title}>
              {content}
            </Link>
          ) : (
            <article className="hub-card hub-card-static" key={topic.title}>
              {content}
            </article>
          );
        })}
      </div>
      {note && <p className="notice hub-note">{note}</p>}
      {action && (
        <Link className="button hub-action" href={action.href}>
          {action.label} <Icon name="arrow" size={18} />
        </Link>
      )}
    </main>
  );
}
