import { test, expect } from '@playwright/test'

test.describe('Layouts - Connect Base', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('./examples/layouts/connect-base')
    await page.waitForURL('*/**/examples/layouts/connect-base')
    await expect(page.getByText('Slot content')).toBeVisible()
  })

  test('has one banner, main and contentinfo landmark, and named navs', async ({ page }) => {
    await expect(page.getByRole('banner')).toHaveCount(1)
    await expect(page.getByRole('main')).toHaveCount(1)
    await expect(page.getByRole('contentinfo')).toHaveCount(1)
    const breadcrumb = page.getByRole('navigation', { name: 'Breadcrumb' })
    await expect(breadcrumb).toBeVisible()
    await expect(breadcrumb.locator('[aria-current="page"]')).toHaveText('Connect Base Layout')
    await expect(page.getByRole('contentinfo').getByRole('navigation', { name: 'Footer' })).toBeVisible()
  })

  test('skip link shows on the first Tab and moves focus to main', async ({ page }) => {
    const skipLink = page.getByRole('link', { name: 'Skip to Main Content' })
    await expect(skipLink).not.toBeInViewport()
    await page.keyboard.press('Tab')
    await expect(skipLink).toBeFocused()
    await expect(skipLink).toBeInViewport()
    const url = page.url()
    await page.keyboard.press('Enter')
    await expect(page.getByRole('main')).toBeFocused()
    expect(page.url()).toBe(url)
  })
})
