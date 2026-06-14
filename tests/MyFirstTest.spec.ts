import { test, expect } from '@playwright/test';

test('Open Playwright.com @smoke', async ({ page }) => {
  await page.goto('https://playwright.dev');
  await expect(page).toHaveTitle(/Playwright/);
  await page.getByRole('link', { name: 'Get started' }).click();
  await expect(page).toHaveTitle(/Playwright/);
  await expect(page.locator('//h1')).toContainText('Installation1');
});

test('Sample test', async ({ page }) => {
    await page.goto('https://playwright.dev');
  await expect(page).toHaveTitle(/Playwright/);
  await page.getByRole('link', { name: 'Get started' }).click();
  await expect(page).toHaveTitle(/Playwright/);
  await expect(page.locator('//h1')).toContainText('Installation'); 

  await page.reload();
  
  const count = await page.getByRole('listitem').count();
  await page.pause();
  console.log(`Total list items: ${count}`);
  for (let i = 0; i < count; i++) {
    console.log(await page.getByRole('listitem').nth(i).textContent());
  }
});