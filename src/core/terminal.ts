import { getLocalizedContent } from '../content/content'
import type { AppId, Locale } from '../types'

export type TerminalResult = { kind: 'output' | 'error' | 'clear' | 'open' | 'language'; lines: string[]; appId?: AppId; locale?: Locale }

const aliases: Record<string, AppId> = { about: 'about', experience: 'experience', projects: 'projects', skills: 'skills', terminal: 'terminal', cv: 'cv', contact: 'contact', settings: 'settings' }

export function parseCommand(input: string, locale: Locale = 'en'): TerminalResult {
  const normalized = input.trim().replace(/\s+/g, ' ')
  const [command, argument] = normalized.split(' ')
  const localized = getLocalizedContent(locale)
  if (!command) return { kind: 'output', lines: [] }
  if (command === 'help') return { kind: 'output', lines: [localized.terminal.help] }
  if (command === 'clear') return { kind: 'clear', lines: [] }
  if (command === 'lang' && (argument === 'en' || argument === 'fr')) return { kind: 'language', locale: argument, lines: [] }
  if (command === 'open' && argument && aliases[argument]) return { kind: 'open', appId: aliases[argument], lines: [] }
  if (command in localized.terminal.outputs) return { kind: 'output', lines: localized.terminal.outputs[command as keyof typeof localized.terminal.outputs] }
  return { kind: 'error', lines: [localized.terminal.unknown] }
}
