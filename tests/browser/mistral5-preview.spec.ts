import { test, expect } from '@playwright/test';

const base = (process.env.TIMELINE_BASE_PATH || '').replace(/\/$/, '');
test('Mistral 5 preview distinguishes actual weights, licensing and hosted access', async ({ page }, info) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  const event = page.locator('[data-event-id="mistral-5-flash-nano-preview"]');
  await page.goto(`${base}/ai/?lines=all&all=1&q=NemoChonk`);
  await page.locator('[data-timeline-ready="true"]').waitFor();
  await event.click();
  await expect(page.locator('h1')).toContainText('Mistral 5 Flash 与 Nano 发布预览权重');
  for (const text of ['13 个 Flash', '4 个 Nano', '公开预览', '不是 GA', '0.0125', 'Flash（max）40 分', '编辑分析']) {
    await expect(page.locator('main')).toContainText(text);
  }
  await expect(page.locator('a[href*="/NemoChonk-Flash-422B-A24B-Preview/tree/"]').first()).toBeVisible();
  await expect(page.locator('a[href*="/NemoChonk-Nano-95B-A7B-Preview/blob/"][href$="/LICENSE.md"]').first()).toBeVisible();
  await expect(page.locator('a[href="https://docs.mistral.ai/models/mistral-5-nano"]').first()).toBeVisible();
  for (const colorScheme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme });
    await expect(page.locator('html')).toHaveAttribute('data-theme', colorScheme);
    await page.evaluate(() => document.fonts.ready);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
    const path = info.outputPath(`mistral5-${colorScheme}.png`);
    await page.screenshot({ path, fullPage: true, animations: 'disabled' });
    await info.attach(`mistral5-${colorScheme}`, { path, contentType: 'image/png' });
  }
  await page.getByRole('link', { name: '返回时间线', exact: true }).click();
  await page.locator('[data-timeline-ready="true"]').waitFor();
  await expect(page.locator('#current-topic-search input[name="q"]')).toHaveValue('NemoChonk');
  await expect(event).toBeFocused();
  expect(errors).toEqual([]);
});
