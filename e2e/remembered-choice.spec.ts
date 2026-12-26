import { test, expect, type Page } from '@playwright/test';
import { storyData } from '@/data/story';
import { shown } from './utils/shown';

/**
 * 前に通った場面によって、結末の文が変わることのテスト
 */


/** 途中経過を保存した状態から始める。path は通った場面の順 */
async function continueFrom(page: Page, path: string[]) {
  await page.addInitScript((saved) => {
    if (!localStorage.getItem('progress')) localStorage.setItem('progress', saved);
  }, JSON.stringify(path));
  await page.goto('/novel');
}

test('通ってきた場面の文が、結末に出る', async ({ page }) => {
  const id = 'parting_and_cry_then_jobhunt';
  const [line] = storyData[id].traces!.lines;
  await continueFrom(page, ['start', line.ifPassed, id]);
  const body = page.locator('main p').first();
  await expect(body).toContainText(shown(line.text), { timeout: 15000 });
  await expect(body).not.toContainText('通ってきた道');
});

test('通っていない場面の文は、結末に出ない', async ({ page }) => {
  const id = 'parting_and_cry_then_jobhunt';
  const [line] = storyData[id].traces!.lines;
  await continueFrom(page, ['start', id]);
  const body = page.locator('main p').first();
  await expect(body).toContainText('新しい人生の始まりだ。', { timeout: 15000 });
  await expect(body).not.toContainText(shown(line.text));
  await expect(body).not.toContainText('通ってきた道');
});

for (const [label, before, came] of [
  ['労働審判から来たとき', ['company_initial_response', 'labor_tribunal'], 'labor_tribunal'],
  ['会社の言い分から来たとき', ['company_initial_response'], 'company_initial_response'],
  ['ほかに当てはまらないとき', [], undefined],
] as const) {
  test(`来た道に合わせた文は、当てはまるものが1つだけ出る（${label}）`, async ({ page }) => {
    const { lines } = storyData['quick_low_settlement'].arrival!;
    await continueFrom(page, ['start', ...before, 'quick_low_settlement']);
    const body = page.locator('main p').first();
    const shownLine = lines.find((line) => line.ifPassed === came)!;
    await expect(body).toContainText(shown(shownLine.text), { timeout: 15000 });
    for (const line of lines) {
      if (line.ifPassed === came) await expect(body).toContainText(shown(line.text));
      else await expect(body).not.toContainText(shown(line.text));
    }
    await expect(body).not.toContainText('来た道');
  });
}

test('ヒントの出る失敗をすると、次からは当たりの選択肢に入れ替わる', async ({ page }) => {
  const scene = 'company_initial_response';
  const { choices } = storyData[scene];
  const decoy = choices.find((c) => c.beforeHint)!;
  const answer = choices.find((c) => c.next === 'negotiation_pressure_tactics')!;
  const button = (text: string) => page.getByRole('button', { name: text });

  await continueFrom(page, ['start', scene]);
  await expect(button(decoy.text)).toBeVisible({ timeout: 15000 });
  await expect(button(answer.text)).toHaveCount(0);

  await button(decoy.text).click();
  await expect(page.locator('main p').first()).toContainText('黙って直して返してやればよかった', { timeout: 15000 });

  await button('さっきの場面からやり直す').click();
  await expect(button(answer.text)).toBeVisible({ timeout: 15000 });
  await expect(button(decoy.text)).toHaveCount(0);
});

for (const [label, path, count] of [
  ['弁護士ルートの失敗には出す', ['lawyer_initial_consultation', 'quick_low_settlement'], 1],
  ['弁護士ルートのグッドエンドには出さない', ['settlement_agreement_review', 'receive_settlement_money'], 0],
  ['ほかのルートの失敗には出さない', ['mental_breakdown'], 0],
] as const) {
  test(`場面からのやり直しは、${label}`, async ({ page }) => {
    await continueFrom(page, ['start', ...path]);
    await expect(page.getByRole('button', { name: 'もう一度最初から' })).toBeVisible({ timeout: 15000 });
    await expect(page.getByRole('button', { name: 'さっきの場面からやり直す' })).toHaveCount(count);
  });
}
