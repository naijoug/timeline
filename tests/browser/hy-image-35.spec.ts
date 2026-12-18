import { test, expect } from '@playwright/test';

const base = (process.env.TIMELINE_BASE_PATH || '').replace(/\/$/, '');
test('Hy Image 3.5 separates final and preview limits with domestic transparent pricing', async ({ page }, info) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  const event = page.locator('[data-event-id="tencent-hy-image-35-tokenhub"]');
  await page.goto(`${base}/ai/?lines=all&all=1&q=hy-image-v3.5`);
  await page.locator('[data-timeline-ready="true"]').waitFor();
  await event.click();
  await expect(page.locator('h1')).toContainText('Hy Image 3.5');
  for (const text of ['0.20 元', '0.30 元', '不承诺 60 张成品', '编辑分析']) {
    await expect(page.locator('main')).toContainText(text);
  }
  await expect(page.locator('a[href="https://www.tencentcloud.com/document/product/1300/83708"]').first()).toBeVisible();
  await expect(page.locator('a[href="https://cloud.tencent.com/document/product/1823/130055"]').first()).toBeVisible();
  for (const colorScheme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme });
    await expect(page.locator('html')).toHaveAttribute('data-theme', colorScheme);
    await page.evaluate(() => document.fonts.ready);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
    const path = info.outputPath(`hy-image-35-${colorScheme}.png`);
    await page.screenshot({ path, fullPage: true, animations: 'disabled' });
    await info.attach(`hy-image-35-${colorScheme}`, { path, contentType: 'image/png' });
  }
  await page.getByRole('link', { name: '返回时间线', exact: true }).click();
  await page.locator('[data-timeline-ready="true"]').waitFor();
  await expect(page.locator('#current-topic-search input[name="q"]')).toHaveValue('hy-image-v3.5');
  await expect(event).toBeFocused();
  expect(errors).toEqual([]);
});
