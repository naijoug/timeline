import { test, expect } from '@playwright/test';

const base = (process.env.TIMELINE_BASE_PATH || '').replace(/\/$/, '');
const eventId = 'ideogram-46-dev-weights';
const query = 'Ideogram 4.6 Dev';
test('image-editing model detail from the model line preserves filters, focus and back/forward', async ({ page }, info) => {
  const errors: string[] = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.goto(`${base}/ai/timelines/ai-model-iterations/?lines=ai-model-iterations&all=1&q=${encodeURIComponent(query)}`);
  const ready = page.locator('[data-timeline-ready="true"]');
  await ready.waitFor();
  const card = page.locator(`[data-event-id="${eventId}"]`);
  await expect(card).toHaveCount(1);
  await card.click();
  await expect(page.locator('h1')).toContainText(query);
  const main = page.locator('main');
  for (const value of ['11 月 19 日', '12 月 9 日', 'BF16', 'Apache 2.0', '100 万美元']) {
    await expect(main).toContainText(value);
  }
  await expect(main.getByRole('heading', { name: /编辑分析：先量同一处改动/ })).toBeVisible();
  await expect(main.locator('a[href="https://huggingface.co/ideogram-ai/Ideogram-4.6-dev/tree/main"]').first()).toBeVisible();
  for (const colorScheme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme });
    await expect(page.locator('html')).toHaveAttribute('data-theme', colorScheme);
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: info.outputPath(`ideogram-46-dev-${colorScheme}.png`), fullPage:true, animations:'disabled' });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
  }
  await page.getByRole('link', { name: '返回时间线', exact: true }).click();
  await expect(page).toHaveURL(url =>
    url.pathname === `${base}/ai/timelines/ai-model-iterations/` &&
    url.searchParams.get('q') === query &&
    url.searchParams.get('lines') === 'ai-model-iterations' &&
    url.searchParams.get('all') === '1' &&
    url.hash === `#event-${eventId}`
  );
  const returnUrl = page.url();
  await ready.waitFor();
  await expect(card).toBeFocused();
  await page.goForward();
  await expect(page.locator('h1')).toContainText(query);
  await page.goBack();
  await expect(page).toHaveURL(returnUrl);
  await ready.waitFor();
  await expect(card).toBeFocused();
  expect(errors).toEqual([]);
});
