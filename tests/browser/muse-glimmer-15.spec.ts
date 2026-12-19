import { test, expect } from '@playwright/test';

const base = (process.env.TIMELINE_BASE_PATH || '').replace(/\/$/, '');
test('Muse Glimmer 1.5 distinguishes local weights and hosted API', async ({ page }, info) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  const event = page.locator('[data-event-id="muse-glimmer-15-open-weights"]');
  await page.goto(`${base}/ai/?lines=all&all=1&q=Muse%20Glimmer%201.5`);
  await page.locator('[data-timeline-ready="true"]').waitFor();
  await event.click();
  await expect(page.locator('h1')).toContainText('Muse Glimmer 1.5 开放权重');
  for (const text of ['12 个', '不等于每个推理后端都支持视频', 'Apache 2.0', '不是实测结论', '编辑分析']) {
    await expect(page.locator('main')).toContainText(text);
  }
  await expect(page.locator('#sources a[href="https://research.meta.ai/blog/muse-glimmer-1-5"]')).toBeVisible();
  await expect(page.locator('#further-reading a[href$="github.com/meta-models/muse-inference"]')).toBeVisible();
  await expect(page.locator('#sources a[href="https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B/tree/main"]')).toBeVisible();
  for (const colorScheme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme });
    await expect(page.locator('html')).toHaveAttribute('data-theme', colorScheme);
    await page.evaluate(() => document.fonts.ready);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
    const path = info.outputPath(`glimmer-${colorScheme}.png`);
    await page.screenshot({ path, fullPage: true, animations: 'disabled' });
    await info.attach(`glimmer-${colorScheme}`, { path, contentType: 'image/png' });
  }
  await page.getByRole('link', { name: '返回时间线', exact: true }).click();
  await page.locator('[data-timeline-ready="true"]').waitFor();
  await expect(page.locator('#current-topic-search input[name="q"]')).toHaveValue('Muse Glimmer 1.5');
  await expect(event).toBeFocused();
  expect(errors).toEqual([]);
});
