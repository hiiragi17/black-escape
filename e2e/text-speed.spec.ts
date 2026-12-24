import { test, expect, type Page } from '@playwright/test';
import { storyData } from '@/data/story';
import { shown } from './utils/shown';

/**
 * 文字送りのスキップと文字速度のテスト
 * 「ゆっくり」を選ぶと、E2E 用の高速化が外れて実際の速度で動く
 */

const start = storyData['start'];
const body = (page: Page) => page.locator('main p').first();
const bodyText = async (page: Page) => (await body(page).innerText()).trim();
const skipButton = (page: Page) => page.getByRole('button', { name: '全文を表示' });

async function openWithSpeed(page: Page, speed: string) {
  await page.addInitScript((s) => localStorage.setItem('textSpeed', s), speed);
  await page.goto('/novel');
}

const actions: Array<[string, (page: Page) => Promise<void>]> = [
  ['本文のクリック', (page) => body(page).click()],
  ['Enter キー', (page) => page.keyboard.press('Enter')],
  ['Space キー', (page) => page.keyboard.press('Space')],
  ['「全文を表示」ボタン', (page) => skipButton(page).click()],
];

for (const [name, act] of actions) {
  test(`${name}で全文が表示される`, async ({ page }) => {
    await openWithSpeed(page, 'slow');
    await expect(body(page)).toContainText('ここは片田舎');
    expect((await bodyText(page)).length).toBeLessThan(shown(start.text).length / 2);
    await act(page);
    await expect.poll(() => bodyText(page), { timeout: 1000 }).toBe(shown(start.text));
    await expect(skipButton(page)).toBeHidden();
    await expect(page.getByRole('button', { name: start.choices[0].text })).toBeVisible({ timeout: 2000 });
  });
}

test('選択肢が出る位置を連打しても選択肢は押されない', async ({ page }) => {
  await openWithSpeed(page, 'slow');
  // 先に選択肢の位置を調べてから、読み直して同じ位置を連打する
  await expect(body(page)).toContainText('ここは');
  await page.keyboard.press('Enter');
  const choice = page.getByRole('button', { name: start.choices[1].text });
  await choice.scrollIntoViewIfNeeded();
  const box = (await choice.boundingBox())!;
  // 読んだことのある文は文字送りをしないので、まだ読んでいないことにする
  await page.evaluate(() => localStorage.removeItem('readTexts'));
  await page.reload();
  await expect(body(page)).toContainText('ここは');
  await page.mouse.dblclick(box.x + box.width / 2, box.y + box.height / 2, { delay: 50 });
  await expect(page.getByRole('button', { name: start.choices[0].text })).toBeVisible({ timeout: 2000 });
  expect(await bodyText(page)).toBe(shown(start.text));
});

test('スマホ幅で飛ばしても、読んでいた行が画面に残る', async ({ page }) => {
  // 冒頭の文が画面に収まらない高さにする
  await page.setViewportSize({ width: 375, height: 500 });
  await openWithSpeed(page, 'slow');
  await expect(body(page)).toContainText('ここは');
  await page.keyboard.press('Enter');
  await expect(page.getByText('選択してください')).toBeAttached({ timeout: 2000 });
  // まだ読んでいない冒頭が見えたままで、続きがあることが分かる
  expect(await page.getByTestId('scene-scroller').evaluate((el) => el.scrollTop)).toBeLessThan(10);
  await expect(page.getByRole('button', { name: '続きを見る' })).toBeVisible();
  // 押すたびに1画面分ずつ続きへ進み、最後の選択肢まで届く
  await expect(async () => {
    await page.keyboard.press('Enter');
    await expect(page.getByRole('button', { name: start.choices.at(-1)!.text })).toBeInViewport({ ratio: 1, timeout: 300 });
  }).toPass({ timeout: 5000 });
});

test('設定した文字速度が保存され、ゲームに反映される', async ({ page }) => {
  await page.goto('/settings');
  await page.getByRole('radio', { name: '一括表示' }).check();
  await page.reload();
  await expect(page.getByRole('radio', { name: '一括表示' })).toBeChecked();
  await page.goto('/novel');
  await expect.poll(() => bodyText(page), { timeout: 1500 }).toBe(shown(start.text));
  await expect(skipButton(page)).toBeHidden();
});
