import { expect, test } from '@playwright/test'

test.describe('Ahmed OS portfolio', () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => localStorage.clear())
    await page.goto('/')
  })

  test('boots into the welcome app and opens projects from the dock', async ({ page }) => {
    await expect(page.getByRole('button', { name: 'Skip boot' })).toBeVisible()
    await page.getByRole('button', { name: 'Skip boot' }).click()
    await expect(page.locator('#about-window-title')).toBeVisible()
    await page.locator('.dock:visible').getByRole('button', { name: 'Projects' }).click()
    await expect(page.locator('#projects-window-title')).toBeVisible()
  })

  test('switches to French and runs a safe terminal command', async ({ page }) => {
    await page.getByRole('button', { name: 'Skip boot' }).click()
    await page.getByRole('button', { name: 'FR' }).click()
    await expect(page.locator('#about-window-title')).toHaveText('À propos')
    await page.locator('.dock:visible').getByRole('button', { name: 'Terminal' }).click()
    await page.getByRole('textbox', { name: 'Terminal command' }).fill('skills')
    await page.getByRole('textbox', { name: 'Terminal command' }).press('Enter')
    await expect(page.getByText('Compétences')).toBeVisible()
  })

  test('uses the mobile full-screen app mode', async ({ page }, testInfo) => {
    await page.getByRole('button', { name: 'Skip boot' }).click()
    await page.getByRole('button', { name: 'Contact' }).last().click()
    await expect(page.locator('#contact-window-title')).toBeVisible()
    if (testInfo.project.name === 'mobile') await expect(page.locator('.mobile-home')).toBeVisible()
  })
})
