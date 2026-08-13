import type { LocalizedContent } from '../../types'

export function ExperienceApp({ content }: { content: LocalizedContent }) {
  return <div className="app-scroll experience-app"><div className="app-heading"><div><p className="eyebrow-label">/var/log/career</p><h3>{content.experience.title}</h3><p>{content.experience.subtitle}</p></div><span className="status-pill"><i /> {content.experience.current}</span></div><div className="timeline">{content.experience.items.map((item, index) => <article className="timeline-item" key={`${item.company}-${index}`}><div className="timeline-marker"><span /></div><div className="timeline-copy"><div className="timeline-meta"><span>{item.dates}</span><span>{item.location}</span></div><h4>{item.role}</h4><strong>{item.company}</strong><ul>{item.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul><div className="tech-tags">{item.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div></div></article>)}</div></div>
}
