import { test, expect } from '@playwright/test';

test('search matches calendar entries, mixed queries and spelling variants', async ({ page }, info) => {
  await page.goto('./');
  const field = page.getByRole('searchbox', { name: '搜索全部主题' });
  await field.fill('2020');
  await expect(page.getByRole('status')).toHaveText('4 个主题 · 9 个事件');
  await expect(page.locator('#found a').first()).toContainText('打开年份页');
  await page.getByRole('button', { name: /显示更多结果/ }).click();
  await expect(page.locator('#found a[id]')).toHaveCount(9);
  await field.fill('三体 2008');
  await expect(page.locator('#found a')).toHaveCount(2);
  await expect(page.locator('#found')).toContainText('《三体》单行本出版');
  await page.screenshot({path:info.outputPath('combined-search.png')});
  await field.fill('GPT4o');
  await expect(page.locator('#found strong').first()).toHaveText('GPT-4o');
  await field.press('Enter');
  await expect(page.locator('h1')).toHaveText('GPT-4o');
  await page.getByRole('link', { name: '返回搜索结果' }).click();
  await expect(page.locator('#hit-ai-events-gpt-4o-api')).toBeFocused();
});

test('applying a range deep in a comparison reveals the first year, cancel keeps the reading position', async ({page}, info) => {
  await page.goto('ai/');
  const model = page.getByRole('checkbox', {name:'合并AI 模型发现与迭代'});
  await expect(model).toBeEnabled();
  if (info.project.name === 'mobile') {
    const expand = page.getByRole('button', { name: /全部 \d+ 条路径/ });
    await expand.click();
    await expect(expand).toHaveCount(0);
    const paths = page.locator('#reading-paths');
    expect(await paths.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
    await page.screenshot({path:info.outputPath('paths.png')});
    await page.getByRole('button', { name: '收起路径' }).click();
  }
  await model.check();
  await page.getByRole('button', {name:'同年对读'}).click();
  await page.getByLabel('跳转年份').selectOption('2019');
  await expect(page.locator('#year-2019')).toBeInViewport();
  const filter = page.getByRole('button', {name:'时间与范围筛选'});
  await filter.click();
  await page.getByRole('button', { name: '关闭筛选，不保存更改' }).click();
  await expect(page.locator('#year-2019')).toBeInViewport();
  await filter.click();
  await page.getByRole('button', {name:'最近 5 年'}).click();
  await page.getByRole('button',{name:/查看 \d+ 个结果/}).click();
  const first = page.locator('.comparison-year').first();
  await expect(first).toBeInViewport();
  await expect(first).toHaveAttribute('id','year-2026');
  await expect(page).not.toHaveURL(/#year-2019/);
  await expect(filter).toBeFocused();
  await expect(page.locator('.timeline-freshness')).toHaveCount(0);
  await page.screenshot({path:info.outputPath('range.png')});
});

test('empty results offer only applicable recovery actions without dropping the query', async ({page}) => {
  await page.goto('ai/?q=GPT-2&from=2022&to=2026&lines=ai-milestones,ai-model-iterations&view=compare');
  await page.locator('[data-timeline-ready]').waitFor();
  await expect(page.getByLabel('跳转年份')).toBeDisabled();
  await page.getByRole('button',{name:/保留关键词，查看/}).click();
  await expect(page.locator('#event-gpt-2')).toBeVisible();
  await expect(page).toHaveURL(/q=GPT-2/);
  await expect(page).toHaveURL(/view=compare/);
  await page.goto('writers/authors/liu-cixin/?q=低智商犯罪');
  await page.getByRole('link',{name:/在整个主题中查看/}).click();
  await expect(page.locator('#event-zi-jin-chen-low-iq-crime')).toBeVisible();
  await page.goto('writers/?q=GPT4o');
  await page.getByRole('link',{name:'在全部主题中搜索'}).click();
  await expect(page.locator('#found strong').first()).toHaveText('GPT-4o');
});
