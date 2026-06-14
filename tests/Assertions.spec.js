import { test, expect } from '@playwright/test';

test('should assert that the title is correct', async ({ page }) => {
  await page.goto('https://kitchen.applitools.com/');
  await page.pause();
  const title = await page.title();
  await page.waitForTimeout(1000);
  expect(title).toBe('The Kitchen');
  await expect(page.locator('h1')).toHaveText('The Kitchen');
  await expect(page.locator('h1')).not.toHaveText('The Kitchen');
});
