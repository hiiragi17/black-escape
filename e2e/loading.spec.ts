import { test, expect } from '@playwright/test';
import { storyData } from '@/data/story';

/**
 * ゲームを読み込んでいる間と、読み込めないときの表示のテスト
 */

test('プログラムが届かないときも、状況と読み直す方法が分かる', async ({ page }) => {
  await page.route('**/*.js*', (route) => route.abort());
  await page.goto('/novel?new=1');
  await expect(page.getByRole('status')).toHaveText('読み込んでいます…');
  const reload = page.getByRole('link', { name: 'もう一度読み込む' });
  await expect(reload).toBeHidden();
  await expect(reload).toBeVisible({ timeout: 12000 });

  // 通信が戻ってから押すと、同じ URL から始められる
  await page.unroute('**/*.js*');
  await reload.click();
  await expect(page.getByText(storyData['start'].text.slice(0, 10))).toBeVisible({ timeout: 15000 });
  await expect(page.getByText('読み込んでいます…')).toBeHidden();
});
