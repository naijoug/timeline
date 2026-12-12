import { test, expect } from '@playwright/test';

test('find a BCE year, check evidence, then return to the same event', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('./');
  await page.locator('.year-invite').click();
  const input = page.getByLabel('查找年份');
  await input.fill('0');
  await input.press('Enter');
  await expect(page.getByRole('status')).toContainText('非零');
  await input.fill('3000');
  await input.press('Enter');
  await expect(page.locator('#year-feedback a')).toHaveCount(1);
  await input.fill('公元前202年');
  await input.press('Enter');
  await expect(page).toHaveURL(/years\/-202\/$/);
  await expect(page.locator('h1')).toHaveText('公元前 202 年');
  await expect(page.locator('.year-relations')).toContainText('楚汉战争决局与刘邦建汉相联系');
  await expect(page.locator('.year-relations a[target="_blank"]')).toHaveCount(2);
  const card = page.locator('#entry-china-history-gaixia');
  await expect(card).toContainText('汉 · 西汉');
  await card.click();
  await expect(page.locator('.record-era')).toContainText('汉 · 西汉');
  const back = page.getByRole('link', {name:'返回时间线', exact:true});
  await expect(back).toHaveAttribute('href', /years\/-202\/#entry-china-history-gaixia/);
  await back.click();
  await expect(card).toBeFocused();
  await expect(card).toBeInViewport();
});

test('all four topics, approximate and continuing events, and a record in a folded group', async ({ page }) => {
  await page.goto('years/2020/');
  await expect(page.locator('.year-section')).toHaveCount(4);
  await page.goto('years/758/');
  await expect(page.locator('.year-event').filter({ hasText:'安史之乱' })).toContainText('跨年持续');
  await page.goto('years/-1600/');
  await expect(page.locator('.year-event').first()).toContainText('约略纪年');
  await page.goto('years/2024/');
  const more = page.locator('#ai .year-more');
  await more.locator('summary').click();
  const entry = more.locator('.year-event').first();
  const destination = new URL((await entry.getAttribute('href'))!, page.url()).searchParams.get('return')!;
  await entry.click();
  const back = page.getByRole('link', {name:'返回时间线', exact:true});
  await expect(back).toHaveAttribute('href', destination);
  await back.click();
  await expect(entry).toBeFocused();
  await expect(entry).toBeInViewport();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
});

test.describe('static pages', () => {
  test.use({javaScriptEnabled:false});
  test('year directory, previous and next year, and event links work without scripts', async ({ page }) => {
    await page.goto('years/');
    await page.locator('.year-examples a[href$="/2020/"]').click();
    await expect(page.locator('.year-section')).toHaveCount(4);
    await page.locator('a[rel="next"]').click();
    await page.locator('a[rel="prev"]').click();
    await expect(page).toHaveURL(/years\/2020\/$/);
    await page.locator('#writers .year-event').first().click();
    await page.locator('.record-year').click();
    await expect(page).toHaveURL(/years\/2020\/$/);
  });
});
