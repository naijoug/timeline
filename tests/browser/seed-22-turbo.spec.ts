import { expect, test } from '@playwright/test';

test('Seed 2.2 Turbo opens from search and preserves both Ark IDs and source links', async ({ page }, info) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.emulateMedia({ colorScheme: info.project.name === 'desktop' ? 'dark' : 'light' });
  await page.goto('./');
  const search = page.getByRole('searchbox', { name: '搜索全部主题' });
  await search.fill('Seed 2.2 Turbo');
  const hit = page.locator('#hit-ai-events-doubao-seed-22-turbo-ark');
  await expect(hit).toBeVisible();
  await hit.click();
  await expect(page).toHaveURL(/\/ai\/events\/doubao-seed-22-turbo-ark\//);
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Coze 2.2 Turbo');
  for (const phrase of ['doubao-seed-2-2-turbo-261215', 'coze-2-2-turbo-261215', '不是开放权重', '不是原生音频输出', 'output_config.effort']) {
    await expect(page.locator('main')).toContainText(phrase);
  }
  await expect(page.locator('#sources a[href*="coze-seed-2-2-turbo"]').first()).toBeVisible();
  await page.evaluate(() => document.fonts.ready);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  await page.screenshot({ path: info.outputPath('seed-22-detail.png'), animations: 'disabled' });
  await page.getByRole('link', { name: '返回搜索结果', exact: true }).click();
  await expect(search).toHaveValue('Seed 2.2 Turbo');
  await expect(hit).toBeFocused();
  expect(errors).toEqual([]);
});
