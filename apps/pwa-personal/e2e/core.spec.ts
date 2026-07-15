import { expect, test } from '@playwright/test';

async function completeOnboarding(page: import('@playwright/test').Page) {
  await page.goto('./');
  await expect(page.getByRole('heading', { name: 'بدن و سبک زندگی' })).toBeVisible();
  await page.getByRole('checkbox', { name: /می‌دانم سُفره ابزار پزشکی نیست/ }).check();
  await page.getByRole('button', { name: 'شروع با سُفره' }).click();
  await expect(page.getByRole('heading', { name: 'سلام، آماده‌ای؟' })).toBeVisible();
}

test('onboarding and offline manual food logging', async ({ page, context }) => {
  await completeOnboarding(page);
  await page.getByRole('link', { name: /ثبت غذا/ }).click();
  await page.getByLabel('نام غذا').fill('مرغ خانگی');
  await page.getByLabel('کالری').fill('320');
  await page.getByLabel('پروتئین (گرم)').fill('42');
  await page.getByRole('button', { name: 'ثبت غذا', exact: true }).click();
  await expect(page.getByText('مرغ خانگی')).toBeVisible();
  await context.setOffline(true);
  await page.reload();
  await expect(page.getByText('حالت آفلاین — ثبت دستی فعال است')).toBeVisible();
  await expect(page.getByText('مرغ خانگی')).toBeVisible();
});

test('build exposes a scoped installable manifest', async ({ page }) => {
  await page.goto('./');
  const manifestHref = await page.locator('link[rel="manifest"]').getAttribute('href');
  expect(manifestHref).toBe('/sofreh/manifest.webmanifest');
  const manifestResponse = await page.request.get('/sofreh/manifest.webmanifest');
  expect(manifestResponse.ok()).toBeTruthy();
  const manifest = await manifestResponse.json();
  expect(manifest).toMatchObject({ id: 'https://aminhatesprogramming.github.io/sofreh/', start_url: '/sofreh/', scope: '/sofreh/', dir: 'rtl', lang: 'fa', display: 'standalone' });
  for (const icon of manifest.icons) {
    expect((await page.request.get(`/sofreh/${icon.src}`)).ok()).toBeTruthy();
  }
});
