import { test, expect } from '@playwright/test';

test('home searches the library on demand, restores the selected hit, and opens years', async ({ page }) => {
  const requests: string[] = [];
  page.on('request', req => { if (req.url().includes('library-index.json')) requests.push(req.url()); });
  await page.goto('./');
  const input = page.getByRole('searchbox', {name:'搜索全部主题'});
  await expect(input).toBeVisible();
  expect(requests).toHaveLength(0);
  await input.fill('三体');
  const hit = page.locator('#hit-writers-events-liu-cixin-three-body-1');
  await expect(hit).toBeVisible();
  expect(requests).toHaveLength(1);
  await hit.click();
  const back = page.getByRole('link',{name:'返回搜索结果',exact:true});
  await back.click();
  await expect(hit).toBeFocused();
  await expect(input).toHaveValue('三体');
  await input.fill('前202');
  await expect(page.locator('#found a').first()).toContainText('公元前 202 年');
  await input.press('Enter');
  await expect(page).toHaveURL(/years\/-202\/$/);
});

test('year sampling, compact mode, anchored jumps and article tools', async ({ page }, info) => {
  await page.goto('./');
  await page.locator('[data-year="2008"]').click();
  await expect(page.locator('#sample-2008')).toContainText('Python 3.0');
  await expect(page.locator('#sample-2020')).toBeHidden();
  await page.locator('.topic-card').first().click();
  await page.locator('[data-timeline-ready]').waitFor();
  const toggle = page.getByRole('button',{name:'精简', exact:true});
  await toggle.click();
  await expect(page).toHaveURL(/density=compact/);
  await expect(page.locator('.mobile-event-summary').first()).toBeHidden();
  if (info.project.name === 'desktop') await page.locator('.year-index button').filter({hasText:'2019'}).first().click();
  else await page.getByLabel('跳转年份').selectOption('2019');
  await expect(page.locator('#year-2019')).toBeInViewport();
  const record = page.locator('#event-gpt-2 [data-event-id]');
  await record.click();
  await page.locator('.article-outline summary').click();
  await expect(page.locator('.article-outline a').first()).toBeVisible();
  await page.locator('.article-outline a').first().click();
  await expect(page.locator('.article-outline')).not.toHaveAttribute('open');
  await page.locator('.record-tools a[href="#sources"]').click();
  await expect(page.locator('#sources h2')).toBeInViewport();
  await page.getByRole('link',{name:'返回时间线',exact:true}).click();
  await expect(toggle).toHaveAttribute('aria-pressed','true');
  await expect(record).toBeFocused();
});

test('all main reading surfaces fit narrow, tablet and wide widths',async ({page},info) => {
  for(const path of ['./','ai/','writers/?lines=zi-jin-chen,ma-bo-yong&view=compare','years/2020/','china-history/events/chibi/','about/']) {
    await page.goto(path);
    await page.evaluate(()=>document.fonts.ready);
    for(const width of (info.project.name==='mobile'?[320,375,600,760]:[761,820,936,1024,1280,1440])) {
      await page.setViewportSize({width,height:850});
      const overflow=await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
      expect(overflow,path+' '+width).toBeLessThanOrEqual(1);
    }
  }
});

test('changing density halfway through preserves the first visible record and ordering reveals the new start', async ({page}) => {
  await page.goto('ai/?lines=all&all=1&order=desc');
  await page.locator('[data-timeline-ready]').waitFor();
  await page.getByLabel('跳转年份').selectOption('2020');
  const first = page.locator('#year-2020 [data-event-id]').first();
  await expect(first).toBeInViewport();
  const top = (await first.boundingBox())!.y;
  await page.getByRole('button',{name:'精简',exact:true}).click();
  await expect.poll(async () => Math.abs((await first.boundingBox())!.y - top)).toBeLessThan(5);
  await page.getByLabel('排列顺序').selectOption('asc');
  await expect(page.locator('.chronicle-year').first()).toBeInViewport();
  await expect(page.locator('.chronicle-year').first()).toHaveAttribute('id','year-1943');
});


test('spaced BCE with a keyword finds its event and gets back to the same search result', async ({ page }, info) => {
  await page.goto('./');
  const search = page.getByRole('searchbox', { name: '搜索全部主题' });
  const query = '公元前 202 年 垓下';
  await search.fill(query);
  const hit = page.locator('#hit-china-history-events-gaixia');
  await expect(hit).toBeVisible();
  await page.screenshot({ path: info.outputPath('spaced-bce-search.png') });
  await hit.click();
  await expect(page).toHaveURL(/china-history\/events\/gaixia\//);
  await page.getByRole('link', { name: '返回搜索结果', exact: true }).click();
  await expect(search).toHaveValue(query);
  await expect(hit).toBeFocused();
});
