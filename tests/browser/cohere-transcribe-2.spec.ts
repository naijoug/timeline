import { test, expect } from '@playwright/test';

const base = (process.env.TIMELINE_BASE_PATH || '').replace(/\/$/, '');
const eventId = 'cohere-transcribe-2-release';
const query = 'Cohere Transcribe 2';
test('speech model detail from the model line preserves filters, focus and back/forward', async ({ page }, info) => {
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
  for (const value of ['14 种', '25 MB', '词级', '说话人区分', '不是普通话']) {
    await expect(main).toContainText(value);
  }
  await expect(main.getByRole('heading', { name: /编辑分析：先验收字幕/ })).toBeVisible();
  await expect(main.locator('a[href="https://huggingface.co/CohereLabs/cohere-transcribe-2.0-nano/tree/main"]').first()).toBeVisible();
  for (const colorScheme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme });
    await expect(page.locator('html')).toHaveAttribute('data-theme', colorScheme);
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: info.outputPath(`transcribe-2-${colorScheme}.png`), fullPage:true, animations:'disabled' });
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
