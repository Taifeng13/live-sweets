import { expect, test } from '@playwright/test';

test.describe('dessert pages', () => {
  test('show sweetener, allergens, price and storage', async ({ page }) => {
    await page.goto('/menu/tiramisu');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Тирамису на цикории');
    const composition = page.locator('section', {
      has: page.getByRole('heading', { name: 'Состав' }),
    });
    await expect(composition).toContainText('финики, сироп топинамбура');
    await expect(composition).toContainText('миндаль, кешью');
    await expect(page.locator('.info')).toContainText('за кг');
    await expect(
      page.getByText('В холодильнике — до 5 суток, в морозилке — до 30 дней'),
    ).toBeVisible();
    await expect(page.locator('.info .chip', { hasText: 'Можно детям' })).toBeVisible();
  });

  test('"do not freeze" desserts show the storage exception', async ({ page }) => {
    await page.goto('/menu/ptichye-moloko-allulose');
    await expect(page.getByText('Замораживать этот десерт не советую.')).toBeVisible();
    await expect(page.locator('.info .chip', { hasText: 'Можно при диабете' })).toBeVisible();
  });

  test('desserts with syrup never get the diabetes label', async ({ page }) => {
    await page.goto('/menu/makadamia-vanil');
    await expect(page.locator('.info .chip', { hasText: 'Можно при диабете' })).toHaveCount(0);
  });

  test('unconfirmed data is marked as a draft', async ({ page }) => {
    await page.goto('/menu/praga');
    await expect(page.getByRole('note')).toContainText('ждут подтверждения');
  });

  test('related desserts are shown', async ({ page }) => {
    await page.goto('/menu/praga');
    await expect(page.getByRole('heading', { name: 'Вам может понравиться' })).toBeVisible();
  });
});

test.describe('agreed content values and SEO', () => {
  test('home page shows agreed facts and the Telegram link', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(
      'Raw-десерты и торты без сахара на заказ в Краснодаре — Live Sweets',
    );
    await expect(page.locator('.facts')).toContainText('С 2017 года');
    await expect(page.locator('.facts')).toContainText('за кг');
    await expect(
      page.locator('#available').getByRole('link', { name: 'Следить за наличием в Telegram' }),
    ).toHaveAttribute('href', 'https://t.me/rawvegan_desert_krd');
    await expect(page.locator('footer')).toContainText('только по Краснодару');
  });

  test('pages have descriptions and no analytics', async ({ page }) => {
    for (const path of ['/', '/menu', '/order', '/menu/praga']) {
      await page.goto(path);
      await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /.{40,}/);
      await expect(page.locator('script[src*="mc.yandex"]')).toHaveCount(0);
    }
  });
});

test('Yandex map loads only after a click', async ({ page }) => {
  const requests: string[] = [];
  page.on('request', (r) => requests.push(r.url()));
  await page.goto('/');
  await page.waitForLoadState('networkidle');
  expect(requests.filter((u) => u.includes('yandex'))).toHaveLength(0);
  await page.getByRole('button', { name: 'Показать карту' }).click();
  await expect(page.locator('#contacts iframe')).toHaveAttribute('src', /yandex\.ru\/map-widget/);
});
