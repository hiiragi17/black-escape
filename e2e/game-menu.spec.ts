import { test, expect, type Page } from '@playwright/test';
import { storyData } from '@/data/story';
import { shown } from './utils/shown';

/**
 * ゲーム中のメニュー（音量・タイトルへ戻る）のテスト
 */

const start = storyData['start'];
const firstChoice = start.choices[0];
const openMenu = (page: Page) => page.getByRole('button', { name: 'メニュー' }).click();
const menu = (page: Page) => page.getByRole('dialog', { name: 'メニュー' });
// 再生中の曲の音量
const playingVolumes = (page: Page) =>
  page.evaluate(() => (window.audios ?? []).filter((a) => !a.paused).map((a) => a.volume));

declare global {
  interface Window {
    audios?: HTMLMediaElement[];
  }
}

test.beforeEach(async ({ page }) => {
  // Audio は画面に置かれないので、再生したものを覚えておく
  await page.addInitScript(() => {
    const play = HTMLMediaElement.prototype.play;
    HTMLMediaElement.prototype.play = function () {
      (window.audios ??= []).push(this);
      return play.call(this);
    };
  });
});

test('音量とオン・オフが、鳴っている曲にすぐ反映される', async ({ page }) => {
  await page.goto('/novel');
  await openMenu(page);
  await menu(page).getByRole('slider', { name: 'BGMの音量' }).fill('0.2');
  await expect(menu(page).getByText('20%')).toBeVisible();
  await expect.poll(async () => [...new Set(await playingVolumes(page))]).toEqual([0.2]);
  await menu(page).getByRole('switch', { name: 'BGM' }).click();
  await expect.poll(() => playingVolumes(page)).toEqual([]);
});

test('文字速度が、流れている本文に続きから反映される', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('textSpeed', 'slow'));
  await page.goto('/novel');
  const body = page.locator('main p').first();
  await expect(body).toContainText('ここは片田舎');
  await openMenu(page);
  const before = (await body.innerText()).trim().length;
  await menu(page).getByRole('radio', { name: 'はやい' }).check();
  // 最初から流し直さない
  expect((await body.innerText()).trim().length).toBeGreaterThanOrEqual(before);
  await menu(page).getByRole('radio', { name: '一括表示' }).check();
  await expect.poll(async () => (await body.innerText()).trim(), { timeout: 1000 }).toBe(shown(start.text));

  // 選択肢が出た後に変えても、選択肢は消えない
  const choice = page.getByRole('button', { name: firstChoice.text, includeHidden: true });
  await expect(choice).toBeVisible();
  await menu(page).getByRole('radio', { name: 'ゆっくり' }).check();
  expect((await body.innerText()).trim()).toBe(shown(start.text));
  await expect(choice).toBeVisible();
});

test('閉じると、続きから遊べる', async ({ page }) => {
  await page.goto('/novel');
  await expect(page.getByRole('button', { name: firstChoice.text })).toBeVisible({ timeout: 15000 });
  await openMenu(page);
  await menu(page).getByRole('button', { name: 'ゲームに戻る' }).click();
  await expect(menu(page)).toBeHidden();

  // Esc と、枠の外を押すことでも閉じる
  await openMenu(page);
  await page.keyboard.press('Escape');
  await expect(menu(page)).toBeHidden();
  await openMenu(page);
  await page.mouse.click(5, 5);
  await expect(menu(page)).toBeHidden();

  await page.getByRole('button', { name: firstChoice.text }).click();
  await expect(page.getByRole('button', { name: '1つ前に戻る' })).toBeVisible();
});

test('タイトルへ戻っても、途中経過が残る', async ({ page }) => {
  await page.goto('/novel');
  await page.getByRole('button', { name: firstChoice.text }).click({ timeout: 15000 });
  await openMenu(page);
  await expect(menu(page).getByText('途中経過は自動で保存されます')).toBeVisible();
  await menu(page).getByRole('link', { name: 'タイトルへ戻る' }).click();
  await expect(page.getByRole('link', { name: 'つづきから' })).toBeVisible();
});

test.describe('文字送り中', () => {
  for (const width of [320, 360]) test(`幅${width}pxでも上のボタンが押しやすく重ならず、メニューの操作で本文が進まない`, async ({ page }) => {
    await page.setViewportSize({ width, height: 568 });
    await page.addInitScript((path) => {
      localStorage.setItem('textSpeed', 'slow');
      localStorage.setItem('progress', JSON.stringify(path));
    }, ['start', firstChoice.next]);
    await page.goto('/novel');
    const buttons = ['1つ前に戻る', '全文を表示', 'メニュー'].map((name) => page.getByRole('button', { name }));
    let right = 0;
    for (const button of buttons) {
      await expect(button).toBeInViewport({ ratio: 1 });
      const box = (await button.boundingBox())!;
      // 指で押しやすい大きさがあり、文字が折り返していない
      expect(Math.min(box.width, box.height)).toBeGreaterThanOrEqual(44);
      expect(box.height).toBeLessThan(48);
      expect(box.x).toBeGreaterThan(right);
      right = box.x + box.width;
    }

    await openMenu(page);
    await menu(page).getByRole('heading', { name: 'メニュー' }).click();
    await expect(menu(page).getByRole('link', { name: 'タイトルへ戻る' })).toBeInViewport({ ratio: 1 });
    await page.keyboard.press('Escape');
    await expect(buttons[1]).toBeVisible();
  });
});
