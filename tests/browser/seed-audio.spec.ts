import { expect, test } from '@playwright/test';

const base = (process.env.TIMELINE_BASE_PATH || '').replace(/\/$/, '');
const canonical = `${base}/ai/models/seed-audio/seed-audio-1-5-release/`;

test('Seed Audio stays on the mainline and separates announcement and API in the reader', async ({ page }, info) => {
  await page.goto(`${base}/ai/`);
  await page.locator('[data-timeline-ready="true"]').waitFor();
  const entry = page.locator('.chronicle-event-button[data-event-id="seed-audio-1-5-release"]');
  await expect(entry).toHaveCount(1);
  await entry.click();
  expect(new URL(page.url()).pathname).toBe(canonical);
  await expect(page.getByRole('heading', { name: /Seed Audio 1.5：从画面参考到可编辑音轨/ })).toBeVisible();
  await expect(page.getByText('11 月 30 日：厂商能力与示例', { exact: true })).toBeVisible();
  await expect(page.getByText('12 月 2 日：平台接口和模型标识', { exact: true })).toBeVisible();
  await expect(page.getByText(/doubao-seed-audio-1-5-261128.*dola-seed-audio-1-5-261128/).first()).toBeVisible();
  await expect(page.getByRole('link', { name: /Seed Audio 1.5 火山方舟教程/ }).first()).toHaveAttribute('href', /docs\.volcengine\.com/);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1)).toBe(true);
  await page.screenshot({ path: info.outputPath('seed-audio-detail.png'), animations: 'disabled' });
  await page.getByRole('link', { name: '返回时间线', exact: true }).click();
  await page.locator('[data-timeline-ready="true"]').waitFor();
  expect(new URL(page.url()).pathname).toBe(`${base}/ai/`);
  await expect(entry).toHaveCount(1);
});
