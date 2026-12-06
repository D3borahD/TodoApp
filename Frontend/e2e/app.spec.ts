import { expect, test } from '@playwright/test';

test.describe('Application shell', () => {
  test('should display the main header', async ({ page }) => {
    await page.goto('/');

    await expect(page.getByRole('heading', { name: 'Kairos' })).toBeVisible();
    await expect(page.getByRole('img', { name: 'logo' })).toBeVisible();

  });
});
