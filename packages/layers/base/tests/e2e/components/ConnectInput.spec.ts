import { test, expect } from '@playwright/test'

test.describe('ConnectInput focus ring', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('./examples/components/ConnectInput')
  })

  test('Shows no ring when focused by pointer, including while typing', async ({ page }) => {
    const input = page.locator('input').first()
    await input.click()
    await expect(input).toBeFocused()
    await expect(input).toHaveCSS('outline-style', 'none')
    await page.keyboard.type('abc')
    await expect(input).toHaveCSS('outline-style', 'none')
  })

  test('Shows the ring when focused by keyboard', async ({ page }) => {
    const inputs = page.locator('input')
    await inputs.first().click()
    await page.keyboard.press('Tab')
    const focused = page.locator('input:focus')
    await expect(focused).not.toHaveCount(0)
    await expect(focused).toHaveCSS('outline-style', 'solid')
    await expect(focused).toHaveCSS('outline-width', '2px')
    await expect(focused).toHaveCSS('outline-color', 'rgb(0, 51, 102)')
  })
})
