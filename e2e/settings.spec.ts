import { test, expect } from '@playwright/test';

/**
 * 設定画面の表示テスト
 */

test('スマホで開いてすぐ、すべての設定と戻るリンクが見える', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 667 });
  await page.goto('/settings');
  await expect(page.getByRole('link', { name: 'トップページに戻る' })).toBeInViewport({ ratio: 1 });
  await expect(page.getByRole('switch', { name: 'BGM' })).toBeInViewport({ ratio: 1 });
  await expect(page.getByRole('slider', { name: 'BGMの音量' })).toBeInViewport({ ratio: 1 });
  await expect(page.getByRole('radio', { name: '一括表示' })).toBeInViewport({ ratio: 1 });
});

test('BGM をオフにすると音量を動かせなくなる', async ({ page }) => {
  await page.goto('/settings');
  const bgm = page.getByRole('switch', { name: 'BGM' });
  const volume = page.getByRole('slider', { name: 'BGMの音量' });
  await expect(bgm).toBeChecked();
  await expect(volume).toBeEnabled();

  await bgm.click();
  await expect(bgm).not.toBeChecked();
  await expect(volume).toBeDisabled();
});

test('素材提供者の名前とリンクが載っている', async ({ page }) => {
  await page.goto('/settings');
  await expect(page.getByRole('link', { name: 'みんちりえ様' })).toHaveAttribute('href', 'https://min-chi.material.jp/');
  await expect(page.getByRole('link', { name: /H\/MIX GALLERY/ })).toHaveAttribute('href', 'http://www.hmix.net/');
  await expect(page.getByText('秋山裕和様')).toBeVisible();
});
