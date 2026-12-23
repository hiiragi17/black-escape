import { test, expect } from '@playwright/test';
import { endings } from '@/data/endings';

/**
 * トップページの表示テスト
 */

for (const [name, width, height] of [['スマホ', 375, 667], ['小さいスマホ', 320, 568], ['PC', 1280, 720]] as const) {
  for (const path of ['/', '/?ending=punch_boss']) {
    test(`${name}（${path}）で、スクロールせずにゲームを始められる`, async ({ page }) => {
      await page.setViewportSize({ width, height });
      await page.goto(path);
      await expect(page.getByRole('link', { name: 'ゲームスタート' })).toBeInViewport({ ratio: 1 });
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth
      );
      expect(overflow).toBe(0);
    });
  }
}

test('シェアから来た人に、そのエンドのお知らせが出る', async ({ page }) => {
  await page.goto('/?ending=punch_boss');
  await expect(page.getByText(endings['punch_boss'].shareMessage.title)).toBeVisible();
});
