import { getLocalizedContent } from '../content/content'
import type { AppId, Locale } from '../types'

export type TerminalResult = { kind: 'output' | 'error' | 'clear' | 'open' | 'language'; lines: string[]; appId?: AppId; locale?: Locale }

const aliases: Record<string, AppId> = { about: 'about', experience: 'experience', projects: 'projects', skills: 'skills', terminal: 'terminal', cv: 'cv', contact: 'contact', settings: 'settings' }
const commands = ['help', 'ls', 'cd', 'pwd', 'cat', 'history', 'whoami', 'about', 'skills', 'experience', 'projects', 'contact', 'availability', 'clear', 'open', 'lang']
const filesByPath: Record<string, { directories: string[]; files: string[] }> = {
  '~': { directories: ['projects', 'experience', 'skills'], files: ['about.txt', 'availability.txt', 'contact.txt', 'cv.pdf'] },
  '~/projects': { directories: [], files: ['ProjectFlow.md', 'Smart-Freelance.md', 'CovoitUni.md', 'Kebaboucy.md'] },
  '~/experience': { directories: [], files: ['DrugIT.txt', 'Planisware.txt', 'Be-Wireless-Solutions.txt', 'ISIMM.txt', 'VTL-Groupe.txt'] },
  '~/skills': { directories: [], files: ['cloud.txt', 'delivery.txt', 'reliability.txt', 'development.txt'] },
}

export const terminalCommands = commands

function normalizePath(path: string): string {
  const parts = path.split('/').filter(Boolean).filter((part) => part !== '~')
  const result: string[] = []
  for (const part of parts) {
    if (part === '..') result.pop()
    else if (part !== '.') result.push(part)
  }
  return result.length ? `~/${result.join('/')}` : '~'
}

function resolvePath(cwd: string, target = '~'): string {
  if (target === '~' || target === '/') return '~'
  if (target.startsWith('~/')) return normalizePath(target)
  if (target.startsWith('/')) return normalizePath(`~${target}`)
  return normalizePath(cwd === '~' ? `~/${target}` : `${cwd}/${target}`)
}

function localizedFile(filename: string, locale: Locale): string[] | null {
  const localized = getLocalizedContent(locale)
  if (filename === 'about.txt') return localized.terminal.outputs.about
  if (filename === 'availability.txt') return localized.terminal.outputs.availability
  if (filename === 'contact.txt') return localized.terminal.outputs.contact
  if (filename === 'skills.txt' || filename.endsWith('/cloud.txt') || filename.endsWith('/delivery.txt') || filename.endsWith('/reliability.txt') || filename.endsWith('/development.txt')) return localized.terminal.outputs.skills
  if (filename === 'experience.txt') return localized.terminal.outputs.experience
  if (filename === 'cv.pdf') return ['Binary file. Use `open cv` or download the CV from the CV app.']
  if (filename.endsWith('.md')) return localized.terminal.outputs.projects
  if (filename.endsWith('.txt')) return localized.terminal.outputs.experience
  return null
}

export function parseCommand(input: string, locale: Locale = 'en', cwd = '~'): TerminalResult & { cwd: string } {
  const normalized = input.trim().replace(/\s+/g, ' ')
  const [command, ...argumentParts] = normalized.split(' ')
  const argument = argumentParts.join(' ')
  const localized = getLocalizedContent(locale)
  if (!command) return { kind: 'output', lines: [], cwd }
  if (command === 'help') return { kind: 'output', lines: [localized.terminal.help], cwd }
  if (command === 'clear') return { kind: 'clear', lines: [], cwd }
  if (command === 'pwd') return { kind: 'output', lines: [cwd], cwd }
  if (command === 'ls') {
    const directory = filesByPath[cwd]
    if (!directory) return { kind: 'error', lines: [`ls: no such directory: ${cwd}`], cwd }
    return { kind: 'output', lines: [[...directory.directories.map((name) => `${name}/`), ...directory.files].join('  ')], cwd }
  }
  if (command === 'cd') {
    const next = resolvePath(cwd, argument || '~')
    if (!filesByPath[next]) return { kind: 'error', lines: [`cd: no such directory: ${argument}`], cwd }
    return { kind: 'output', lines: [], cwd: next }
  }
  if (command === 'cat') {
    const filename = argument.includes('/') ? resolvePath(cwd, argument) : `${cwd === '~' ? '~/' : `${cwd}/`}${argument}`
    const file = localizedFile(filename.replace(/^~\//, ''), locale) ?? localizedFile(argument, locale)
    if (!file) return { kind: 'error', lines: [`cat: ${argument}: no such file`], cwd }
    return { kind: 'output', lines: file, cwd }
  }
  if (command === 'history') return { kind: 'output', lines: ['Use the ↑ and ↓ keys to navigate command history.'], cwd }
  if (command === 'lang' && (argument === 'en' || argument === 'fr')) return { kind: 'language', locale: argument, lines: [], cwd }
  if (command === 'open' && argument && aliases[argument]) return { kind: 'open', appId: aliases[argument], lines: [], cwd }
  if (command in localized.terminal.outputs) return { kind: 'output', lines: localized.terminal.outputs[command as keyof typeof localized.terminal.outputs], cwd }
  return { kind: 'error', lines: [localized.terminal.unknown], cwd }
}

export function autocomplete(input: string): string[] {
  const value = input.trim()
  if (value.includes(' ')) return []
  const candidates = [...commands, ...Object.keys(aliases), 'projects', 'experience', 'skills', 'about.txt', 'availability.txt', 'contact.txt', 'cv.pdf']
  return [...new Set(candidates.filter((candidate) => candidate.startsWith(value)))]
}
