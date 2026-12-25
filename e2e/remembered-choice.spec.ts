import { test, expect, type Page } from '@playwright/test';
import { storyData } from '@/data/story';
import { shown } from './utils/shown';

/**
 * 前に通った場面によって、選択肢と結末の文が変わることのテスト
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
  ['通っていれば', ['start', 'union_senmu_listens'], 'union_ready_paper'],
  ['通っていなければ', ['start'], 'demand_overtime_pay'],
] as const) {
  test(`同じ選択肢でも、${label} ${next} に進む`, async ({ page }) => {
    await continueFrom(page, [...before, 'union_day_before']);
    await choice(page, 'こちらも弁護士に見せてから、返事をする').click({ timeout: 15000 });
    await expect(page.locator('main p').first()).toHaveText(shown(storyData[next].text), { timeout: 15000 });
  });
}

test('通ってきた場面の文が、上から順に3つまで結末に出る', async ({ page }) => {
  const { lines } = storyData['company_wide_union'].traces!;
  const passed = lines.map((line) => line.ifPassed);
  const body = page.locator('main p').first();

  await continueFrom(page, ['start', ...passed.reverse(), 'company_wide_union']);
  await expect(body).toContainText('「海でも行くか。三人で」', { timeout: 15000 });
  await expect(body).toContainText(shown(lines.slice(0, 3).map((line) => line.text).join('\n\n')));
  await expect(body).not.toContainText(lines[3].text);
  await expect(body).not.toContainText('通ってきた道');
});

test('通っていない場面の文は、結末に出ない', async ({ page }) => {
  const { lines } = storyData['company_wide_union'].traces!;
  await continueFrom(page, ['start', 'management_resistance', 'company_wide_union']);
  const body = page.locator('main p').first();
  await expect(body).toContainText('「海でも行くか。三人で」', { timeout: 15000 });
  for (const line of lines) {
    if (line.ifPassed === 'management_resistance') await expect(body).toContainText(line.text);
    else await expect(body).not.toContainText(line.text);
  }
});

for (const [label, before, came] of [
  ['後輩に本音を話したとき', ['listen_silently_to_lecture', 'tell_junior_the_truth'], 'tell_junior_the_truth'],
  ['黙って帰ったとき', ['listen_silently_to_lecture'], 'listen_silently_to_lecture'],
  ['ほかに当てはまらないとき', [], undefined],
] as const) {
  test(`来た道に合わせた文は、当てはまるものが1つだけ出る（${label}）`, async ({ page }) => {
    const { lines } = storyData['job_hunt_start'].arrival!;
    await continueFrom(page, ['start', ...before, 'job_hunt_start']);
    const body = page.locator('main p').first();
    await expect(choice(page, storyData['job_hunt_start'].choices[0].text)).toBeVisible({ timeout: 15000 });
    for (const line of lines) {
      if (line.ifPassed === came) await expect(body).toContainText(shown(line.text));
      else await expect(body).not.toContainText(shown(line.text));
    }
    await expect(body).not.toContainText('来た道');
  });
}
