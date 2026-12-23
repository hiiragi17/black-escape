import { test, expect, type Page } from '@playwright/test';
import { storyData } from '@/data/story';

/**
 * 前に通った場面によって選択肢が変わることのテスト
 */

const NOTEBOOK = '「人事部長の言葉も、ここにあります」と、手帳を開く';
const choice = (page: Page, text: string) => page.getByRole('button', { name: text });

/** 途中経過を保存した状態から始める。path は通った場面の順 */
async function continueFrom(page: Page, path: string[]) {
  await page.addInitScript((saved) => {
    if (!localStorage.getItem('progress')) localStorage.setItem('progress', saved);
  }, JSON.stringify(path));
  await page.goto('/novel');
}

test('通った場面によって、選択肢が増える', async ({ page }) => {
  await continueFrom(page, ['start', 'union_future_talk', 'cut_executive_pay']);
  await choice(page, storyData['cut_executive_pay'].choices[0].text).click({ timeout: 15000 });
  await expect(choice(page, NOTEBOOK)).toBeVisible({ timeout: 15000 });

  // 読み込み直しても、1つ前に戻っても、覚えている
  await page.reload();
  await choice(page, NOTEBOOK).click({ timeout: 15000 });
  await page.getByRole('button', { name: '1つ前に戻る' }).click({ timeout: 15000 });
  await expect(choice(page, NOTEBOOK)).toBeVisible({ timeout: 15000 });
});

test('通っていなければ、増える選択肢は出ない', async ({ page }) => {
  await continueFrom(page, ['start', 'cut_executive_pay', 'recording_evidence_timing']);
  await expect(choice(page, storyData['recording_evidence_timing'].choices[0].text)).toBeVisible({ timeout: 15000 });
  await expect(choice(page, NOTEBOOK)).toHaveCount(0);
});

for (const [label, before, next] of [
  ['通っていれば', ['start', 'union_failed_bluff'], 'union_junior_hides'],
  ['通っていなければ', ['start'], 'company_divide_strategy'],
] as const) {
  test(`同じ選択肢でも、${label} ${next} に進む`, async ({ page }) => {
    await continueFrom(page, [...before, 'first_negotiation_tactics']);
    await choice(page, '「赤字だと分かる資料を見せてください」').click({ timeout: 15000 });
    await expect(page.locator('main p').first()).toHaveText(storyData[next].text, { timeout: 15000 });
  });
}
