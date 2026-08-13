import type { LocalizedContent } from '../types'

type BootScreenProps = { content: LocalizedContent; reducedMotion: boolean; onSkip: () => void }

export function BootScreen({ content, reducedMotion, onSkip }: BootScreenProps) {
  return (
    <div className={`boot-screen ${reducedMotion ? 'reduced-motion' : ''}`} role="status" aria-live="polite">
      <div className="boot-brand"><span className="boot-orbit">◉</span><strong>Ahmed OS</strong><span>24.04 · portfolio edition</span></div>
      <div className="boot-progress" aria-hidden="true"><span /></div>
      <p>{content.shell.systemReady}</p>
      <button className="boot-skip" onClick={onSkip}>{content.shell.skip}</button>
    </div>
  )
}
