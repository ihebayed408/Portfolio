import type { LocalizedContent } from '../../types'

export function SkillsApp({ content }: { content: LocalizedContent }) {
  return <div className="app-scroll skills-app"><div className="app-heading"><div><p className="eyebrow-label">/usr/bin/skills</p><h3>{content.skills.title}</h3><p>{content.skills.subtitle}</p></div><span className="status-pill"><i /> operational</span></div><div className="skills-grid">{content.skills.categories.map((category) => <article className="skill-category" key={category.name}><div className="category-header"><span className="category-icon">⌁</span><div><h4>{category.name}</h4><small>{category.command} --list</small></div><span className="category-state">OK</span></div><div className="skill-list">{category.skills.map((skill) => <span key={skill}>{skill}</span>)}</div></article>)}</div></div>
}
