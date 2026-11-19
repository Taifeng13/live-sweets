import { expect, test, type Page } from '@playwright/test';

const visibleCards = (page: Page) => page.locator('[data-dessert-card]:visible');

test.describe('menu filters', () => {
  test('diabetes filter keeps only labelled desserts and updates the URL', async ({ page }) => {
    await page.goto('/menu');
    const total = await visibleCards(page).count();
    await page.getByText('можно при диабете', { exact: true }).click();

    await expect(page).toHaveURL(/for=diabetes/);
    const cards = visibleCards(page);
    const count = await cards.count();
    expect(count).toBeGreaterThan(0);
    expect(count).toBeLessThan(total);
    for (const card of await cards.all()) {
      await expect(card.getByText('Можно при диабете', { exact: true })).toBeVisible();
    }
  });

  test('state from the URL is applied on load', async ({ page }) => {
    await page.goto('/menu?category=bento');
    await expect(page.getByRole('radio', { name: 'Бенто' })).toBeChecked();
    for (const card of await visibleCards(page).all()) {
      await expect(card).toHaveAttribute('data-category', 'bento');
    }
  });

  test('combined filters work and the empty result shows the message', async ({ page }) => {
    await page.goto('/menu?category=seasonal&for=diabetes');
    await expect(visibleCards(page)).toHaveCount(0);
    await expect(page.getByText('Под такие условия в меню ничего нет.')).toBeVisible();
    await expect(page.getByRole('link', { name: 'Написать Елене' })).toBeVisible();
  });

  test('allergen-free filter hides desserts with that allergen', async ({ page }) => {
    await page.goto('/menu?free=soy');
    for (const card of await visibleCards(page).all()) {
      await expect(card).toHaveAttribute('data-free', /soy/);
    }
  });

  test('no "in stock" label or filter is rendered', async ({ page }) => {
    await page.goto('/menu');
    await expect(page.getByText('Только в наличии')).toHaveCount(0);
    await expect(page.locator('.chip', { hasText: 'В наличии' })).toHaveCount(0);
  });
});

test.describe('menu without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('all desserts are visible', async ({ page }) => {
    await page.goto('/menu?category=bento');
    const all = page.locator('[data-dessert-card]');
    await expect(visibleCards(page)).toHaveCount(await all.count());
  });
});
