import { test, expect } from '@playwright/test';

const base = (process.env.TIMELINE_BASE_PATH || '').replace(/\/$/, '');
test('Muse Realtime Voice separates session pricing and delegated work', async ({ page }, info) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  const event = page.locator('[data-event-id="meta-muse-realtime-voice"]');
  await page.goto(`${base}/ai/?lines=all&all=1&q=Muse%20Realtime%20Voice`);
  await page.locator('[data-timeline-ready="true"]').waitFor();
  await event.click();
  await expect(page.locator('h1')).toContainText('Muse Realtime Voice');
  for (const text of ['0.02 美元', '1.41 美元/小时', '默认关闭委派', '编辑分析']) {
    await expect(page.locator('main')).toContainText(text);
  }
  await expect(page.locator('a[href="https://dev.meta.ai/docs/muse-realtime-voice"]').first()).toBeVisible();
  await expect(page.locator('a[href="https://artificialanalysis.ai/speech-to-speech"]').first()).toBeVisible();
  for (const colorScheme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme });
    await expect(page.locator('html')).toHaveAttribute('data-theme', colorScheme);
    await page.evaluate(() => document.fonts.ready);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
    const path = info.outputPath(`muse-voice-${colorScheme}.png`);
    await page.screenshot({ path, fullPage: true, animations: 'disabled' });
    await info.attach(`muse-voice-${colorScheme}`, { path, contentType: 'image/png' });
  }
  await page.getByRole('link', { name: '返回时间线', exact: true }).click();
  await page.locator('[data-timeline-ready="true"]').waitFor();
  await expect(page.locator('#current-topic-search input[name="q"]')).toHaveValue('Muse Realtime Voice');
  await expect(event).toBeFocused();
  expect(errors).toEqual([]);
});
