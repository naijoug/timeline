import { expect, test } from '@playwright/test';
import { astra63Events, astra63Sources } from '../../src/topics/ai/astra63-release';
import { eventHref } from '../../src/topics/ai/entities';

const base = (process.env.TIMELINE_BASE_PATH || '').replace(/\/$/, '');
const event = astra63Events[0];
const url = base + eventHref(event);

test('Astra 6.3: the release and beta remain distinct in both themes', async ({ page }, info) => {
  await page.goto(url);
  for (const colorScheme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme });
    await expect(page.locator('html')).toHaveAttribute('data-theme', colorScheme);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(event.title);
    await expect(page.locator('.full-event-meta')).toContainText('API 开放');
    await expect(page.locator('.article-body')).toContainText('持续推理 beta');
    await expect(page.locator('.article-body')).toContainText('不是实时语音对话');
    await expect(page.getByRole('heading', { name: '从可验收的小任务开始 · 编辑解读' })).toBeVisible();
    for (const source of astra63Sources) {
      await expect(page.locator('#sources .source-item').filter({ hasText: source.title })).toHaveAttribute('href', source.url);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: info.outputPath(colorScheme + '.png'), fullPage: true, animations: 'disabled' });
  }
});

test('Astra 6.3: mainline search opens the canonical detail and returns', async ({ page }, info) => {
  await page.goto(base + '/ai/');
  await expect(page.locator('[data-timeline-ready="true"]')).toBeVisible();
  if (info.project.name === 'mobile') await page.getByRole('button', { name: '搜索当前主题', exact: true }).click();
  const search = page.getByRole('textbox', { name: '搜索事件、对象或关键词', exact: true });
  await search.fill('GPT-6.3 Astra');
  await search.press('Enter');
  await expect(page).toHaveURL(current => current.searchParams.get('q') === 'GPT-6.3 Astra');
  const result = page.locator(`a[data-event-id="${event.id}"]`);
  await expect(result).toBeVisible();
  await result.click();
  await expect(page).toHaveURL(new RegExp(url + '(?:[?#].*)?$'));
  await page.getByRole('link', { name: '返回时间线', exact: true }).click();
  await expect(page).toHaveURL(current => current.hash === '#event-' + event.id && current.searchParams.get('q') === 'GPT-6.3 Astra');
  await expect(result).toBeFocused();
});
