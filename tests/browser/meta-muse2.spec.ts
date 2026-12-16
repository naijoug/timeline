import { expect, test } from '@playwright/test';

test('Muse Video 2 search opens the sourced model detail and returns to the focused result', async ({ page }, info) => {
  await page.emulateMedia({ colorScheme: info.project.name === 'desktop' ? 'dark' : 'light' });
  await page.goto('./');
  const search = page.getByRole('searchbox', { name: '搜索全部主题' });
  await search.fill('Muse Video 2');
  const hit = page.locator('#hit-ai-events-meta-muse-video-image-2');
  await expect(hit).toBeVisible();
  await hit.click();
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Muse Image 2');
  await expect(page.locator('main')).toContainText('muse-video-2.0');
  await expect(page.locator('main')).toContainText('零数据保留');
  await expect(page.locator('#sources a[href="https://dev.meta.ai/docs/muse-video"]').first()).toBeVisible();
  await page.evaluate(() => document.fonts.ready);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  await page.screenshot({ path: info.outputPath('muse2-detail.png'), animations: 'disabled' });
  await page.getByRole('link', { name: '返回搜索结果', exact: true }).click();
  await expect(search).toHaveValue('Muse Video 2');
  await expect(hit).toBeFocused();
});
