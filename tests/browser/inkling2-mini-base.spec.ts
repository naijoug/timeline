import { expect, test } from '@playwright/test';
import { inkling2MiniBaseEvents } from '../../src/topics/ai/inkling2-mini-base';
import { eventHref } from '../../src/topics/ai/entities';

const prefix = (process.env.TIMELINE_BASE_PATH || '').replace(/\/$/, '');
const event = inkling2MiniBaseEvents[0];
test('Inkling Base: editorial distinction and original sources in desktop and mobile reading', async ({ page }, info) => {
  await page.goto(prefix + eventHref(event));
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(event.title);
  const article = page.locator('.article-body');
  await expect(article).toContainText('11月20日发布的是后训练的 Inkling 2 Mini');
  await expect(article).toContainText('不把原始续写接口写成聊天接口');
  await expect(page.locator('#sources a[href*="Inkling-2-Mini-Base/tree/main"]')).toBeVisible();
  for (const colorScheme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme });
    await expect(page.locator('html')).toHaveAttribute('data-theme', colorScheme);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: info.outputPath(colorScheme + '.png'), fullPage: true, animations: 'disabled' });
  }
  await page.getByRole('link', { name: '返回时间线', exact: true }).click();
  await expect(page).toHaveURL(url => url.pathname === prefix + '/ai/');
});
