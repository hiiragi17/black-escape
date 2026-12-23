import { test, expect } from '@playwright/test';

/**
 * 端末の「動きを減らす」設定のテスト
 */

test('「動きを減らす」設定では、ゲーム画面で動き続けるものがない', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('textSpeed', 'slow'));
  // くり返し動き続けるアニメーションの数
  const looping = () =>
    page.evaluate(
      () => document.getAnimations().filter((a) => a.effect?.getTiming().iterations === Infinity).length
    );
  await page.goto('/novel');
  await expect.poll(looping).toBeGreaterThan(0);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  // 文字送りの途中（カーソルが出ている間）でも止まる
  await expect(page.getByRole('button', { name: '全文を表示' })).toBeVisible();
  await expect.poll(looping).toBe(0);
});
