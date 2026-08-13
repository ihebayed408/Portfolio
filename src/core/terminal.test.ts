import { describe, expect, it } from 'vitest'
import { autocomplete, parseCommand } from './terminal'

describe('parseCommand', () => {
  it('returns localized output for safe portfolio commands', () => {
    expect(parseCommand('whoami', 'en').lines.join('\n')).toContain('Ahmed Iheb Ayed')
    expect(parseCommand('skills', 'fr').lines.join('\n')).toContain('Compétences')
  })

  it('never evaluates unknown input as a shell command', () => {
    const result = parseCommand('rm -rf /', 'en')

    expect(result.kind).toBe('error')
    expect(result.lines.join('\n')).toContain('Unknown command')
  })

  it('lists the virtual portfolio filesystem and navigates directories', () => {
    const listing = parseCommand('ls', 'en', '~')
    const moved = parseCommand('cd projects', 'en', '~')
    const workingDirectory = parseCommand('pwd', 'en', moved.cwd)

    expect(listing.lines.join('\n')).toContain('projects')
    expect(moved.cwd).toBe('~/projects')
    expect(workingDirectory.lines).toEqual(['~/projects'])
  })

  it('reads portfolio files from the virtual filesystem', () => {
    const result = parseCommand('cat availability.txt', 'en', '~')

    expect(result.lines.join('\n')).toContain('January 2027')
  })

  it('returns command suggestions for partial input', () => {
    expect(autocomplete('op')).toEqual(['open'])
    expect(autocomplete('')).toContain('projects')
  })
})
