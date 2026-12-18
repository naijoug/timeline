import { test, expect } from '@playwright/test';

const base = (process.env.TIMELINE_BASE_PATH || '').replace(/\/$/, '');
test('Gemini Helium release preserves access limits and search return', async ({ page }, info) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  const event = page.locator('[data-event-id="gemini-helium-release"]');
  await page.goto(`${base}/ai/?lines=all&all=1&q=Gemini Helium`);
  await page.locator('[data-timeline-ready="true"]').waitFor();
  await event.click();
  await expect(page.locator('h1')).toContainText('Gemini Helium 发布');
  for (const text of ['正式版', '免费用户由系统按需自动选用', '65,536', '隐式缓存', '编辑分析']) {
    await expect(page.locator('main')).toContainText(text);
  }
  await expect(page.locator('#sources a[href="https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/"]')).toBeVisible();
  await expect(page.locator('#further-reading a[href$="/introducing-gemini-helium/"]')).toBeVisible();
  await expect(page.locator('#sources a[href="https://artificialanalysis.ai/models/gemini-helium"]')).toBeVisible();
  for (const colorScheme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme });
    await expect(page.locator('html')).toHaveAttribute('data-theme', colorScheme);
    await page.evaluate(() => document.fonts.ready);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
    const path = info.outputPath(`helium-${colorScheme}.png`);
    await page.screenshot({ path, fullPage: true, animations: 'disabled' });
    await info.attach(`helium-${colorScheme}`, { path, contentType: 'image/png' });
  }
  await page.getByRole('link', { name: '返回时间线', exact: true }).click();
  await page.locator('[data-timeline-ready="true"]').waitFor();
  await expect(page.locator('#current-topic-search input[name="q"]')).toHaveValue('Gemini Helium');
  await expect(event).toBeFocused();
  expect(errors).toEqual([]);
});
