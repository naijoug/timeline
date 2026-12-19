import { test, expect } from '@playwright/test';

test('Seedance delivery scopes are visible after searching and returning', async ({ page }, info) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('./');
  const search = page.getByRole('searchbox', { name: '搜索全部主题' });
  await search.fill('Seedance 2.6');
  const hit = page.locator('#hit-ai-events-seedance-26-ark-release');
  await expect(hit).toBeVisible();
  await hit.click();
  await expect(page).toHaveURL(/\/ai\/events\/seedance-26-ark-release\//);
  await expect(page.getByRole('heading', { level: 1 })).toContainText('标准版接入火山方舟 API');
  for (const phrase of ['doubao-seedance-2-6-261215', '仍待开放', '不是开放权重', '编辑分析']) {
    await expect(page.locator('main')).toContainText(phrase);
  }
  await expect(page.locator('#sources a[href*="create-video-generation-task-api"]').first()).toBeVisible();
  await expect(page.locator('#further-reading a[href$="/seedance/seedance-2-6"]')).toBeVisible();
  for (const colorScheme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme });
    await expect(page.locator('html')).toHaveAttribute('data-theme', colorScheme);
    await page.evaluate(() => document.fonts.ready);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
    const path = info.outputPath(`seedance26-${colorScheme}.png`);
    await page.screenshot({ path, fullPage: true, animations: 'disabled' });
    await info.attach(colorScheme, { path, contentType: 'image/png' });
  }
  await page.getByRole('link', { name: '返回搜索结果', exact: true }).click();
  await expect(search).toHaveValue('Seedance 2.6');
  await expect(hit).toBeFocused();
  expect(errors).toEqual([]);
});
