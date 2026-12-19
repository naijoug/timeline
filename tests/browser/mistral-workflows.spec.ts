import { test, expect } from '@playwright/test';

const prefix = (process.env.TIMELINE_BASE_PATH || '').replace(/\/$/, '');
const line = 'ai-agent-products';
const id = 'mistral-studio-workflows-ga';
const detail = prefix + '/ai/events/' + id + '/';

test('Workflows GA evidence, pricing and original Agent search survive one round trip', async ({ page }, info) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(prefix + '/ai/timelines/' + line + '/?lines=' + line + '&all=1&lane=methods');
  await expect(page.locator('[data-timeline-ready=true]')).toBeVisible();
  if (info.project.name === 'mobile') await page.getByRole('button', { name: '搜索当前主题', exact: true }).click();
  const search = page.getByRole('textbox', { name: '搜索事件、对象或关键词', exact: true });
  await search.fill('Mistral Studio Workflows');
  await search.press('Enter');
  const card = page.locator('a[data-event-id="' + id + '"]');
  await expect(card).toBeVisible();
  const lineUrl = new URL(page.url());
  expect(lineUrl.searchParams.get('lines')).toBe(line);
  expect(lineUrl.searchParams.get('q')).toBe('Mistral Studio Workflows');
  lineUrl.hash = 'event-' + id;
  await card.click();
  await expect(page).toHaveURL(url => url.pathname === detail && url.searchParams.has('return'));
  await expect(page.getByRole('heading', { level: 1 })).toContainText('正式可用');
  await expect(page.locator('.article-body')).toContainText('2027 年 2 月 1 日');
  await expect(page.locator('.article-body')).toContainText('步骤重试不额外增加执行次数');
  await expect(page.locator('.article-body')).toContainText('不是同日 Mistral 5 预览模型转正');
  for (const url of [
    'https://docs.mistral.ai/resources/release-notes/workflows-ga',
    'https://docs.mistral.ai/admin/billing-usage/studio-pricing',
    'https://docs.mistral.ai/studio/workflows/quickstarts',
  ]) await expect(page.locator('#sources a[href="' + url + '"]')).toBeVisible();
  await expect(page.locator('#further-reading a[href$="/workflows/quickstarts"]')).toBeVisible();
  for (const colorScheme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme });
    await expect(page.locator('html')).toHaveAttribute('data-theme', colorScheme);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
    await page.screenshot({ path: info.outputPath(id + '-' + colorScheme + '.png'), animations: 'disabled' });
  }
  await page.getByRole('link', { name: '返回时间线', exact: true }).click();
  await expect(page).toHaveURL(lineUrl.href);
  await expect(card).toBeFocused();
  expect(errors).toEqual([]);
});
