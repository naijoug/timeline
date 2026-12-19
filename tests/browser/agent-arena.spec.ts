import { test, expect } from '@playwright/test';

const prefix = (process.env.TIMELINE_BASE_PATH || '').replace(/\/$/, '');
const line = 'all';
const id = 'agent-arena-research-data-release';
const detail = prefix + '/ai/events/' + id + '/';

test('Agent Arena evidence, licensing and research search survive one round trip', async ({ page }, info) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(prefix + '/ai/?lines=' + line + '&all=1&lane=methods');
  await expect(page.locator('[data-timeline-ready=true]')).toBeVisible();
  if (info.project.name === 'mobile') await page.getByRole('button', { name: '搜索当前主题', exact: true }).click();
  const search = page.getByRole('textbox', { name: '搜索事件、对象或关键词', exact: true });
  await search.fill('Agent Arena');
  await search.press('Enter');
  const card = page.locator('a[data-event-id="' + id + '"]');
  await expect(card).toBeVisible();
  const lineUrl = new URL(page.url());
  expect(lineUrl.searchParams.get('lines')).toBe(line);
  expect(lineUrl.searchParams.get('q')).toBe('Agent Arena');
  lineUrl.hash = 'event-' + id;
  await card.click();
  await expect(page).toHaveURL(url => url.pathname === detail && url.searchParams.has('return'));
  await expect(page.getByRole('heading', { level: 1 })).toContainText('10,000 场会话');
  await expect(page.locator('.article-body')).toContainText('300 个案例');
  await expect(page.locator('.article-body')).toContainText('不能除以 10,000');
  await expect(page.locator('.article-body')).toContainText('模型输出遵循各提供方条款');
  for (const url of [
    'https://arena.ai/blog/agent-arena-paper',
    'https://arxiv.org/html/2612.27331v1',
    'https://huggingface.co/datasets/lmarena-ai/agent-arena-10k#license',
  ]) await expect(page.locator('#sources a[href="' + url + '"]')).toBeVisible();
  await expect(page.locator('#further-reading a[href$="/examples/agent_arena.ipynb"]')).toBeVisible();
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
