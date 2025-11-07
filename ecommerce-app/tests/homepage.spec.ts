import { test, expect } from '@playwright/test';

test('homepage has a header and footer', async ({ page }) => {
  await page.goto('http://localhost:3000/');

  // Check for the header
  await expect(page.locator('header')).toBeVisible();
  await expect(page.getByText('LUXE')).toBeVisible();

  // Check for the footer
  await expect(page.locator('footer')).toBeVisible();

  // Take a screenshot to visually verify the page
  await page.screenshot({ path: 'homepage.png' });
});
