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
  ['通っていれば', ['start', 'union_failed_bluff'], 'union_junior_hides'],
  ['通っていなければ', ['start'], 'company_divide_strategy'],
] as const) {
  test(`同じ選択肢でも、${label} ${next} に進む`, async ({ page }) => {
    await continueFrom(page, [...before, 'first_negotiation_tactics']);
    await choice(page, '「赤字だと分かる資料を見せてください」').click({ timeout: 15000 });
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

for (const [label, before, shown] of [
  ['引き返したとき', ['job_hunt_together', 'platform_apology', 'junior_still_standing'], 'junior_still_standing'],
  ['後輩と一緒に転職活動をしたとき', ['job_hunt_together'], 'job_hunt_together'],
  ['辞めたあと、ほかに当てはまらないとき', [], 'resignation_day'],
] as const) {
  test(`来た道に合わせた文が1つだけ出る（${label}）`, async ({ page }) => {
    const { lines } = storyData['parting_and_cry_then_jobhunt'].arrival!;
    await continueFrom(page, ['start', ...before, 'resignation_day', 'parting_and_cry_then_jobhunt']);
    const body = page.locator('main p').first();
    await expect(body).toContainText('新しい人生の始まりだ', { timeout: 15000 });
    for (const line of lines) {
      if (line.ifPassed === shown) await expect(body).toContainText(line.text);
      else await expect(body).not.toContainText(line.text);
    }
    await expect(body).not.toContainText('来た道');
  });
}

for (const [label, before, shown] of [
  ['内定が一度消えたとき', ['leave_half_day', 'offer_withdrawn'], 'offer_withdrawn'],
  ['午後だけ休んだとき', ['leave_half_day'], 'leave_half_day'],
  ['どれにも当てはまらないとき', [], undefined],
] as const) {
  test(`結末の締めが、来た道に合わせて1つだけ出る（${label}）`, async ({ page }) => {
    const id = 'parting_and_cry_then_jobhunt';
    const { lines } = storyData[id].closing!;
    await continueFrom(page, ['start', ...before, 'interview_honest', 'boss_called_company', id]);
    const body = page.locator('main p').first();
    await expect(body).toContainText('新しい人生の始まりだ', { timeout: 15000 });
    const text = await body.innerText();
    for (const line of lines) expect(text.includes(line.text), line.text).toBe(line.ifPassed === shown);
    // 締めは、通ってきた場面の文より後に出る
    const trace = storyData[id].traces!.lines.find((line) => line.ifPassed === 'boss_called_company')!.text;
    const closing = lines.find((line) => line.ifPassed === shown)!.text;
    expect(text.indexOf(trace)).toBeGreaterThan(-1);
    expect(text.indexOf(closing)).toBeGreaterThan(text.indexOf(trace));
    expect(text).not.toContain('締め');
  });
}

test('来た道に合わせた文は、途中の場面にも出る', async ({ page }) => {
  await continueFrom(page, ['start', 'job_hunt_together', 'covered_for_junior', 'first_interview']);
  await expect(page.locator('main p').first()).toContainText('昨日の朝から眠っていない。', { timeout: 15000 });
  await expect(choice(page, storyData['first_interview'].choices[0].text)).toBeVisible({ timeout: 15000 });
});

for (const [label, after, count] of [
  ['待った会社の面接に行ったとき', [], 1],
  ['待ちきれず、別の会社へ行ったとき', ['quick_offer', 'quick_offer_window', 'offer_withdrawn'], 0],
] as const) {
  test(`待った会社の文は、その会社に入った結末にだけ出る（${label}）`, async ({ page }) => {
    const id = 'parting_and_cry_then_jobhunt';
    const { text } = storyData[id].traces!.lines.find((line) => line.ifPassed === 'agent_waiting')!;
    await continueFrom(page, ['start', 'job_hunt_together', 'agent_waiting', ...after, 'interview_honest', id]);
    const body = page.locator('main p').first();
    await expect(body).toContainText('新しい人生の始まりだ', { timeout: 15000 });
    expect((await body.innerText()).split(text).length - 1).toBe(count);
  });
}
