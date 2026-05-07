import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('elements/button/simple');
  await page.getByRole('button', { name: 'Click' }).click();
  await expect(page.getByText('Submitted')).toBeVisible()
});