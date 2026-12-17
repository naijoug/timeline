import { test, expect, type Page } from '@playwright/test';

const writers = 'writers/?lines=zi-jin-chen,ma-bo-yong';
const ready = async (page: Page) => page.locator('[data-timeline-ready="true"]').waitFor();

test('compare, share and return to a writer record without losing the selected year', async ({ page }, info) => {
  await page.goto(writers);
  await ready(page);
  const cards = page.locator('[data-event-id]');
  const original = await cards.count();
  await page.getByRole('button', { name: '同年对读' }).click();
  await expect(page).toHaveURL(/view=compare/);
  await expect(cards).toHaveCount(original);
  const year = page.locator('#year-2020');
  await expect(page.getByLabel('跳转年份').locator('option[value="2020"]')).toContainText('两线均有');
  await page.getByLabel('跳转年份').selectOption('2020');
  await expect(year).toBeInViewport();
  await expect(page).toHaveURL(/#year-2020$/);
  const shared = await page.context().newPage();
  try {
    await shared.goto(page.url());
    await ready(shared);
    await expect(shared.locator('#year-2020')).toBeInViewport();
    await expect(shared.locator('#year-2020 .comparison-column')).toHaveCount(2);
  } finally { await shared.close(); }
  await expect(year.locator('[data-line="zi-jin-chen"]')).toContainText('《低智商犯罪》');
  await expect(year.locator('[data-line="ma-bo-yong"]')).toContainText('《两京十五日》');
  const [first, second] = await year.locator('.comparison-column').evaluateAll(els =>
    els.map(el => el.getBoundingClientRect().toJSON()));
  if (info.project.name === 'desktop') {
    expect(first.right).toBeLessThan(second.left);
    expect(first.top).toBe(second.top);
  } else {
    expect(first.bottom).toBeLessThan(second.top);
  }
  expect(await cards.evaluateAll(links => links.every(link => {
    const card = link.getBoundingClientRect();
    const column = link.closest('.comparison-column')!.getBoundingClientRect();
    return card.left >= column.left - 1 && card.right <= column.right + 1 && card.right <= innerWidth + 1;
  }))).toBe(true);
  await page.screenshot({ path: info.outputPath('writers-2020.png') });
  await year.locator('[data-event-id="ma-bo-yong-two-capitals-fifteen-days"]').click();
  await page.getByRole('link', { name: '返回时间线', exact: true }).click();
  await ready(page);
  await expect(year.locator('[data-event-id="ma-bo-yong-two-capitals-fifteen-days"]')).toBeFocused();
  await expect(page.getByRole('button', { name: '同年对读' })).toHaveAttribute('aria-pressed', 'true');
  await page.getByRole('button', { name: '合并阅读' }).click();
  await expect(page.locator('.chronicle-year')).not.toHaveCount(0);
  await expect(cards).toHaveCount(original);
  await page.goBack();
  await expect(page.locator('.comparison-year')).not.toHaveCount(0);
  await page.goForward();
  await expect(page.locator('.comparison-year')).toHaveCount(0);
});

test('shared link keeps filters and sort order, including an empty side and clipboard fallback', async ({ page }) => {
  await page.goto(writers + '&view=compare&from=2019&to=2024&order=desc&q=低智商犯罪');
  await ready(page);
  await expect(page.locator('#year-2020 [data-line="ma-bo-yong"]')).toContainText('当前筛选下无匹配');
  await page.evaluate(() => Object.defineProperty(navigator, 'clipboard', {
    configurable: true, value: { writeText: async (value: string) => { document.body.dataset.copied = value; } }
  }));
  await page.getByRole('button', { name: '复制链接' }).click();
  await expect(page.getByText('链接已复制', { exact: true })).toBeVisible();
  const link = await page.locator('body').getAttribute('data-copied');
  expect(link).toBe(page.url());
  await page.goto(link!);
  await page.reload();
  await ready(page);
  await expect(page.locator('.comparison-year')).toHaveCount(1);
  await expect(page.locator('.comparison-count')).toHaveText('当前结果没有重合年份');
  await expect(page.getByLabel('排列顺序')).toHaveValue('desc');
  await page.evaluate(() => Object.defineProperty(navigator, 'clipboard', { value: undefined }));
  await page.getByRole('button', { name: '复制链接' }).click();
  await expect(page.getByText('请复制浏览器地址栏中的链接')).toBeVisible();
  await page.getByRole('button', { name: '清除全部', exact: true }).click();
  await expect(page.locator('.comparison-grid').getByText('本年未收录').first()).toBeVisible();
  await page.getByRole('checkbox', { name: '合并刘慈欣作品年谱' }).check();
  await expect(page).not.toHaveURL(/view=compare/);
  await expect(page.getByRole('button', { name: '同年对读' })).toHaveCount(0);
});

test('shared events render once and baseline branches preserve the original comparison', async ({ page }) => {
  await page.goto('ai/?lines=ai-milestones,ai-model-iterations&view=compare&q=GPT-2');
  await ready(page);
  await expect(page.getByLabel('跳转年份').locator('option[value="2019"]')).toContainText('两线均有');
  const gpt = page.locator('[data-event-id="gpt-2"]');
  await expect(gpt).toHaveCount(1);
  await expect(page.locator('.comparison-shared #event-gpt-2')).toBeVisible();
  await gpt.click();
  const links = page.locator('.evolution a');
  await expect(links.filter({ hasText: 'GPT-3' })).toHaveCount(1);
  const next = links.filter({ hasText: '完整权重开放' });
  await expect(next).toHaveAttribute('href', /return=/);
  await next.click();
  await expect(page.locator('.comparison-baseline a')).toHaveAttribute('href', /gpt-2\//);
  await page.getByRole('link', { name: '返回时间线', exact: true }).click();
  await ready(page);
  await expect(gpt).toBeFocused();
  await expect(page).toHaveURL(/view=compare/);
  await page.goto('china-history/?lines=china-through-the-ages,wars-and-turning-points&view=compare');
  await ready(page);
  await expect(page.locator('.comparison-shared #event-chibi')).toHaveCount(1);
});

test.describe('static version navigation', () => {
  test.use({ javaScriptEnabled: false });
  test('Go changes and their baseline are navigable without JavaScript', async ({ page }) => {
    await page.goto('programming-languages/events/go-122-loops/');
    await page.locator('.evolution a').filter({ hasText: 'Go 1.23' }).click();
    await page.getByRole('link', { name: /回看已收录基线：Go 1.22/ }).click();
    await expect(page).toHaveURL(/go-122-loops\/$/);
  });
});

test('mobile record back preserves the comparison without waiting for Header', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  let pauseHeader = false;
  let blocked = 0;
  await page.route(/\/_astro\/Header\.[^/]+\.js$/, route => {
    if (!pauseHeader) return route.continue();
    blocked++;
    return route.abort();
  });

  await page.goto('ai/?lines=ai-milestones,ai-model-iterations&view=compare&q=GPT-2');
  await ready(page);
  const event = page.locator('.comparison-shared #event-gpt-2 [data-event-id="gpt-2"]');
  await event.click();
  const related = page.locator('.evolution a').filter({ hasText: '完整权重开放' });
  await expect(related).toHaveAttribute('href', /return=/);
  pauseHeader = true;
  await related.click();
  await expect.poll(() => blocked).toBeGreaterThan(0);
  const back = page.locator('.mobile-app-back');
  const returnTo = new URL(page.url()).searchParams.get('return')!;
  await expect(back).toHaveAttribute('href', returnTo);

  pauseHeader = false;
  await back.click();
  await ready(page);
  await expect(page).toHaveURL(/view=compare.*#event-gpt-2$/);
  await expect(event).toBeFocused();
});

test('record enhancement retains a safe topic link when return is outside its approved scope', async ({ page, baseURL }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  const topic = new URL('ai/', baseURL).pathname;
  for (const destination of [
    'https://example.invalid/ai/?q=GPT-2',
    new URL('writers/', baseURL).pathname,
    new URL('years/2019/#year-2019', baseURL).pathname,
  ]) {
    await page.goto('ai/events/gpt-2/?' + new URLSearchParams({ return: destination }));
    await expect(page.locator('.article-outline')).toBeAttached();
    await expect(page.locator('.article-outline')).not.toHaveAttribute('hidden', '');
    await expect(page.locator('.mobile-app-back')).toHaveAttribute('href', topic);
    await expect(page.locator('#back-to-timeline')).toHaveAttribute('href', topic);
  }
});
