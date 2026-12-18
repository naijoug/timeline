import { test, expect } from '@playwright/test';

const base = (process.env.TIMELINE_BASE_PATH || '').replace(/\/$/, '');
test('DeepSeek 1214 distinguishes stable API aliases and actual weights', async ({ page }, info) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  const event = page.locator('[data-event-id="deepseek-v4-1-flash-1214"]');
  await page.goto(`${base}/ai/?lines=all&all=1&q=DeepSeek-V4.1-Flash-1214`);
  await page.locator('[data-timeline-ready="true"]').waitFor();
  await event.click();
  await expect(page.locator('h1')).toContainText('DeepSeek V4.1 Flash 更新至 1214');
  for (const text of ['48 个 safetensors', '旧模型已退役', 'MIT 许可', '编辑分析']) {
    await expect(page.locator('main')).toContainText(text);
  }
  await expect(page.locator('a[href*="/DeepSeek-V4.1-Flash-1214/tree/main"]').first()).toBeVisible();
  await expect(page.locator('a[href*="/DeepSeek-V4.1-Flash-1214/blob/main/"][href$="/LICENSE"]').first()).toBeVisible();
  for (const colorScheme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme });
    await expect(page.locator('html')).toHaveAttribute('data-theme', colorScheme);
    await page.evaluate(() => document.fonts.ready);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
    const path = info.outputPath(`deepseek1214-${colorScheme}.png`);
    await page.screenshot({ path, fullPage: true, animations: 'disabled' });
    await info.attach(`deepseek1214-${colorScheme}`, { path, contentType: 'image/png' });
  }
  await page.getByRole('link', { name: '返回时间线', exact: true }).click();
  await page.locator('[data-timeline-ready="true"]').waitFor();
  await expect(page.locator('#current-topic-search input[name="q"]')).toHaveValue('DeepSeek-V4.1-Flash-1214');
  await expect(event).toBeFocused();
  expect(errors).toEqual([]);
});
