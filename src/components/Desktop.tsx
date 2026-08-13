import type { AppId, DesktopAction, DesktopState, LocalizedContent, Locale } from '../types'
import { AppIcon } from './AppIcon'
import { Dock } from './Dock'
import { TopBar } from './TopBar'
import { Window } from './Window'
import { AboutApp } from './apps/AboutApp'
import { ExperienceApp } from './apps/ExperienceApp'
import { ProjectsApp } from './apps/ProjectsApp'
import { SkillsApp } from './apps/SkillsApp'
import { TerminalApp } from './apps/TerminalApp'
import { CvApp } from './apps/CvApp'
import { ContactApp } from './apps/ContactApp'
import { SettingsApp } from './apps/SettingsApp'

type DesktopProps = { state: DesktopState; content: LocalizedContent; locale: Locale; reducedMotion: boolean; dispatch: React.Dispatch<DesktopAction>; onLanguageChange: (locale: Locale) => void; onReducedMotionChange: (value: boolean) => void; onReplayBoot: () => void }

export function Desktop({ state, content, locale, reducedMotion, dispatch, onLanguageChange, onReducedMotionChange, onReplayBoot }: DesktopProps) {
  const open = (appId: AppId) => dispatch({ type: 'open-app', appId })
  const renderApp = (appId: AppId) => {
    const common = { content, onOpen: open }
    switch (appId) {
      case 'about': return <AboutApp {...common} />
      case 'experience': return <ExperienceApp content={content} />
      case 'projects': return <ProjectsApp content={content} />
      case 'skills': return <SkillsApp content={content} />
      case 'terminal': return <TerminalApp content={content} locale={locale} onOpen={open} onLanguageChange={onLanguageChange} />
      case 'cv': return <CvApp content={content} />
      case 'contact': return <ContactApp content={content} />
      case 'settings': return <SettingsApp content={content} locale={locale} reducedMotion={reducedMotion} onLanguageChange={onLanguageChange} onReducedMotionChange={onReducedMotionChange} onReplayBoot={onReplayBoot} />
    }
  }

  return (
    <main className={`desktop-shell ${state.isMobile ? 'mobile-shell' : ''} ${reducedMotion ? 'reduced-motion' : ''}`}>
      <TopBar content={content} locale={locale} onLanguageChange={onLanguageChange} onOpenLauncher={() => open('about')} />
      <div className="desktop-shortcuts" aria-label="Desktop shortcuts">
        <button onDoubleClick={() => open('projects')} onClick={() => undefined}><span className="shortcut-folder">◆</span><span>{content.navigation.projects}</span></button>
        <button onDoubleClick={() => open('cv')} onClick={() => undefined}><span className="shortcut-file">PDF</span><span>Ahmed CV</span></button>
        <button onDoubleClick={() => open('contact')} onClick={() => undefined}><span className="shortcut-folder">✉</span><span>{content.navigation.contact}</span></button>
      </div>
      <Dock content={content} openApps={state.windows.map((window) => window.appId)} focusedApp={state.focusedApp} onOpen={open} onCloseLauncher={() => undefined} />
      <div className="desktop-hint">{content.shell.desktopHint}</div>
      <div className="window-layer">
        {state.windows.map((windowState) => <Window key={windowState.appId} windowState={windowState} title={content.navigation[windowState.appId]} content={content} isMobile={state.isMobile} dispatch={dispatch}>{renderApp(windowState.appId)}</Window>)}
      </div>
      <div className="mobile-home" aria-label="Mobile application launcher">
        {state.windows.length === 0 && <div className="mobile-home-message"><AppIcon appId="about" /><strong>{content.shell.desktopHint}</strong></div>}
        <Dock content={content} openApps={state.windows.map((window) => window.appId)} focusedApp={state.focusedApp} onOpen={open} onCloseLauncher={() => undefined} />
      </div>
    </main>
  )
}
