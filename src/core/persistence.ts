import type { Locale } from '../types'

export type Preferences = { version: 1; locale: Locale; reducedMotion: boolean; bootSeen: boolean }
export type StorageLike = Pick<Storage, 'getItem' | 'setItem'>
const key = 'ahmed-os-preferences'
const defaults: Preferences = { version: 1, locale: 'en', reducedMotion: false, bootSeen: false }

export function readPreferences(storage: StorageLike): Preferences {
  try {
    const parsed = JSON.parse(storage.getItem(key) ?? 'null') as Partial<Preferences> | null
    if (parsed?.version !== 1 || (parsed.locale !== 'en' && parsed.locale !== 'fr') || typeof parsed.reducedMotion !== 'boolean' || typeof parsed.bootSeen !== 'boolean') return defaults
    return parsed as Preferences
  } catch {
    return defaults
  }
}

export function writePreferences(storage: StorageLike, preferences: Preferences): void {
  storage.setItem(key, JSON.stringify(preferences))
}

export { defaults as defaultPreferences }
