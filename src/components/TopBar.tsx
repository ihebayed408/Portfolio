import type { Locale, LocalizedContent } from '../types'

type TopBarProps = { content: LocalizedContent; locale: Locale; onLanguageChange: (locale: Locale) => void; onOpenLauncher: () => void }

export function TopBar({ content, locale, onLanguageChange, onOpenLauncher }: TopBarProps) {
  return (
    <header className="topbar">
      <div className="topbar-left"><button className="topbar-brand" onClick={onOpenLauncher} aria-label={content.shell.activities}><span className="ubuntu-mark">◉</span><span>{content.shell.activities}</span></button><span className="topbar-current">Ahmed OS</span></div>
      <div className="topbar-right"><span className="availability"><i />{content.shell.available}</span><div className="language-toggle" aria-label={content.shell.language}><button className={locale === 'en' ? 'active' : ''} onClick={() => onLanguageChange('en')}>EN</button><span>/</span><button className={locale === 'fr' ? 'active' : ''} onClick={() => onLanguageChange('fr')}>FR</button></div><time dateTime="2026-08-13">Thu · 17:54</time><span className="system-icons" aria-hidden="true">⌁ ◼</span></div>
    </header>
  )
}
