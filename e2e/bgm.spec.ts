import { test, expect, type Page } from '@playwright/test';
import { storyData } from '@/data/story';

/**
 * ゲーム画面を直接開いたときの BGM のテスト
 */

declare global {
  interface Window {
    playedAudio?: HTMLMediaElement;
  }
}

test.beforeEach(async ({ page }) => {
  // ヘッドレスのブラウザは自動再生を止めないので、実際のブラウザと同じく、操作するまで再生を断る。
  // Audio は画面に置かれないため、再生しようとしたものも覚えておく
  await page.addInitScript(() => {
    // page.evaluate も操作として数えられるため、navigator.userActivation は使わずに自分で記録する
    let operated = false;
    for (const type of ['pointerup', 'keydown']) {
      window.addEventListener(type, () => { operated = true; }, { capture: true });
    }
    const play = HTMLMediaElement.prototype.play;
    HTMLMediaElement.prototype.play = function () {
      window.playedAudio = this;
      if (!operated) {
        return Promise.reject(new DOMException('操作の前は再生できません', 'NotAllowedError'));
      }
      return play.call(this);
    };
  });
});

const bgm = (page: Page) =>
  page.evaluate(() => {
    const audio = window.playedAudio;
    return audio && !audio.paused ? new URL(audio.src).pathname : null;
  });
const triedToPlay = (page: Page) => page.waitForFunction(() => !!window.playedAudio);
const bodyText = (page: Page) => page.locator('main p').first();

for (const [name, operate] of [
  ['クリック', (page: Page) => bodyText(page).click()],
  ['キー操作', (page: Page) => page.keyboard.press('Enter')],
] as const) {
  test(`直接開いても、最初の${name}で BGM が鳴る`, async ({ page }) => {
    await page.goto('/novel');
    await triedToPlay(page);
    await expect.poll(() => bgm(page)).toBeNull();
    await operate(page);
    await expect.poll(() => bgm(page)).toBe(storyData['start'].bgm);
  });
}

test('BGM をオフにすると、操作しても鳴らない', async ({ page }) => {
  await page.goto('/settings');
  await page.getByRole('switch').click();
  await page.getByRole('link', { name: /戻る/ }).first().click();
  await page.getByRole('link', { name: 'ゲームスタート' }).click();
  await expect(bodyText(page)).not.toBeEmpty();
  await bodyText(page).click();
  await page.waitForTimeout(500);
  expect(await bgm(page)).toBeNull();
});
