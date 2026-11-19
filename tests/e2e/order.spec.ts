import { expect, test } from '@playwright/test';

test.describe('ordering via messenger', () => {
  test('dessert page button opens the dialog with dessert name and weight', async ({ page }) => {
    await page.goto('/menu/praga');
    const button = page.locator('main [data-order]').first();
    await button.click();

    const dialog = page.getByRole('dialog', { name: 'Где вам удобно написать?' });
    await expect(dialog).toBeVisible();
    await expect(dialog.locator('[data-request-text]')).toHaveText(
      'Здравствуйте, Елена! Хочу заказать: Прага, 1 кг. Дата: … Самовывоз или доставка: …',
    );

    const telegram = dialog.getByRole('link', { name: 'Написать в Telegram' });
    const href = await telegram.getAttribute('href');
    expect(href).toMatch(/^https:\/\/t\.me\/elen_raw\?text=/);
    expect(new URL(href!).searchParams.get('text')).toContain('Прага, 1 кг');
  });

  test('dialog is keyboard-operable and returns focus', async ({ page, isMobile }) => {
    test.skip(isMobile, 'keyboard scenario is checked on desktop');
    await page.goto('/menu/tiramisu');
    const button = page.locator('main [data-order]').first();
    await button.focus();
    await page.keyboard.press('Enter');
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    await expect(dialog.locator(':focus')).toHaveCount(1);
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await expect(button).toBeFocused();
  });

  test('"Обсудить торт" uses the special-occasion text', async ({ page }) => {
    await page.goto('/menu');
    await page.getByRole('link', { name: 'Обсудить торт' }).click();
    await expect(page.locator('[data-request-text]')).toHaveText(
      'Здравствуйте! Хочу обсудить торт на праздник',
    );
  });

  test('header button uses the general text', async ({ page }) => {
    await page.goto('/');
    await page.locator('header [data-order]').click();
    await expect(page.locator('[data-request-text]')).toContainText('Хочу заказать десерт');
  });
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('order buttons lead to the contacts block with messenger links', async ({ page }) => {
    await page.goto('/menu/praga');
    const button = page.locator('main [data-order]').first();
    await expect(button).toHaveAttribute('href', '/#contacts');
    await button.click();
    await expect(page).toHaveURL(/\/#contacts$/);
    await expect(
      page.locator('#contacts').getByRole('link', { name: 'Написать в Telegram' }),
    ).toBeVisible();
  });
});
