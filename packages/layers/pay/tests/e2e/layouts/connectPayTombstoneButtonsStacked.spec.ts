import { test, expect } from '@playwright/test'
import { bsrchFee } from '../../mocks/fees'

test.describe('Layouts - Connect Pay Tombstone Buttons Stacked', () => {
  test.beforeEach(async ({ page }) => {
    await page.route('*/**/fees/BUS/BSRCH?priority=true&futureEffective=true', async (route) => {
      await route.fulfill({ json: bsrchFee })
    })
  })
  test('Layout loads with expected visuals', async ({ page }) => {
    await page.goto('./examples/layouts/ConnectPayTombstoneButtonsStacked')
    await page.waitForURL('*/**/examples/layouts/ConnectPayTombstoneButtonsStacked')
    await expect(page.getByText('Content wrapped by layout')).toBeVisible()
    await expect(page.getByTestId('fee-widget')).toBeVisible()
    await expect(page.getByTestId('connect-header-wrapper')).toBeVisible()
    await expect(page.getByTestId('connect-breadcrumb-wrapper')).toBeVisible()
    await expect(page.getByTestId('connect-button-control-wrapper')).not.toBeVisible()
    await expect(page.getByTestId('connect-button-control')).toBeVisible()
    await expect(page.getByTestId('connect-tombstone-wrapper')).toBeVisible()
  })
  test('Tombstone is inside main and the fee summary is a named complementary landmark', async ({ page }) => {
    await page.goto('./examples/layouts/ConnectPayTombstoneButtonsStacked')
    await page.waitForURL('*/**/examples/layouts/ConnectPayTombstoneButtonsStacked')
    const main = page.getByRole('main')
    await expect(main).toHaveCount(1)
    await expect(main.getByTestId('connect-tombstone-wrapper')).toBeVisible()
    const aside = main.getByRole('complementary', { name: 'Fee Summary' })
    await expect(aside.getByTestId('fee-widget')).toBeVisible()
    await expect(aside.getByTestId('connect-button-control')).toBeVisible()
  })
  test('One column below 1024px with the fee summary under the content, two columns from 1024px', async ({ page }) => {
    await page.setViewportSize({ width: 1023, height: 900 })
    await page.goto('./examples/layouts/ConnectPayTombstoneButtonsStacked')
    await page.waitForURL('*/**/examples/layouts/ConnectPayTombstoneButtonsStacked')
    const content = page.getByText('Content wrapped by layout')
    const widget = page.getByTestId('fee-widget')
    await expect(widget).toBeVisible()
    const narrowContent = (await content.boundingBox())!
    const narrowWidget = (await widget.boundingBox())!
    expect(narrowWidget.y).toBeGreaterThan(narrowContent.y)
    expect(narrowWidget.x).toBeLessThan(narrowContent.x + narrowContent.width)

    await page.setViewportSize({ width: 1024, height: 900 })
    await expect(widget.getByRole('button', { name: 'Fee Summary' })).toHaveCount(0)
    const wideContent = (await content.boundingBox())!
    const wideWidget = (await widget.boundingBox())!
    expect(wideWidget.x).toBeGreaterThanOrEqual(wideContent.x + wideContent.width)
  })
})
