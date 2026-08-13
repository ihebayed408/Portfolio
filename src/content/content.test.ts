import { describe, expect, it } from 'vitest'
import { content, getLocalizedContent } from './content'

describe('bilingual content', () => {
  it('uses English as the default and provides French navigation labels', () => {
    expect(getLocalizedContent().navigation.projects).toBe('Projects')
    expect(getLocalizedContent('fr').navigation.projects).toBe('Projets')
    expect(content.en.navigation).toEqual(expect.objectContaining({ about: expect.any(String) }))
  })

  it('falls back to English when a French leaf is missing', () => {
    const french = getLocalizedContent('fr', { navigation: { projects: undefined } })

    expect(french.navigation.projects).toBe('Projects')
  })

  it('uses Ahmed’s current LinkedIn profile URL', () => {
    expect(content.en.contact.linkedin).toBe('linkedin.com/in/ahmed-iheb-ayed-99721022a/')
    expect(content.fr.contact.linkedin).toBe('linkedin.com/in/ahmed-iheb-ayed-99721022a/')
  })
})
