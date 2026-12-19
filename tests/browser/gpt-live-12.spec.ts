import { test, expect } from '@playwright/test';

const base = (process.env.TIMELINE_BASE_PATH || '').replace(/\/$/, '');
test('GPT-Live-1.2 release preserves access limits and search return', async ({ page }, info) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  const event = page.locator('[data-event-id="gpt-live-12-release"]');
  await page.goto(`${base}/ai/?lines=all&all=1&q=GPT-Live-1.2`);
  await page.locator('[data-timeline-ready="true"]').waitFor();
  await event.click();
  await expect(page.locator('h1')).toContainText('GPT-Live-1.2 发布');
  for (const text of ['Quip', '只发送的视频轨道', '0.07 美元', '后台模型和工具另计', '编辑分析']) {
    await expect(page.locator('main')).toContainText(text);
  }
  await expect(page.locator('#sources a[href="https://openai.com/index/introducing-gpt-live-1-2/"]')).toBeVisible();
  await expect(page.locator('#further-reading a[href$="/introducing-gpt-live-1-2/#show-chatgpt-what-you-see"]')).toBeVisible();
  await expect(page.locator('#sources a[href="https://developers.openai.com/api/docs/models/gpt-live-1.2"]')).toBeVisible();
  for (const colorScheme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme });
    await expect(page.locator('html')).toHaveAttribute('data-theme', colorScheme);
    await page.evaluate(() => document.fonts.ready);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
    const path = info.outputPath(`live-${colorScheme}.png`);
    await page.screenshot({ path, fullPage: true, animations: 'disabled' });
    await info.attach(`live-${colorScheme}`, { path, contentType: 'image/png' });
  }
  await page.getByRole('link', { name: '返回时间线', exact: true }).click();
  await page.locator('[data-timeline-ready="true"]').waitFor();
  await expect(page.locator('#current-topic-search input[name="q"]')).toHaveValue('GPT-Live-1.2');
  await expect(event).toBeFocused();
  expect(errors).toEqual([]);
});
