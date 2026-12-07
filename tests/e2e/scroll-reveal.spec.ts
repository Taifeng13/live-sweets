import { expect, test } from '@playwright/test';

// The main config forces reduced motion; these tests exercise the animation path.
test.use({ reducedMotion: 'no-preference' });

test('h1 is split into masked characters with an accessible name and reveals on load', async ({
  page,
}) => {
  await page.goto('/menu');
  const h1 = page.getByRole('heading', { level: 1 });
  await expect(h1).toHaveAttribute('aria-label', 'Меню');
  await expect(h1.locator('.word[aria-hidden="true"]')).toHaveCount(1);
  await expect(h1).toHaveText('Меню');
  await expect(h1).toHaveClass(/is-revealed/);
});

test('multi-word headings keep spaces and no-break spaces between masked words', async ({
  page,
}) => {
  await page.goto('/');
  const h1 = page.getByRole('heading', { level: 1 });
  await expect(h1).toHaveAttribute('aria-label', 'Полезное — не значит невкусное');
  await expect(h1).toHaveText(/Полезное\s+—\s+не\s+значит\s+невкусное/);
  await expect(h1).toHaveClass(/is-revealed/);
});

test('content blocks reveal once and are not re-hidden on scroll back', async ({ page }) => {
  await page.goto('/');
  // The facts list is revealed through its wrapper (the direct section child).
  const target = page.locator('.facts').locator('..');
  await expect(target).toHaveAttribute('data-reveal', '');
  // Bring the block into the trigger zone first: below the fold it stays hidden.
  await target.evaluate((el) => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
  await expect(target).toHaveClass(/is-revealed/);
  await page.evaluate(() => scrollTo(0, document.body.scrollHeight));
  await page.evaluate(() => scrollTo(0, 0));
  await expect(target).toHaveClass(/is-revealed/);
});

test('a parent of an animated heading is never a blur-reveal target', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.hero-text')).not.toHaveAttribute('data-reveal', '');
  await expect(page.locator('.hero-text [data-reveal]').first()).toBeAttached();
});

test('a data-no-split badge inside a heading keeps its text whole', async ({ page }) => {
  await page.goto('/');
  const heading = page.getByRole('heading', { name: 'В наличии сейчас Готово сегодня' });
  await heading.evaluate((el) => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
  await expect(heading).toHaveClass(/is-revealed/);
  await expect(heading.locator('.badge-available')).toHaveText('Готово сегодня');
  await expect(heading.locator('.badge-available .char')).toHaveCount(0);
  await expect(heading.locator('.char').first()).toBeAttached();
});

test('with reduced motion nothing is split or hidden', async ({ browser }) => {
  const page = await (await browser.newContext({ reducedMotion: 'reduce' })).newPage();
  await page.goto('/menu');
  const h1 = page.getByRole('heading', { level: 1 });
  await expect(h1).not.toHaveClass(/split-heading/);
  await expect(page.locator('[data-reveal]')).toHaveCount(0);
  await page.context().close();
});
