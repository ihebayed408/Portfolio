import type { LocalizedContent } from '../../types'

export function CvApp({ content }: { content: LocalizedContent }) {
  return <div className="cv-app"><div className="cv-toolbar"><div><p className="eyebrow-label">/home/ahmed/documents</p><h3>{content.cv.title}</h3><p>{content.cv.subtitle}</p></div><div className="hero-actions"><a className="secondary-button" href="/ahmed-iheb-ayed-cv.pdf" target="_blank" rel="noreferrer">↗ {content.cv.open}</a><a className="primary-button" href="/ahmed-iheb-ayed-cv.pdf" download>↓ {content.cv.download}</a></div></div><div className="cv-frame-wrap"><iframe title={content.cv.title} src="/ahmed-iheb-ayed-cv.pdf" className="cv-frame" /><p>{content.cv.fallback}</p></div></div>
}
