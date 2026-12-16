import { test, expect } from '@playwright/test';

const prefix = (process.env.TIMELINE_BASE_PATH || '').replace(/\/$/, '');
test('LIVoice separates access from release and restores the filtered timeline', async ({ page }, info) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(`${prefix}/ai/?lines=all&all=1&q=LIVoice-Simul`);
  await page.locator('[data-timeline-ready="true"]').waitFor();
  await page.locator('[data-event-id="tencent-livoice-simul-4b"]').click();
  await expect(page.locator('h1')).toContainText('LIVoice-Simul');
  for (const claim of ['十个翻译方向', '不是首段语音延迟', '技术报告入口更新日']) {
    await expect(page.locator('main')).toContainText(claim);
  }
  await expect(page.locator('a[href="https://huggingface.co/tencent/LIVoice-Simul-4B"]').first()).toBeVisible();
  await expect(page.locator('a[href$="/docs/LIVoice-Simul_Technical_Report.pdf"]').first()).toBeVisible();
  for (const colorScheme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme });
    await expect(page.locator('html')).toHaveAttribute('data-theme', colorScheme);
    await page.evaluate(() => document.fonts.ready);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
    const path = info.outputPath(`livoice-${colorScheme}.png`);
    await page.screenshot({ path, fullPage: true, animations: 'disabled' });
    await info.attach(`livoice-${colorScheme}`, { path, contentType: 'image/png' });
  }
  await page.getByRole('link', { name: '返回时间线', exact: true }).click();
  await page.locator('[data-timeline-ready="true"]').waitFor();
  await expect(page.locator('#current-topic-search input[name="q"]')).toHaveValue('LIVoice-Simul');
  await expect(page.locator('[data-event-id="tencent-livoice-simul-4b"]')).toBeFocused();
  expect(errors).toEqual([]);
});
