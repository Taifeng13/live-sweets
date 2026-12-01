import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

type Violation = Awaited<ReturnType<AxeBuilder['analyze']>>['violations'][number];
const describe = (violations: Violation[]) =>
  violations.map(
    (v) =>
      `${v.id}: ${v.nodes
        .slice(0, 5)
        .map((n) => `${n.target.join(' ')} (${n.any[0]?.message ?? ''})`)
        .join(' | ')}`,
  );

const pages = ['/', '/menu', '/menu/praga', '/order', '/about', '/reviews'];

for (const path of pages) {
  test(`no automatic accessibility violations on ${path}`, async ({ page }) => {
    await page.goto(path);
    // Check the final state: wait until reveal animations (fade-in from transparent) finish.
    await page.evaluate(() => Promise.all(document.getAnimations().map((a) => a.finished)));
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
    expect(describe(results.violations)).toEqual([]);
  });
}

test('no violations with the order dialog open', async ({ page }) => {
  await page.goto('/menu/praga');
  await page.locator('main [data-order]').first().click();
  await expect(page.getByRole('dialog')).toBeVisible();
  const results = await new AxeBuilder({ page })
    .include('#order-dialog')
    .withTags(['wcag2a', 'wcag2aa'])
    .analyze();
  expect(describe(results.violations)).toEqual([]);
});
