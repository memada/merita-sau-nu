import { expect, test } from '@playwright/test';

test('main navigation works on desktop and mobile', async ({ page }, testInfo) => {
  await page.goto('/');

  const nav = page.getByRole('navigation', { name: 'Navigație principală' });
  const mobile = testInfo.project.name === 'mobile';
  const menuButton = nav.getByRole('button', { name: 'Meniu' });
  if (mobile) {
    await expect(menuButton).toBeVisible();
    await expect(nav.getByRole('link', { name: 'Ghiduri', exact: true })).toBeHidden();
    await menuButton.click();
    await expect(nav.getByRole('link', { name: 'Ghiduri', exact: true })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(nav.getByRole('button', { name: 'Meniu' })).toHaveAttribute(
      'aria-expanded',
      'false',
    );
    await nav.getByRole('button', { name: 'Meniu' }).click();
    await nav.getByRole('button', { name: 'Deschide submeniul calculatoarelor' }).click();
    await expect(nav.getByRole('link', { name: 'Calculator baterie' })).toBeVisible();
  } else {
    await expect(nav.getByRole('link', { name: 'Calculatoare' })).toBeVisible();
    await nav.getByRole('button', { name: 'Deschide submeniul calculatoarelor' }).click();
    await expect(nav.getByRole('link', { name: 'Calculator baterie' })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(nav.getByRole('link', { name: 'Calculator baterie' })).toBeHidden();
  }

  const hrefs = await page
    .locator('.site-header a, .site-footer a')
    .evaluateAll((anchors) =>
      Array.from(new Set(anchors.map((anchor) => (anchor as HTMLAnchorElement).pathname))),
    );
  for (const href of hrefs) {
    const response = await page.request.get(href);
    expect(response.status(), `${href} should resolve`).toBe(200);
  }

  if (!mobile) {
    await nav.getByRole('button', { name: 'Deschide submeniul calculatoarelor' }).click();
  }
  await nav.getByRole('link', { name: 'Calculator baterie' }).click();
  await expect(page).toHaveURL(/\/calculator-baterie$/);
  if (mobile) await nav.getByRole('button', { name: 'Meniu' }).click();
  await nav.getByRole('button', { name: 'Deschide submeniul calculatoarelor' }).click();
  await expect(nav.getByRole('link', { name: 'Calculator baterie' })).toHaveAttribute(
    'aria-current',
    'page',
  );

  await page.goto('/');
  if (mobile) await nav.getByRole('button', { name: 'Meniu' }).click();
  await nav.getByRole('link', { name: 'Verifică oferta', exact: true }).click();
  await expect(page).toHaveURL(/\/verifica-oferta$/);
  if (mobile) await nav.getByRole('button', { name: 'Meniu' }).click();
  await expect(nav.getByRole('link', { name: 'Verifică oferta', exact: true })).toHaveAttribute(
    'aria-current',
    'page',
  );

  await page.goto('/');
  if (mobile) await nav.getByRole('button', { name: 'Meniu' }).click();
  await nav.getByRole('link', { name: 'Ghiduri', exact: true }).click();
  await expect(page).toHaveURL(/\/ghiduri$/);
  if (mobile) await nav.getByRole('button', { name: 'Meniu' }).click();
  await expect(nav.getByRole('link', { name: 'Ghiduri', exact: true })).toHaveAttribute(
    'aria-current',
    'page',
  );
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(
    true,
  );
});
