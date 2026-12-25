import { test, expect, type Page } from '@playwright/test';
import { storyData } from '@/data/story';
import { shown } from './utils/shown';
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
    await playTo(page, 'eat_overtime_bread');
    const { choices } = storyData['eat_overtime_bread'];
    for (const choice of choices) {
      await expect(page.getByRole('button', { name: choice.text })).toBeInViewport({
        ratio: 1,
        timeout: 15000,
      });
    }

    // 上へ戻すと、続きがあることを示すボタンが出る
    expect(await scrollTop(page)).toBeGreaterThan(0);
    await scroller(page).evaluate((el) => { el.scrollTop = 0; });
    const more = page.getByRole('button', { name: /^▼/ });
    await expect(more).toHaveText('▼ 続きを見る');
    // 1画面分ずつ進み、最後まで行くとボタンが消える
    await more.click();
    expect(await scrollTop(page)).toBeGreaterThan(0);
    await expect(async () => {
      if (await more.isVisible()) await more.click();
      await expect(more).toBeHidden({ timeout: 200 });
    }).toPass({ timeout: 5000 });
    await expect(page.getByRole('button', { name: choices.at(-1)!.text })).toBeInViewport({ ratio: 1 });
  });

  test('画面に入らない選択肢の数が分かり、ボタンが選択肢に重ならない', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 500 });
    await page.goto('/novel');
    await expect(page.getByText('選択してください')).toBeAttached({ timeout: 15000 });
    const choices = page.getByTestId('scene-scroller').getByRole('button');
    // 最後の選択肢だけが、下に隠れる位置まで戻す
    await scroller(page).evaluate((el) => {
      el.scrollTop = el.scrollHeight - el.clientHeight - 60;
    });
    const more = page.getByRole('button', { name: /^▼/ });
    await expect(more).toHaveText(/^▼ 選択肢があと\dつ$/);

    const area = (await scroller(page).boundingBox())!;
    expect((await more.boundingBox())!.y).toBeGreaterThanOrEqual(area.y + area.height);
    const hidden = (await choices.all()).map(async (c) => {
      const box = (await c.boundingBox())!;
      return box.y + box.height > area.y + area.height + 2;
    });
    const count = (await Promise.all(hidden)).filter(Boolean).length;
    await expect(more).toHaveText(`▼ 選択肢があと${count}つ`);

    await more.click();
    await expect(more).toBeHidden();
    await expect(choices.last()).toBeInViewport({ ratio: 1 });
  });

  test('読み返している間は自動スクロールで引き戻さない', async ({ page }) => {
    await playTo(page, 'eat_overtime_bread');
    await expect.poll(() => scrollTop(page), { intervals: [20] }).toBeGreaterThan(50);
    await scroller(page).evaluate((el) => { el.scrollTop = 0; });
    await expect(page.getByText('選択してください')).toBeAttached({ timeout: 15000 });
    expect(await scrollTop(page)).toBe(0);
  });

  test('エンド名が画面内に見え、ページ自体はスクロールしない', async ({ page }) => {
    await playTo(page, 'punch_boss');
    await expect(page.getByRole('button', { name: /シェア/ })).toBeInViewport({ ratio: 1, timeout: 15000 });

    await expect(page.getByRole('heading', { name: '衝動的暴行で人生破綻' })).toBeInViewport({ ratio: 1 });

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
  expect(text.trim()).toBe(shown(storyData['start'].text));
});

test('文字送り中もカードの幅が変わらない', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.goto('/novel');
  const width = () => scroller(page).evaluate((el) => el.clientWidth);
  const atStart = await width();
  await playTo(page, 'eat_overtime_bread');
  expect(await width()).toBe(atStart);
});

test('選択肢を続けて2回押しても次のシーンは飛ばされない', async ({ page }) => {
  await page.goto('/novel');
  const next = storyData['start'].choices[0].next;
  // 同じ位置を間を空けずに2回クリックする
  await page.getByRole('button', { name: storyData['start'].choices[0].text }).dblclick({ timeout: 15000 });
  const firstChoice = page.getByRole('button', { name: storyData[next].choices[0].text });
  await expect(firstChoice).toBeVisible({ timeout: 15000 });
  expect((await page.locator('main p').first().innerText()).trim()).toBe(shown(storyData[next].text));
});
