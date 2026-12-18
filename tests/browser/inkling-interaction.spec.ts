import { test, expect } from '@playwright/test';

const base = (process.env.TIMELINE_BASE_PATH || '').replace(/\/$/, '');
test('Inkling Interaction preview preserves access limits and search return', async ({ page }, info) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  const event = page.locator('[data-event-id="inkling-interaction-preview"]');
  await page.goto(`${base}/ai/?lines=all&all=1&q=Inkling Interaction`);
  await page.locator('[data-timeline-ready="true"]').waitFor();
  await event.click();
  await expect(page.locator('h1')).toContainText('Inkling Interaction 开放限定试用');
  for (const text of ['仅限美国年满 18 岁', '不是公开 API', '每秒 1 帧', '不可导出', '语音到语音指数均为 87', '编辑分析']) {
    await expect(page.locator('main')).toContainText(text);
  }
  await expect(page.locator('#sources a[href="https://thinkingmachines.ai/news/inkling-interaction/"]')).toBeVisible();
  await expect(page.locator('#further-reading a[href$="#see-it-in-action"]')).toBeVisible();
  await expect(page.locator('#sources a[href="https://artificialanalysis.ai/speech-to-speech"]')).toBeVisible();
  for (const colorScheme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme });
    await expect(page.locator('html')).toHaveAttribute('data-theme', colorScheme);
    await page.evaluate(() => document.fonts.ready);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
    const path = info.outputPath(`inkling-${colorScheme}.png`);
    await page.screenshot({ path, fullPage: true, animations: 'disabled' });
    await info.attach(`inkling-${colorScheme}`, { path, contentType: 'image/png' });
  }
  await page.getByRole('link', { name: '返回时间线', exact: true }).click();
  await page.locator('[data-timeline-ready="true"]').waitFor();
  await expect(page.locator('#current-topic-search input[name="q"]')).toHaveValue('Inkling Interaction');
  await expect(event).toBeFocused();
  expect(errors).toEqual([]);
});
