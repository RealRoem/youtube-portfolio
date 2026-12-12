import { expect, test } from '@playwright/test'

import { PRIMARY_CTA_LABEL } from '../src/content/labels'

test.describe('homepage', (): void => {
  test('shows the hero with its primary CTA', async ({ page }): Promise<void> => {
    await page.goto('/')

    await expect(page.locator('main h1').first()).toBeVisible()
    await expect(page.getByRole('link', { name: PRIMARY_CTA_LABEL }).first()).toBeVisible()
  })
})
