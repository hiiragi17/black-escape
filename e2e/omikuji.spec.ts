import { test, expect } from '@playwright/test';
import { luckSlugs, newYear, omikuji, punches, redrawRemarks, resignation, shreddedRemark } from '@/data/omikuji';

/**
 * 部長おみくじ（/omikuji）
 */

// 元日は最初の一枚が決まっているので、ほかのテストは別の日にする
test.beforeEach(async ({ page }) => {
  await page.clock.setFixedTime(new Date(2026, 5, 15, 12));
});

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

test('引き直すと、回数に応じて部長が口を挟む', async ({ page }) => {
  await page.goto('/omikuji');
  await page.getByRole('button', { name: 'おみくじを引く' }).click();
  await expect(page.getByText(/^部長「/)).toBeHidden();

  for (let count = 2; count <= 11; count++) {
    await page.getByRole('button', { name: 'もう一度引く' }).click();
    const remark = redrawRemarks.findLast((r) => count >= r.from)!;
    await expect(page.getByText(/^部長「/)).toHaveText(`部長「${remark.words}」`);
  }
});

test('「よし殴ろう」は押すたびに展開が変わり、引き直しは最初から数える', async ({ page }) => {
  await page.goto('/omikuji');
  await page.getByRole('button', { name: 'おみくじを引く' }).click();

  // 最後まで行くと、最初に戻る
  for (const { text, luck, words } of [...punches, punches[0]]) {
    await page.getByRole('button', { name: 'もう一度引く' }).click();
    await page.getByRole('button', { name: 'よし殴ろう' }).click();
    await expect(page.getByText(text)).toBeVisible();
    if (luck) await expect(page.getByText(luck, { exact: true })).toBeVisible();
    if (words) await expect(page.getByText(words)).toBeVisible();
    await expect(page.getByRole('button', { name: 'よし殴ろう' })).toBeHidden();
  }

  await page.getByRole('button', { name: 'もう一度引く' }).click();
  await expect(page.getByText(/^部長「/)).toBeHidden();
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
  expect(url.searchParams.get('text')).toMatch(/\n\n#ブラック企業からの脱出 #部長おみくじ$/);
  expect(url.searchParams.get('url')).toMatch(/\/omikuji\?luck=[a-z]+$/);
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

test('凶と大凶だけ、シュレッダーにかけられる', async ({ page }) => {
  await page.goto('/omikuji');
  const shred = page.getByRole('button', { name: 'シュレッダーにかける' });
  for (const [index, luck] of [[0, '大吉'], [omikuji.length - 1, '大凶']] as const) {
    await page.evaluate((r) => {
      Math.random = () => r;
    }, (index + 0.5) / omikuji.length);
    await page.getByRole('button', { name: /引く/ }).click();
    await expect(page.getByTestId('paper')).toContainText(luck);
    await expect(shred).toBeVisible({ visible: luck === '大凶' });
  }

  await shred.click();
  await expect(page.getByText(`部長「${shreddedRemark}」`)).toBeVisible();
  await expect(page.getByTestId('paper')).toBeHidden();
  await expect(shred).toBeHidden();

  await page.getByRole('button', { name: 'もう一度引く' }).click();
  await expect(page.getByTestId('paper')).toBeVisible();
});

test('元日は、最初の一枚が年始のあいさつになる', async ({ page }) => {
  await page.clock.setFixedTime(new Date(2027, 0, 1, 9));
  await page.goto('/omikuji');
  await page.getByRole('button', { name: 'おみくじを引く' }).click();
  await expect(page.getByTestId('paper')).toContainText(newYear.words);
  await expect(page.getByTestId('paper')).not.toContainText('ラッキーアイテム');
  await expect(page.getByText(/種類中/)).toBeHidden();

  await page.getByRole('button', { name: 'もう一度引く' }).click();
  await expect(page.getByTestId('paper')).not.toContainText(newYear.words);
});

test('引いた種類を覚えていて、全部そろうと退職届が出る', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 664 });
  await page.goto('/omikuji');
  await page.evaluate((words) => localStorage.setItem('seenOmikuji', JSON.stringify(words)), omikuji.slice(0, -1).map((o) => o.words));
  const total = omikuji.length;

  // 持っているものを引いても、数は増えない
  await page.evaluate(() => {
    Math.random = () => 0;
  });
  await page.getByRole('button', { name: 'おみくじを引く' }).click();
  await expect(page.getByText(`${total}種類中${total - 1}種類`)).toBeVisible();
  await expect(page.getByTestId('resignation')).toBeHidden();

  await page.evaluate(() => {
    Math.random = () => 0.999;
  });
  await page.getByRole('button', { name: 'もう一度引く' }).click();
  await expect(page.getByText(`${total}種類中${total}種類`)).toBeVisible();
  await expect(page.getByTestId('resignation')).toContainText(resignation.text);
  await expect(page.getByTestId('resignation')).toBeInViewport({ ratio: 1 });

  // 次からは、小さな一行になる
  await page.getByRole('button', { name: 'もう一度引く' }).click();
  await expect(page.getByTestId('resignation')).toBeHidden();
  await expect(page.getByText(resignation.text)).toBeVisible();
});

test('OGP は、シェアされた運勢の画像を指す', async ({ page, request }) => {
  const lucks = new Set([...omikuji.map((o) => o.luck), newYear.luck, ...punches.flatMap((p) => p.luck ?? [])]);
  for (const luck of lucks) {
    const image = `/images/bg/omikuji/${luckSlugs[luck]}.jpg`;
    const html = await (await request.get(`/omikuji?luck=${luckSlugs[luck]}`)).text();
    expect(html).toContain(image);
    expect((await request.get(image)).headers()['content-type']).toBe('image/jpeg');
  }

  // 知らない値は、共通の画像になる
  for (const path of ['/omikuji', '/omikuji?luck=unknown']) {
    await page.goto(path);
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /\/images\/bg\/og-omikuji\.jpg$/);
  }
});

// iPhone の Safari は、word-break: keep-all の日本語の文を折り返せず、はみ出すことがある
test('長い文は、途中でも折り返せる', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto('/omikuji');
  const checkWrapping = async () => {
    for (const p of await page.locator('main p:visible').all()) {
      await expect(p).not.toHaveCSS('word-break', 'keep-all');
      expect(await p.evaluate((el) => el.getBoundingClientRect().right <= window.innerWidth)).toBe(true);
    }
  };
  await checkWrapping();
  await page.getByRole('button', { name: 'おみくじを引く' }).click();
  for (const { text } of punches) {
    await page.getByRole('button', { name: 'もう一度引く' }).click();
    await page.getByRole('button', { name: 'よし殴ろう' }).click();
    await expect(page.getByText(text)).toBeVisible();
    await checkWrapping();
  }
});
