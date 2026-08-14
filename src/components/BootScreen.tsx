import { useEffect } from 'react'
import type { LocalizedContent } from '../types'

type BootScreenProps = { content: LocalizedContent; reducedMotion: boolean; onSkip: () => void }
const BOOT_DURATION_MS = 21_000

export function BootScreen({ content, reducedMotion, onSkip }: BootScreenProps) {
  useEffect(() => {
    const timeout = window.setTimeout(onSkip, BOOT_DURATION_MS)
    return () => window.clearTimeout(timeout)
  }, [onSkip])

  return (
    <div className={`boot-screen ${reducedMotion ? 'reduced-motion' : ''}`} role="status" aria-live="polite">
      <div className="boot-brand"><span className="boot-orbit">◉</span><strong>Ahmed OS</strong><span>24.04 · portfolio edition</span></div>
      <div className="boot-progress" aria-hidden="true"><span /></div>
      <p>{content.shell.systemReady}</p>
      <button className="boot-skip" onClick={onSkip}>{content.shell.skip}</button>
    </div>
  )
}
