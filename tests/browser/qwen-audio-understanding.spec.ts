import { test, expect } from '@playwright/test';
import { qwenAudioEvents, qwenAudioSources } from '../../src/topics/ai/qwen-audio-understanding';

const prefix = (process.env.TIMELINE_BASE_PATH || '').replace(/\/$/, '');
const [event] = qwenAudioEvents;
const detail = `${prefix}/ai/models/qwen/${event.id}/`;

test('Qwen audio: readable regional API boundaries and linked evidence in both themes', async ({ page }, info) => {
  await page.goto(detail);
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  for (const scheme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme: scheme });
    await expect(page.locator('html')).toHaveAttribute('data-theme', scheme);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(event.title);
    await expect(page.locator('.full-event-meta time')).toContainText('2026年12月8日');
    await expect(page.locator('.article-body')).toContainText(event.limitation);
    await expect(page.getByRole('heading', { name: /分开打分 · 编辑解读/ })).toBeVisible();
    for (const source of qwenAudioSources) {
      await expect(page.locator('#sources .source-item').filter({ hasText: source.title })).toHaveAttribute('href', source.url);
    }
    await expect(page.locator('#further-reading')).toContainText('不是第三方评测');
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: info.outputPath(`qwen-audio-${scheme}.png`), fullPage: true, animations: 'disabled' });
  }
  expect(errors).toEqual([]);
});

test('Qwen audio: search, open canonical model detail and return to focused search result', async ({ page }, info) => {
  await page.goto(`${prefix}/ai/timelines/ai-model-iterations/?lines=ai-model-iterations&all=1&lane=models`);
  await expect(page.locator('[data-timeline-ready="true"]')).toBeVisible();
  if (info.project.name === 'mobile') await page.getByRole('button', { name: '搜索当前主题', exact: true }).click();
  const search = page.getByRole('textbox', { name: '搜索事件、对象或关键词', exact: true });
  const query = 'Qwen-Audio-3.1-Understanding';
  await search.fill(query);
  await search.press('Enter');
  await expect(page).toHaveURL(url => url.searchParams.get('q') === query);
  const card = page.locator(`a[data-event-id="${event.id}"]`);
  await expect(card).toBeVisible();
  const target = new URL((await card.getAttribute('href'))!, page.url());
  expect(target.pathname).toEqual(detail);
  const back = new URL(target.searchParams.get('return')!, page.url());
  await card.click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(event.title);
  await page.getByRole('link', { name: '返回时间线', exact: true }).click();
  await expect(page).toHaveURL(back.href);
  await expect(card).toBeFocused();
  await expect(page.locator('#current-topic-search input[name="q"]')).toHaveValue(query);
});
