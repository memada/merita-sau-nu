import { expect, test } from '@playwright/test';

test('guide article template renders metadata, contents and article blocks', async ({ page }) => {
  const errors: string[] = [];
  const failedResponses: string[] = [];
  await page.route('**/favicon.ico', (route) => route.fulfill({ status: 204, body: '' }));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  page.on('response', (response) => {
    if (response.status() >= 400) failedResponses.push(`${response.status()} ${response.url()}`);
  });

  const response = await page.goto('/ghiduri/articol-test-template');
  if (response?.status() === 404) {
    test.skip(true, 'Fixture-ul de articol este adăugat doar în copia izolată de test.');
  }
  expect(response?.status()).toBe(200);

  await expect(
    page.getByRole('heading', { name: 'Articol de test pentru template', level: 1 }),
  ).toBeVisible();
  await expect(page).toHaveTitle('Articol de test pentru template | Merită sau Nu');
  await expect(page.locator('meta[name="description"]')).toHaveAttribute(
    'content',
    'Metadate demonstrative pentru testarea template-ului de articol.',
  );
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    'href',
    /\/ghiduri\/articol-test-template$/,
  );
  await expect(page.locator('meta[property="og:type"]')).toHaveAttribute('content', 'article');
  await expect(page.getByText('15 noiembrie 2026')).toBeVisible();
  await expect(page.getByText('20 noiembrie 2026')).toBeVisible();
  await expect(page.getByText('1 min de citit')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Pe scurt' })).toBeVisible();

  const contents = page.getByRole('navigation', { name: 'Cuprins articol' });
  const sectionLink = contents.getByRole('link', { name: 'Prima secțiune' });
  await expect(sectionLink).toHaveAttribute('href', '#prima-sectiune');
  await sectionLink.click();
  await expect(page).toHaveURL(/#prima-sectiune$/);
  await expect(page.locator('#prima-sectiune')).toBeVisible();
  await expect(page.locator('#subsectiune-cu-diacritice')).toBeAttached();

  await expect(
    page.getByRole('table', { name: 'Tabel de test cu derulare pe ecrane înguste.' }),
  ).toBeVisible();
  await expect(page.getByText('Casetă informativă de test')).toBeVisible();
  await expect(page.getByText('Atenționare de test')).toBeVisible();
  await expect(page.getByText('Întrebări frecvente')).toBeVisible();
  await expect(page.getByText('Articole similare')).toBeVisible();
  await expect(page.getByRole('link', { name: 'Articol asemănător de test' })).toHaveAttribute(
    'href',
    '/ghiduri/articol-test-asemanator',
  );
  await expect(page.getByRole('link', { name: /Calculator de test/ })).toHaveAttribute(
    'href',
    '/calculator-baterie',
  );
  await expect(page.getByRole('link', { name: /Referință simulată pentru test/ })).toHaveAttribute(
    'href',
    'https://example.com/test-reference',
  );
  await expect(page.getByRole('link', { name: /Referință simulată pentru test/ })).toHaveAttribute(
    'rel',
    'noreferrer',
  );

  const articleImages = page.locator('article img');
  for (const image of await articleImages.all()) {
    await image.scrollIntoViewIfNeeded();
    await expect
      .poll(() => image.evaluate((element: HTMLImageElement) => element.naturalWidth))
      .toBeGreaterThan(0);
  }

  const jsonLd = await page.locator('script[type="application/ld+json"]').allTextContents();
  expect(jsonLd.map((script) => JSON.parse(script)['@type'])).toEqual([
    'Article',
    'BreadcrumbList',
  ]);

  const tableRegion = page.getByRole('region', {
    name: 'Tabel: Tabel de test cu derulare pe ecrane înguste.',
  });
  expect(await tableRegion.evaluate((element) => getComputedStyle(element).overflowX)).toBe('auto');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(
    true,
  );
  expect(failedResponses).toEqual([]);
  expect(errors).toEqual([]);
});
