import { test, expect, type Page } from '@playwright/test';
import { storyData } from '@/data/story';

/**
 * 途中経過の自動保存と「1つ前に戻る」のテスト
 */

const start = storyData['start'];
const firstChoice = start.choices[0];
const second = storyData[firstChoice.next];

// 最短でたどり着くエンディングまでの選択肢
const endingRoute = (() => {
  const queue: Array<{ id: string; texts: string[] }> = [{ id: 'start', texts: [] }];
  for (const { id, texts } of queue) {
    if (storyData[id].choices.length === 0) return { id, texts };
    for (const c of storyData[id].choices) queue.push({ id: c.next, texts: [...texts, c.text] });
  }
  throw new Error('エンディングがありません');
})();

const choose = (page: Page, text: string) => page.getByRole('button', { name: text }).click({ timeout: 15000 });
const expectScene = (page: Page, text: string) =>
  expect.poll(async () => (await page.locator('main p').first().innerText()).trim(), { timeout: 10000 }).toBe(text);

test('再読み込みしても、続きのシーンから始まる', async ({ page }) => {
  await page.goto('/novel');
  await choose(page, firstChoice.text);
  await expectScene(page, second.text);
  await page.reload();
  await expectScene(page, second.text);
});

test('トップページから「つづきから」と「はじめから」を選べる', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('link', { name: 'ゲームスタート' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'つづきから' })).toBeHidden();
  await page.goto('/novel');
  await choose(page, firstChoice.text);
  await expectScene(page, second.text);

  await page.goto('/');
  await page.getByRole('link', { name: 'つづきから' }).click();
  await expectScene(page, second.text);

  await page.goto('/');
  await page.getByRole('button', { name: 'はじめから' }).click();
  await page.getByRole('link', { name: '最初から始める' }).click();
  await expectScene(page, start.text);
  await page.goto('/');
  await expect(page.getByRole('link', { name: 'つづきから' })).toBeHidden();
});

test('「はじめから」をやめると、途中経過が残る', async ({ page }) => {
  await page.goto('/novel');
  await choose(page, firstChoice.text);
  await expectScene(page, second.text);

  await page.goto('/');
  const restart = page.getByRole('button', { name: 'はじめから' });
  const dialog = page.getByRole('dialog', { name: '最初から始めますか？' });
  await restart.click();
  await dialog.getByRole('button', { name: 'やめる' }).click();
  await expect(dialog).toBeHidden();

  // キーボードでも、Enter を続けて押しただけでは消えない
  await restart.press('Enter');
  await page.keyboard.press('Enter');
  await expect(dialog).toBeHidden();

  await page.getByRole('link', { name: 'つづきから' }).click();
  await expectScene(page, second.text);
});

test('「はじめから」を新しいタブで開いても、最初から始まる', async ({ page, context }) => {
  await page.goto('/novel');
  await choose(page, firstChoice.text);
  await expectScene(page, second.text);
  await page.goto('/');
  await page.getByRole('button', { name: 'はじめから' }).click();
  const opened = context.waitForEvent('page');
  await page.getByRole('link', { name: '最初から始める' }).click({ button: 'middle' });
  const tab = await opened;
  await expectScene(tab, start.text);

  // 開いたタブで進めたあとの再読み込みでは、最初に戻らない
  await choose(tab, firstChoice.text);
  await expectScene(tab, second.text);
  await tab.reload();
  await expectScene(tab, second.text);
});

test('1つ前のシーンに戻ると、本文と選択肢がすぐに出る', async ({ page }) => {
  await page.goto('/novel');
  const back = page.getByRole('button', { name: '1つ前に戻る' });
  await expect(page.getByRole('button', { name: firstChoice.text })).toBeVisible({ timeout: 15000 });
  await expect(back).toBeHidden();

  await choose(page, firstChoice.text);
  await back.click();
  await expect(page.getByRole('button', { name: '全文を表示' })).toBeHidden();
  await expectScene(page, start.text);
  await expect(page.getByRole('button', { name: firstChoice.text })).toBeInViewport({ timeout: 1500 });
  await expect(back).toBeHidden();
});

test('エンディングから1つ前の選択に戻れる', async ({ page }) => {
  await page.goto('/novel');
  for (const text of endingRoute.texts) await choose(page, text);
  const back = page.getByRole('button', { name: '1つ前の選択に戻る' });
  await expect(back).toBeVisible({ timeout: 15000 });

  // 終えたゲームは「つづきから」に出さない
  await page.goto('/');
  await expect(page.getByRole('link', { name: 'ゲームスタート' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'つづきから' })).toBeHidden();

  await page.goto('/novel');
  await back.click({ timeout: 15000 });
  await expect(page.getByRole('button', { name: endingRoute.texts.at(-1)! })).toBeVisible();
});

for (const saved of ['["start","no_such_scene"]', '["start","toString"]', '[]', '{broken']) {
  test(`読めない保存（${saved}）があっても、最初から始まる`, async ({ page }) => {
    await page.addInitScript((value) => localStorage.setItem('progress', value), saved);
    await page.goto('/novel');
    await expectScene(page, start.text);
  });
}

test('小さいスマホで途中経過があっても、トップページのボタンが画面に収まる', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.addInitScript((value) => localStorage.setItem('progress', value), JSON.stringify(['start', firstChoice.next]));
  await page.goto('/?ending=punch_boss');
  await expect(page.getByRole('link', { name: 'つづきから' })).toBeInViewport({ ratio: 1 });
  await expect(page.getByRole('button', { name: 'はじめから' })).toBeInViewport({ ratio: 1 });
});
