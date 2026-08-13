import { expect, test } from '@playwright/test'

test.describe('Ahmed OS portfolio', () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => localStorage.clear())
    await page.goto('/')
  })

  test('boots into the live terminal and opens projects from a shell command', async ({ page }) => {
    await expect(page.getByRole('button', { name: 'Skip boot' })).toBeVisible()
    await page.getByRole('button', { name: 'Skip boot' }).click()
    await expect(page.locator('#terminal-window-title')).toBeVisible()
    await page.getByRole('textbox', { name: 'Terminal command' }).fill('open projects')
    await page.getByRole('textbox', { name: 'Terminal command' }).press('Enter')
    await expect(page.locator('#projects-window-title')).toBeVisible()
  })

  test('switches to French and runs a safe terminal command', async ({ page }) => {
    await page.getByRole('button', { name: 'Skip boot' }).click()
    await page.getByRole('button', { name: 'FR' }).click()
    await page.getByRole('textbox', { name: 'Terminal command' }).fill('skills')
    await page.getByRole('textbox', { name: 'Terminal command' }).press('Enter')
    await expect(page.getByText('Compétences')).toBeVisible()
  })

  test('navigates the virtual portfolio filesystem', async ({ page }) => {
    await page.getByRole('button', { name: 'Skip boot' }).click()
    const terminal = page.getByRole('textbox', { name: 'Terminal command' })
    await terminal.fill('cd projects')
    await terminal.press('Enter')
    await expect(page.locator('.terminal-form .path')).toHaveText('~/projects')
    await terminal.fill('cat ProjectFlow.md')
    await terminal.press('Enter')
    await expect(page.getByText('ProjectFlow + OpsPlatform')).toBeVisible()
  })

  test('uses the mobile full-screen app mode', async ({ page }, testInfo) => {
    await page.getByRole('button', { name: 'Skip boot' }).click()
    await page.getByRole('button', { name: 'Contact' }).last().click()
    await expect(page.locator('#contact-window-title')).toBeVisible()
    if (testInfo.project.name === 'mobile') await expect(page.locator('.mobile-home')).toBeVisible()
  })
})
