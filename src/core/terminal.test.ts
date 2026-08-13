import { describe, expect, it } from 'vitest'
import { parseCommand } from './terminal'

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
})
