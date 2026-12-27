import { test, expect } from '@playwright/test';
import { omikuji } from '@/data/omikuji';

/**
 * 部長おみくじ（/omikuji）
 */

test('トップページから行けて、引くと部長の一言が出る。続けて同じものは出ない', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: '部長おみくじ' }).click();
  await page.getByRole('button', { name: 'おみくじを引く' }).click();

  const words = page.getByText(/^「.*」$/);
  const known = omikuji.map((o) => `「${o.words}」`);
  let before = await words.innerText();
  expect(known).toContain(before);
  for (let i = 0; i < 5; i++) {
    await page.getByRole('button', { name: 'もう一度引く' }).click();
    await expect(words).not.toHaveText(before);
    before = await words.innerText();
    expect(known).toContain(before);
  }
});

test('結果を X でシェアできる', async ({ page }) => {
  await page.addInitScript(() => {
    window.open = (url) => {
      document.body.dataset.shared = String(url);
      return null;
    };
  });
  await page.goto('/omikuji');
  await page.getByRole('button', { name: 'おみくじを引く' }).click();
  const words = await page.getByText(/^「.*」$/).innerText();
  await page.getByRole('button', { name: 'Xでシェア' }).click();

  const url = new URL((await page.locator('body').getAttribute('data-shared'))!);
  expect(url.searchParams.get('text')).toContain(words);
  expect(url.searchParams.get('url')).toMatch(/\/omikuji$/);
});

test('小さいスマホでも横にはみ出さない', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto('/omikuji');
  await page.getByRole('button', { name: 'おみくじを引く' }).click();
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth
  );
  expect(overflow).toBe(0);
});
