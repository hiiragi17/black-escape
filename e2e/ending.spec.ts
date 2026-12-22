import { test, expect, type Page } from '@playwright/test';
import { endings } from '@/data/endings';
import { storyData } from '@/data/story';

/**
 * エンディング画面（エンド名・もう一度・達成数）のテスト
 */

const total = Object.keys(endings).length;
// 途中経過の保存を使い、そのエンディングを直接開く
async function openEnding(page: Page, id: string, saved: Record<string, string> = {}) {
  await page.goto('/settings');
  await page.evaluate(
    (items) => Object.entries(items).forEach(([key, value]) => localStorage.setItem(key, value)),
    { progress: JSON.stringify(['start', id]), ...saved }
  );
  await page.goto('/novel');
}
const heading = (page: Page) => page.locator('main h2').last();

for (const [id, label] of [
  ['punch_boss', 'バッドエンド'],
  ['company_wide_union', 'グッドエンド'],
] as const) {
  test(`${label}の名前が見出しに出て、本文と重ならない`, async ({ page }) => {
    await openEnding(page, id);
    await expect(page.getByRole('heading', { name: endings[id].name })).toBeVisible({ timeout: 15000 });
    await expect(heading(page)).toContainText(label);
    await expect(page.locator('main p').first()).not.toContainText('【');
  });
}

test('見つけたエンディングの数が増え、同じものは二重に数えない', async ({ page }) => {
  const count = (n: number) => page.getByText(`見つけたエンディング ${n} / ${total}`);
  await openEnding(page, 'punch_boss');
  await expect(count(1)).toBeVisible({ timeout: 15000 });
  await page.reload();
  await expect(count(1)).toBeVisible({ timeout: 15000 });
  await openEnding(page, 'health_breakdown');
  await expect(count(2)).toBeVisible({ timeout: 15000 });
  // なくなったエンディングや壊れた保存は数えない
  await openEnding(page, 'health_breakdown', { seenEndings: '["no_such_ending","toString",1]' });
  await expect(count(1)).toBeVisible({ timeout: 15000 });
  await openEnding(page, 'health_breakdown', { seenEndings: '{broken' });
  await expect(count(1)).toBeVisible({ timeout: 15000 });
});

test('「もう一度最初から」で最初のシーンに戻る', async ({ page }) => {
  await openEnding(page, 'punch_boss');
  await page.getByRole('button', { name: 'もう一度最初から' }).click({ timeout: 15000 });
  await expect(page.getByRole('button', { name: storyData['start'].choices[0].text })).toBeVisible({ timeout: 15000 });
});

test('小さいスマホでも、エンド名からボタンまで1画面に収まる', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  // 名前がいちばん長いエンディング
  const longest = Object.keys(endings).reduce((a, b) => (endings[b].name.length > endings[a].name.length ? b : a));
  await openEnding(page, longest);
  await expect(page.getByRole('link', { name: 'タイトルに戻る' })).toBeInViewport({ ratio: 1, timeout: 15000 });
  await expect(page.getByRole('heading', { name: endings[longest].name })).toBeInViewport({ ratio: 1 });
});
