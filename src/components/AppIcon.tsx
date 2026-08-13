import type { AppId } from '../types'

const iconMap: Record<AppId, string> = { about: '◉', experience: '▤', projects: '◆', skills: '⌁', terminal: '>_', cv: 'PDF', contact: '✉', settings: '⚙' }

export function AppIcon({ appId, className = '' }: { appId: AppId; className?: string }) {
  return <span aria-hidden="true" className={`app-icon-glyph app-icon-${appId} ${className}`}>{iconMap[appId]}</span>
}
