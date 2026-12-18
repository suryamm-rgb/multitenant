import { test, expect } from '@playwright/test'

test.describe('Frontend', () => {
  test('home page lists the multi-tenant app', async ({ page }) => {
    await page.goto('http://localhost:3000')

    await expect(page.locator('h1').first()).toHaveText('Multi-tenant app')
  })
})
