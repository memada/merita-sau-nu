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
  await page.route('**/favicon.ico', (route) => route.fulfill({ status: 204, body: '' }));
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
    const categoryHref =
      id === 'panouri-fotovoltaice' ? '/ghiduri/panouri-fotovoltaice' : `/ghiduri#${id}`;
    await expect(category).toHaveAttribute('href', categoryHref);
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

test('panouri fotovoltaice category has a useful empty state and working links', async ({
  page,
}) => {
  await page.route('**/favicon.ico', (route) => route.fulfill({ status: 204, body: '' }));
  const browserErrors: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') browserErrors.push(message.text());
  });

  const response = await page.goto('/ghiduri/panouri-fotovoltaice/');
  expect(response?.status()).toBe(200);
  await expect(page).toHaveTitle('Panouri fotovoltaice: ghiduri pentru locuință | Merită sau Nu');
  await expect(page.getByRole('heading', { name: 'Panouri fotovoltaice', level: 1 })).toBeVisible();
  await expect(page.locator('meta[name="description"]')).toHaveAttribute(
    'content',
    /Ghiduri despre funcționarea panourilor fotovoltaice/,
  );
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    'href',
    /\/ghiduri\/panouri-fotovoltaice$/,
  );
  await expect(page.getByRole('navigation', { name: 'Firimituri de navigare' })).toContainText(
    'Ghiduri',
  );

  const heroImage = page.getByRole('img', {
    name: 'Ilustrație cu panouri fotovoltaice montate pe acoperiș și soarele pe cer',
  });
  await expect(heroImage).toBeVisible();
  await expect
    .poll(() => heroImage.evaluate((element: HTMLImageElement) => element.naturalWidth))
    .toBeGreaterThan(0);

  const subjects = [
    'Cum funcționează panourile fotovoltaice',
    'Dimensionarea sistemului',
    'Producția de energie',
    'Costuri și investiții',
    'Instalare și alegerea echipamentelor',
    'Factori care influențează producția',
  ];
  for (const subject of subjects) {
    await expect(page.getByRole('heading', { name: subject, level: 3 })).toBeVisible();
  }

  await expect(page.getByRole('heading', { name: 'Pregătim primele articole' })).toBeVisible();
  await expect(page.locator('[data-article-card]')).toHaveCount(0);
  await expect(page.getByRole('link', { name: 'Deschide calculatorul' })).toHaveAttribute(
    'href',
    '/calculator-baterie',
  );
  await expect(
    page.locator('section[aria-labelledby="calculators-title"] a[href="/calculatoare"]'),
  ).toHaveCount(0);
  await expect(
    page.locator('section[aria-labelledby="offer-title"] a.button[href="/verifica-oferta"]'),
  ).toBeVisible();

  const sitemapResponse = await page.request.get('/sitemap.xml');
  expect(sitemapResponse.status()).toBe(200);
  expect(await sitemapResponse.text()).toContain('/ghiduri/panouri-fotovoltaice');

  for (const path of ['/ghiduri', '/calculator-baterie', '/verifica-oferta']) {
    expect((await page.request.get(path)).status(), `${path} should resolve`).toBe(200);
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(
    true,
  );
  const topicColumns = await page
    .locator('[data-topic-grid]')
    .evaluate((element) => getComputedStyle(element).gridTemplateColumns.split(' ').length);
  if (await page.evaluate(() => window.innerWidth < 800)) expect(topicColumns).toBe(1);
  else expect(topicColumns).toBeGreaterThan(1);
  expect(browserErrors).toEqual([]);
});
