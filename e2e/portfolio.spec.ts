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

  test('automatically leaves the boot screen after 21 seconds', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name === 'mobile', 'Automatic boot timing is covered once on desktop')
    test.setTimeout(30_000)
    await expect(page.getByRole('button', { name: 'Skip boot' })).toBeVisible()
    await expect(page.locator('#terminal-window-title')).toBeVisible({ timeout: 22_500 })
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

  test('uses Mac traffic lights for window actions', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name === 'mobile', 'Traffic-light window controls are covered on desktop only')
    await page.getByRole('button', { name: 'Skip boot' }).click()
    const terminalWindow = page.locator('.app-window-terminal')
    const terminalDock = page.locator('.dock:visible').getByRole('button', { name: 'Terminal' })

    await terminalWindow.locator('.traffic-close').click()
    await expect(terminalWindow).toHaveCount(0)
    await terminalDock.click()
    await expect(terminalWindow).toBeVisible()

    await terminalWindow.locator('.traffic-minimize').click()
    await expect(terminalWindow).toHaveCount(0)
    await terminalDock.click()
    await expect(terminalWindow).toBeVisible()

    await terminalWindow.locator('.traffic-maximize').click()
    await expect(terminalWindow).toHaveClass(/maximized/)
    await terminalWindow.locator('.traffic-maximize').click()
    await expect(terminalWindow).not.toHaveClass(/maximized/)
  })

  test('focuses the terminal input when its window body is clicked', async ({ page }) => {
    await page.getByRole('button', { name: 'Skip boot' }).click()
    const terminal = page.getByRole('textbox', { name: 'Terminal command' })
    await terminal.evaluate((element) => element.blur())
    await page.locator('.terminal-history').click()
    await expect(terminal).toBeFocused()
  })

  test('exposes Ahmed’s current LinkedIn profile in Contact', async ({ page }) => {
    await page.getByRole('button', { name: 'Skip boot' }).click()
    await page.locator('.dock:visible').getByRole('button', { name: 'Contact' }).click()
    await expect(page.locator('.contact-action[href="https://www.linkedin.com/in/ahmed-iheb-ayed-99721022a/"]')).toHaveCount(1)
  })

  test('uses the mobile full-screen app mode', async ({ page }, testInfo) => {
    await page.getByRole('button', { name: 'Skip boot' }).click()
    await page.getByRole('button', { name: 'Contact' }).last().click()
    await expect(page.locator('#contact-window-title')).toBeVisible()
    if (testInfo.project.name === 'mobile') await expect(page.locator('.mobile-home')).toBeVisible()
  })
})
