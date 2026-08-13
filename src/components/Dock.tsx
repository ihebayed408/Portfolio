import type { AppId, LocalizedContent } from '../types'
import { AppIcon } from './AppIcon'

type DockProps = { content: LocalizedContent; openApps: AppId[]; focusedApp: AppId | null; onOpen: (appId: AppId) => void; onCloseLauncher: () => void }

const appOrder: AppId[] = ['about', 'projects', 'experience', 'skills', 'terminal', 'cv', 'contact', 'settings']

export function Dock({ content, openApps, focusedApp, onOpen, onCloseLauncher }: DockProps) {
  return (
    <nav className="dock" aria-label="Application dock">
      {appOrder.map((appId) => (
        <button key={appId} className={`dock-app dock-${appId} ${focusedApp === appId ? 'active' : ''}`} aria-label={content.navigation[appId]} title={content.navigation[appId]} onClick={() => { onOpen(appId); onCloseLauncher() }}>
          <AppIcon appId={appId} />
          {openApps.includes(appId) && <span className="dock-indicator" aria-hidden="true" />}
        </button>
      ))}
    </nav>
  )
}
