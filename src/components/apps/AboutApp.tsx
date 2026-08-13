import type { AppId, LocalizedContent } from '../../types'

export function AboutApp({ content, onOpen }: { content: LocalizedContent; onOpen: (appId: AppId) => void }) {
  return (
    <div className="about-app app-scroll">
      <div className="about-main">
        <div className="eyebrow"><i />{content.about.eyebrow}</div>
        <h1>{content.about.title}<br /><span>{content.about.titleAccent}</span></h1>
        <p className="about-summary">{content.about.summary}</p>
        <div className="hero-actions">
          <button className="primary-button" onClick={() => onOpen('projects')}>◆ {content.about.exploreProjects}</button>
          <a className="secondary-button" href="/ahmed-iheb-ayed-cv.pdf" download>↓ {content.about.downloadCv}</a>
        </div>
        <div className="fact-grid">{content.about.facts.map((fact) => <div className="fact-card" key={fact.label}><strong>{fact.value}</strong><span>{fact.label}</span></div>)}</div>
      </div>
      <aside className="about-terminal">
        <span className="terminal-status">LIVE SYSTEM</span>
        <p><span className="prompt">ahmed@portfolio</span>:<span className="path">~</span>$ whoami</p>
        {content.about.terminalLines.map((line, index) => <p key={`${line}-${index}`} className={index === 0 ? 'terminal-name' : index === 2 ? 'terminal-green' : ''}>{line}</p>)}
        <br />
        <p><span className="prompt">ahmed@portfolio</span>:<span className="path">~</span>$ kubectl get skills</p>
        <div className="terminal-tags">{['AWS', 'K8s', 'Terraform', 'Ansible', 'Linux', 'Java'].map((tag) => <span key={tag}>{tag}</span>)}</div>
        <p className="terminal-cursor"><span className="prompt">ahmed@portfolio</span>:<span className="path">~</span>$ <i /></p>
      </aside>
    </div>
  )
}
