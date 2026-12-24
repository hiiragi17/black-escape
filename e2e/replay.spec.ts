import { test, expect, type Page } from '@playwright/test';
import { storyData } from '@/data/story';
import { textFor } from '@/lib/storyChoices';
import { getShortestRoute } from './utils/story-validator';

/**
 * 結末から途中の選択を選び直すことと、読んだ文をすぐに出すことのテスト
 * 「ゆっくり」を選ぶと、E2E 用の高速化が外れて実際の速度で動く
 */

const body = (page: Page) => page.locator('main p').first();
const bodyText = async (page: Page) => (await body(page).innerText()).trim();
const typing = (page: Page) => page.getByRole('button', { name: '全文を表示' });
const choice = (page: Page, text: string) => page.getByRole('button', { name: text, exact: false });
const list = (page: Page) => page.getByRole('dialog', { name: 'どこから選び直しますか？' });

async function open(page: Page, path: string[], speed = 'normal') {
  await page.goto('/settings');
  await page.evaluate(
    ([progress, textSpeed]) => {
      localStorage.setItem('progress', progress);
      localStorage.setItem('textSpeed', textSpeed);
    },
    [JSON.stringify(path), speed]
  );
  await page.goto('/novel');
}

const route = getShortestRoute('punch_boss')!;
const routePath = [...route.map((step) => step.scene), 'punch_boss'];

test('結末から、選んだ場面に戻ってやり直せる', async ({ page }) => {
  await open(page, routePath);
  await page.getByRole('button', { name: '途中から選び直す' }).click({ timeout: 15000 });

  // 通った場面と選んだ答えが、通った順に並ぶ。結末そのものは出ない
  await expect(list(page).getByRole('listitem')).toHaveCount(route.length);
  for (const [i, step] of route.entries()) {
    const item = list(page).getByRole('listitem').nth(i);
    await expect(item).toContainText(storyData[step.scene].title!);
    await expect(item).toContainText(step.choiceText);
  }

  const at = 1;
  await list(page).getByRole('listitem').nth(at).getByRole('button').click();
  await expect(list(page)).toBeHidden();
  await expect(choice(page, route[at].choiceText)).toBeVisible({ timeout: 15000 });

  // それより後に通った場面は、通っていないことになる
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem('progress')!))).toEqual(routePath.slice(0, at + 1));
  await page.getByRole('button', { name: '1つ前に戻る' }).click();
  await expect(choice(page, route[0].choiceText)).toBeVisible({ timeout: 15000 });
});

test('選び直しをやめると、結末のまま変わらない', async ({ page }) => {
  await open(page, routePath);
  const replay = page.getByRole('button', { name: '途中から選び直す' });
  for (const close of [
    () => list(page).getByRole('button', { name: '閉じる' }).click(),
    () => page.keyboard.press('Escape'),
    () => page.mouse.click(5, 5),
  ]) {
    await replay.click({ timeout: 15000 });
    await expect(list(page)).toBeVisible();
    await close();
    await expect(list(page)).toBeHidden();
  }
  await expect(replay).toBeVisible();
});

test('小さいスマホで長い道を通っても、一覧の最後の場面まで選べる', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  const long = Object.keys(storyData).filter((id) => id !== 'start' && storyData[id].choices.length > 0).slice(0, 30);
  await open(page, ['start', ...long, 'punch_boss']);
  await page.getByRole('button', { name: '途中から選び直す' }).click({ timeout: 15000 });
  await expect(list(page).getByRole('button', { name: '閉じる' })).toBeInViewport({ ratio: 1 });
  const last = list(page).getByRole('listitem').last();
  await last.scrollIntoViewIfNeeded();
  await expect(last).toBeInViewport({ ratio: 1 });
  await expect(list(page).getByRole('button', { name: '閉じる' })).toBeInViewport({ ratio: 1 });
});

test('最後まで読んだ文は、次からは文字送りをしない', async ({ page }) => {
  await open(page, ['start'], 'slow');
  await expect(body(page)).toContainText('ここは');
  expect((await bodyText(page)).length).toBeLessThan(storyData['start'].text.length / 2);

  // 途中でやめた文は、読んだことにしない
  await page.reload();
  await expect(body(page)).toContainText('ここは');
  await expect(typing(page)).toBeVisible();

  await typing(page).click();
  await expect(choice(page, storyData['start'].choices[0].text)).toBeVisible({ timeout: 2000 });
  await page.reload();
  await expect.poll(() => bodyText(page), { timeout: 1500 }).toBe(storyData['start'].text);
  await expect(typing(page)).toBeHidden();
  await expect(choice(page, storyData['start'].choices[0].text)).toBeInViewport({ timeout: 1500 });
});

test('同じ場面でも、来た道で文が変わったら文字送りをする', async ({ page }) => {
  const id = 'first_interview';
  const [one, other] = [
    ['start', 'leave_half_day', id],
    ['start', 'agent_waiting', id],
  ];
  expect(textFor(id, one)).not.toBe(textFor(id, other));

  await open(page, one, 'slow');
  await typing(page).click({ timeout: 15000 });
  await expect(choice(page, storyData[id].choices[0].text)).toBeVisible({ timeout: 2000 });
  await open(page, other, 'slow');
  await expect(body(page)).toContainText('平日の昼間に');
  await expect(typing(page)).toBeVisible();
  await open(page, one, 'slow');
  await expect.poll(() => bodyText(page), { timeout: 1500 }).toBe(textFor(id, one));
});

for (const saved of ['{broken', '{"a":1}', '[1,null]']) {
  test(`読んだ文の保存（${saved}）が壊れていても遊べる`, async ({ page }) => {
    await page.addInitScript((value) => localStorage.setItem('readTexts', value), saved);
    await page.goto('/novel');
    await expect(choice(page, storyData['start'].choices[0].text)).toBeVisible({ timeout: 15000 });
  });
}
