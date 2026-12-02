import { expect, test } from '@playwright/test';

const categories = [
  ['Panouri fotovoltaice', 'panouri-fotovoltaice', '/guides/solar-panels.svg'],
  ['Baterii', 'baterii', '/guides/home-battery.svg'],
  ['Costuri și economii', 'costuri-si-economii', '/guides/costs-savings.svg'],
  ['Echipamente și oferte', 'echipamente-si-oferte', '/guides/equipment-offer.svg'],
  ['Mentenanță și optimizare', 'mentenanta-si-optimizare', '/guides/maintenance.svg'],
] as const;

test('guides hub has working categories, images and tools on desktop and mobile', async ({
  page,
}) => {
  const browserErrors: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') browserErrors.push(message.text());
  });

  await page.goto('/ghiduri');
  await expect(
    page.getByRole('heading', { name: 'Ghiduri pentru energie mai bună acasă', level: 1 }),
  ).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Categorii de ghiduri', level: 2 })).toBeVisible();

  for (const [title, id, imagePath] of categories) {
    const category = page.getByRole('link', { name: `Explorează categoria ${title}` });
    await expect(category).toHaveAttribute('href', `/ghiduri#${id}`);
    const image = category.locator('img');
    await expect(image).toBeVisible();
    await image.scrollIntoViewIfNeeded();
    await expect
      .poll(() => image.evaluate((element: HTMLImageElement) => element.naturalWidth))
      .toBeGreaterThan(0);
    expect((await page.request.get(imagePath)).status(), `${imagePath} should resolve`).toBe(200);
    await expect(page.locator(`#${id}`)).toHaveCount(1);
  }

  await expect(page.getByRole('heading', { name: 'Articole recomandate', level: 2 })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Pregătim primele ghiduri' })).toBeVisible();
  await expect(page.locator('a[href="/calculator-baterie"]:visible').first()).toBeVisible();
  await expect(page.locator('a[href="/calculatoare"]:visible').first()).toBeVisible();
  await expect(
    page.locator('section[aria-labelledby="offer-title"] a.button[href="/verifica-oferta"]'),
  ).toBeVisible();

  for (const path of ['/calculator-baterie', '/calculatoare', '/verifica-oferta']) {
    expect((await page.request.get(path)).status(), `${path} should resolve`).toBe(200);
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(
    true,
  );
  expect(browserErrors).toEqual([]);
});
