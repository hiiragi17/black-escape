import { test, expect, type Page } from '@playwright/test';
import { storyData } from '@/data/story';
import { textFor } from '@/lib/storyChoices';

/**
 * 読んだ文をすぐに出すことのテスト
 * 「ゆっくり」を選ぶと、E2E 用の高速化が外れて実際の速度で動く
 */

const body = (page: Page) => page.locator('main p').first();
const bodyText = async (page: Page) => (await body(page).innerText()).trim();
const typing = (page: Page) => page.getByRole('button', { name: '全文を表示' });
const choice = (page: Page, text: string) => page.getByRole('button', { name: text, exact: false });

async function open(page: Page, path: string[], speed = 'normal') {
  await page.goto('/settings');
  await page.evaluate(
    ([progress, textSpeed]) => {
      localStorage.setItem('progress', progress);
      localStorage.setItem('textSpeed', textSpeed);
    },
    [JSON.stringify(path), speed]
  );
  await page.goto('/novel');
}

test('最後まで読んだ文は、次からは文字送りをしない', async ({ page }) => {
  await open(page, ['start'], 'slow');
  await expect(body(page)).toContainText('ここは');
  expect((await bodyText(page)).length).toBeLessThan(textFor('start', ['start']).length / 2);

  // 途中でやめた文は、読んだことにしない
  await page.reload();
  await expect(body(page)).toContainText('ここは');
  await expect(typing(page)).toBeVisible();

  await typing(page).click();
  await expect(choice(page, storyData['start'].choices[0].text)).toBeVisible({ timeout: 2000 });
  await page.reload();
  await expect.poll(() => bodyText(page), { timeout: 1500 }).toBe(textFor('start', ['start']));
  await expect(typing(page)).toBeHidden();
  await expect(choice(page, storyData['start'].choices[0].text)).toBeInViewport({ timeout: 1500 });
});

test('同じ場面でも、来た道で文が変わったら文字送りをする', async ({ page }) => {
  const id = 'quick_low_settlement';
  const [one, other] = [
    ['start', 'labor_tribunal', id],
    ['start', 'company_initial_response', id],
  ];
  expect(textFor(id, one)).not.toBe(textFor(id, other));
  const back = page.getByRole('link', { name: 'タイトルに戻る' });
  // エンド名は見出しに出るので、本文からは除く
  const shownText = textFor(id, one).replace(/\n*【[^】]*】\s*$/, '');

  await open(page, one, 'slow');
  await typing(page).click({ timeout: 15000 });
  await expect(back).toBeVisible({ timeout: 2000 });
  await open(page, other, 'slow');
  await expect(body(page)).toContainText(textFor(id, other).slice(0, 3));
  await expect(typing(page)).toBeVisible();
  await open(page, one, 'slow');
  await expect.poll(() => bodyText(page), { timeout: 1500 }).toBe(shownText);
});

for (const saved of ['{broken', '{"a":1}', '[1,null]']) {
  test(`読んだ文の保存（${saved}）が壊れていても遊べる`, async ({ page }) => {
    await page.addInitScript((value) => localStorage.setItem('readTexts', value), saved);
    await page.goto('/novel');
    await expect(choice(page, storyData['start'].choices[0].text)).toBeVisible({ timeout: 15000 });
  });
}
