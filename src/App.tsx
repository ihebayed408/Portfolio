import { useCallback, useEffect, useMemo, useReducer, useState } from 'react'
import { content, getLocalizedContent } from './content/content'
import { desktopReducer, initialDesktopState } from './core/desktop'
import { defaultPreferences, readPreferences, writePreferences } from './core/persistence'
import { BootScreen } from './components/BootScreen'
import { Desktop } from './components/Desktop'
import type { Locale } from './types'
import './components/apps/apps.css'

export function App() {
  const [preferences, setPreferences] = useState(() => typeof window === 'undefined' ? defaultPreferences : readPreferences(window.localStorage))
  const [locale, setLocale] = useState<Locale>(preferences.locale)
  const [reducedMotion, setReducedMotion] = useState(preferences.reducedMotion || (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches))
  const [state, dispatch] = useReducer(desktopReducer, { ...initialDesktopState, bootComplete: preferences.bootSeen })
  const localized = useMemo(() => getLocalizedContent(locale), [locale])

  const updatePreferences = useCallback((updates: Partial<typeof preferences>) => {
    setPreferences((current) => {
      const next = { ...current, ...updates }
      if (typeof window !== 'undefined') writePreferences(window.localStorage, next)
      return next
    })
  }, [])

  const changeLocale = useCallback((nextLocale: Locale) => {
    setLocale(nextLocale)
    updatePreferences({ locale: nextLocale })
    document.documentElement.lang = nextLocale
  }, [updatePreferences])

  const changeReducedMotion = useCallback((nextValue: boolean) => {
    setReducedMotion(nextValue)
    updatePreferences({ reducedMotion: nextValue })
  }, [updatePreferences])

  const replayBoot = useCallback(() => {
    updatePreferences({ bootSeen: false })
    window.location.reload()
  }, [updatePreferences])

  useEffect(() => {
    const updateViewport = () => dispatch({ type: 'set-viewport', viewport: { width: window.innerWidth, height: window.innerHeight - 34 }, isMobile: window.innerWidth <= 600 })
    updateViewport()
    window.addEventListener('resize', updateViewport)
    return () => window.removeEventListener('resize', updateViewport)
  }, [])

  useEffect(() => {
    document.title = locale === 'fr' ? 'Ahmed OS — Cloud, DevOps & SRE' : 'Ahmed OS — Cloud, DevOps & SRE'
    document.documentElement.lang = locale
  }, [locale])

  useEffect(() => {
    if (state.bootComplete && !preferences.bootSeen) updatePreferences({ bootSeen: true })
  }, [preferences.bootSeen, state.bootComplete, updatePreferences])

  useEffect(() => {
    if (state.bootComplete && state.windows.length === 0) dispatch({ type: 'open-app', appId: 'terminal' })
  }, [state.bootComplete, state.windows.length])

  const skipBoot = () => dispatch({ type: 'skip-boot' })

  return <>{!state.bootComplete && <BootScreen content={localized} reducedMotion={reducedMotion} onSkip={skipBoot} />}<Desktop state={state} content={localized} locale={locale} reducedMotion={reducedMotion} dispatch={dispatch} onLanguageChange={changeLocale} onReducedMotionChange={changeReducedMotion} onReplayBoot={replayBoot} /></>
}
