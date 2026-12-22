import { test, expect, type Page } from '@playwright/test';
import { storyData } from '@/data/story';
import { getShortestRoute } from './utils/story-validator';

/**
 * 本文が画面に収まらないときの読みやすさのテスト
 */

// 指定したシーンまで最短ルートで進める
async function playTo(page: Page, target: string) {
  await page.goto('/novel');
  for (const step of getShortestRoute(target)!) {
    await page.getByRole('button', { name: step.choiceText }).click({ timeout: 15000 });
  }
}

const scroller = (page: Page) => page.getByTestId('scene-scroller');
const scrollTop = (page: Page) => scroller(page).evaluate((el) => el.scrollTop);

test.describe('本文の表示（スマホ幅）', () => {
  test.use({ viewport: { width: 375, height: 667 } });

  test('長い本文でも末尾と選択肢が画面内に見え、読み返せる', async ({ page }) => {
    await playTo(page, 'refuse_boss_task');
    const { choices } = storyData['refuse_boss_task'];
    for (const choice of choices) {
      await expect(page.getByRole('button', { name: choice.text })).toBeInViewport({
        ratio: 1,
        timeout: 15000,
      });
    }

    // 上へ戻すと、続きがあることを示すボタンが出る
    expect(await scrollTop(page)).toBeGreaterThan(0);
    await scroller(page).evaluate((el) => { el.scrollTop = 0; });
    const more = page.getByRole('button', { name: '続きを見る' });
    await expect(more).toBeVisible();
    // 1画面分ずつ進み、最後まで行くとボタンが消える
    await more.click();
    expect(await scrollTop(page)).toBeGreaterThan(0);
    await expect(async () => {
      if (await more.isVisible()) await more.click();
      await expect(more).toBeHidden({ timeout: 200 });
    }).toPass({ timeout: 5000 });
    await expect(page.getByRole('button', { name: choices.at(-1)!.text })).toBeInViewport({ ratio: 1 });
  });

  test('読み返している間は自動スクロールで引き戻さない', async ({ page }) => {
    await playTo(page, 'refuse_boss_task');
    await expect.poll(() => scrollTop(page), { intervals: [20] }).toBeGreaterThan(50);
    await scroller(page).evaluate((el) => { el.scrollTop = 0; });
    await expect(page.getByText('選択してください')).toBeAttached({ timeout: 15000 });
    expect(await scrollTop(page)).toBe(0);
  });

  test('エンド名が画面内に見え、ページ自体はスクロールしない', async ({ page }) => {
    await playTo(page, 'punch_boss');
    await expect(page.getByRole('button', { name: /シェア/ })).toBeInViewport({ ratio: 1, timeout: 15000 });

    // 本文の最後の文字（エンド名の行）が画面内にある
    const lastLine = await page.locator('main p').first().evaluate((p) => {
      const range = document.createRange();
      const text = p.firstChild as Text;
      range.setStart(text, text.length - 1);
      range.setEnd(text, text.length);
      const box = p.closest('[data-testid="scene-scroller"]')!.getBoundingClientRect();
      const rect = range.getBoundingClientRect();
      return { char: text.data.at(-1), visible: rect.top >= box.top && rect.bottom <= box.bottom };
    });
    expect(lastLine).toEqual({ char: '】', visible: true });

    const overflow = await page.evaluate(
      () => document.documentElement.scrollHeight - window.innerHeight
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });
});

test('本文の改行が画面でも改行として表示される', async ({ page }) => {
  await page.goto('/novel');
  await expect(page.getByText('選択してください')).toBeVisible({ timeout: 15000 });
  const text = await page.locator('main p').first().innerText();
  expect(text.trim()).toBe(storyData['start'].text);
});

test('文字送り中もカードの幅が変わらない', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.goto('/novel');
  const width = () => scroller(page).evaluate((el) => el.clientWidth);
  const atStart = await width();
  await playTo(page, 'refuse_boss_task');
  expect(await width()).toBe(atStart);
});

test('選択肢を続けて2回押しても次のシーンは飛ばされない', async ({ page }) => {
  await page.goto('/novel');
  const next = storyData['start'].choices[0].next;
  // 同じ位置を間を空けずに2回クリックする
  await page.getByRole('button', { name: storyData['start'].choices[0].text }).dblclick({ timeout: 15000 });
  const firstChoice = page.getByRole('button', { name: storyData[next].choices[0].text });
  await expect(firstChoice).toBeVisible({ timeout: 15000 });
  expect((await page.locator('main p').first().innerText()).trim()).toBe(storyData[next].text);
});
