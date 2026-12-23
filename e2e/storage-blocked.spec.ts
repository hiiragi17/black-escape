import { test, expect } from '@playwright/test';
import { getShortestRoute } from './utils/story-validator';

/**
 * 保存（localStorage）を禁止したブラウザでも遊べることのテスト
 */

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', {
      get() {
        throw new DOMException('Access is denied for this document.', 'SecurityError');
      },
    });
  });
});

test('トップページから始めて、エンディングまで遊べる', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('/');
  await page.getByRole('link', { name: 'ゲームスタート' }).click();
  for (const step of getShortestRoute('punch_boss')!) {
    await page.getByRole('button', { name: step.choiceText }).click({ timeout: 15000 });
  }
  await expect(page.getByRole('button', { name: /シェア/ })).toBeVisible({ timeout: 15000 });
  expect(errors).toEqual([]);
});

test('音量を変えると、開いている間は反映される', async ({ page }) => {
  await page.goto('/novel');
  await page.getByRole('button', { name: 'メニュー' }).click();
  await page.getByRole('slider', { name: 'BGMの音量' }).fill('0.2');
  await expect(page.getByText('20%')).toBeVisible();
});

test('途中経過を保存できないことが、メニューで分かる', async ({ page }) => {
  await page.goto('/novel');
  await page.getByRole('button', { name: 'メニュー' }).click();
  await expect(page.getByText('途中経過を保存できません')).toBeVisible();
  await expect(page.getByText('自動で保存されます')).toBeHidden();
});
