import { expect, test, type Locator } from '@playwright/test';

// On mobile emulation, locator.click() near the bottom edge loops
// forever: each retry scrolls the page and the hit test races the moving
// layout. A coordinate click is a real browser input event without that loop.
async function clickByCoordinates(target: Locator) {
  await target.evaluate((el) => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
  const box = (await target.boundingBox())!;
  await target.page().mouse.click(box.x + box.width / 2, box.y + box.height / 2);
}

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
    // "Можно детям" is a general note, not a label (client decision of 2026-11-23).
    await expect(page.locator('.chip', { hasText: 'Можно детям' })).toHaveCount(0);
  });

  test('"do not freeze" desserts show the storage exception', async ({ page }) => {
    await page.goto('/menu/ptichye-moloko-allulose');
    await expect(page.getByText('Замораживать этот десерт не советую.')).toBeVisible();
    await expect(page.locator('.info .chip', { hasText: 'Можно при диабете' })).toBeVisible();
    // Agar dessert named by the client.
    await page.goto('/menu/ptichye-moloko');
    await expect(page.getByText('Замораживать этот десерт не советую.')).toBeVisible();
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
    await expect(page.getByRole('heading', { name: /Вам\s+может понравиться/ })).toBeVisible();
  });

  test('gallery shows a main photo, two thumbnails and a video cell that swaps with the main photo', async ({
    page,
  }) => {
    const requests: string[] = [];
    page.on('request', (r) => requests.push(r.url()));
    await page.goto('/menu/krasny-barhat');
    await expect(page.locator('.main-slot.is-active')).toHaveAttribute('data-photo', '0');
    const thumbs = page.locator('.strip .thumb[data-photo]');
    await expect(thumbs.filter({ visible: true })).toHaveCount(2);
    // clicking a thumbnail moves it to the main slot
    await page.locator('.strip .thumb[data-photo="2"]').click();
    await expect(page.locator('.main-slot.is-active')).toHaveAttribute('data-photo', '2');
    await expect(page.locator('.strip .thumb[data-photo="0"]')).toBeVisible();
    await expect(page.locator('.strip .thumb[data-photo="1"]')).toBeVisible();
    // the video file loads only after clicking the video cell; the video then takes the main slot
    const videoCell = page.locator('.cell-video');
    await expect(videoCell).toBeVisible();
    await page.waitForLoadState('networkidle');
    expect(requests.filter((u) => u.includes('.mp4'))).toHaveLength(0);
    await page.getByRole('button', { name: 'Смотреть видео: Красный бархат' }).click();
    const mainVideo = page.locator('.main-slot[data-video-slot]');
    await expect(mainVideo).toHaveClass(/is-active/);
    await expect(mainVideo.locator('video')).toHaveAttribute('src', '/video/krasny-barhat.mp4');
    // while the video is in the main slot, the strip shows three photos and no video cell
    await expect(videoCell).toBeHidden();
    await expect(thumbs.filter({ visible: true })).toHaveCount(3);
    // clicking a photo swaps back: the photo becomes main, the video cell returns to the strip
    await page.locator('.strip .thumb[data-photo="1"]').click();
    await expect(page.locator('.main-slot.is-active')).toHaveAttribute('data-photo', '1');
    await expect(videoCell).toBeVisible();
    await expect(videoCell.locator('video')).toHaveAttribute('src', '/video/krasny-barhat.mp4');
    await expect(thumbs.filter({ visible: true })).toHaveCount(2);
  });

  test('desserts with many photos still show only two thumbnails', async ({ page }) => {
    await page.goto('/menu/morkovny');
    await expect(page.locator('.main-slot.is-active')).toHaveAttribute('data-photo', '0');
    await expect(page.locator('.strip .thumb[data-photo]').filter({ visible: true })).toHaveCount(
      2,
    );
  });

  test('dessert without a video has no video cell', async ({ page }) => {
    await page.goto('/menu/praga');
    await expect(page.locator('[data-video]')).toHaveCount(0);
  });
});

test.describe('menu dessert cards', () => {
  test('order buttons stay at the right edge of the card, even on a wrapped row', async ({
    page,
  }) => {
    await page.goto('/menu');
    const cards = page.locator('[data-dessert-card]');
    await expect(cards.first()).toBeVisible();
    const count = await cards.count();
    expect(count).toBeGreaterThan(0);
    for (let i = 0; i < count; i++) {
      const buy = await cards.nth(i).locator('.buy').boundingBox();
      const btn = await cards.nth(i).getByRole('link', { name: 'Заказать' }).boundingBox();
      expect(buy).not.toBeNull();
      expect(btn).not.toBeNull();
      expect(Math.abs(buy!.x + buy!.width - (btn!.x + btn!.width))).toBeLessThanOrEqual(2);
    }
  });

  test('headings starting with "Т" get an optical left nudge', async ({ page }) => {
    await page.goto('/menu');
    const cakes = page.locator('#cat-cakes');
    const bento = page.locator('#cat-bento');
    const cakesShift = await cakes.evaluate((el) => parseFloat(getComputedStyle(el).marginLeft));
    const bentoShift = await bento.evaluate((el) => parseFloat(getComputedStyle(el).marginLeft));
    expect(cakesShift).toBeLessThan(0);
    expect(bentoShift).toBe(0);

    await page.goto('/menu/tiramisu');
    const h1Shift = await page
      .locator('h1')
      .evaluate((el) => parseFloat(getComputedStyle(el).marginLeft));
    expect(h1Shift).toBeLessThan(0);
  });
});

test.describe('reviews page', () => {
  test('shows anonymized dessert review screenshots', async ({ page }) => {
    await page.goto('/reviews');
    await expect(page).toHaveTitle(/Отзывы — Live Sweets/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Отзывы');
    const shots = page.locator('.reviews-grid img');
    await expect(shots).toHaveCount(13);
    await expect(shots.first()).toHaveAttribute('alt', /Отзыв/);
  });

  test('the header and the footer link to it', async ({ page, isMobile }) => {
    // domcontentloaded is enough: the menu script is a module and runs before it,
    // and waiting for every image makes the test flaky under parallel load.
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    if (isMobile) {
      await page.getByRole('button', { name: 'Меню' }).click();
    }
    await page.getByRole('navigation').getByRole('link', { name: 'Отзывы' }).click();
    await expect(page).toHaveURL(/\/reviews$/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Отзывы');
    // Wait for `load` here: the footer is below every image, and clicking it
    // while images load is flaky — the layout keeps shifting under the cursor.
    await page.goto('/');
    // Center the footer link before clicking so sticky UI cannot cover it.
    await clickByCoordinates(page.locator('footer').getByRole('link', { name: 'Отзывы' }));
    await expect(page).toHaveURL(/\/reviews$/);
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
    await expect(
      page.locator('#available').getByRole('link', { name: 'Следить за наличием в MAX' }),
    ).toHaveAttribute('href', 'https://max.ru/join/EF1vN0IA7r33tBqsXGy_Su3uNz8JmNU9ErghaE91eco');
    await expect(page.locator('footer')).toContainText('только по Краснодару');
    const channels = page.locator('footer [data-channels] a');
    await expect(channels).toHaveCount(3);
    await expect(channels.getByText('ВКонтакте')).toHaveAttribute(
      'href',
      'https://vk.ru/rawvegan_desert_krd',
    );
    await expect(channels.getByText('MAX')).toHaveAttribute(
      'href',
      'https://max.ru/join/EF1vN0IA7r33tBqsXGy_Su3uNz8JmNU9ErghaE91eco',
    );
    // "Написать Елене" lists the messengers with chat links: Telegram and
    // MAX personal chat (the group/channel link lives in the channels list).
    const chats = page.locator('footer [data-chats] a');
    await expect(chats.getByText('Telegram')).toHaveAttribute('href', 'https://t.me/elen_raw');
    await expect(chats.getByText('MAX')).toHaveAttribute(
      'href',
      'https://max.ru/u/f9LHodD0cOLv3lqfBnoH2nvdpJ6u1BdirWEwGrB-LkPk1rC4neXCaHyVnyM',
    );
  });

  test('order page shows the agreed payment and cancellation terms', async ({ page }) => {
    await page.goto('/order');
    await expect(page.getByText('через СБП')).toBeVisible();
    await expect(
      page.getByText('Перенести заказ нельзя, предоплата не возвращается.').first(),
    ).toBeVisible();
    await expect(page.getByText('К праздникам — за 5 дней.')).toBeVisible();
    await expect(page.locator('[data-kids-note]')).toContainText('детям с 3 лет');
  });

  test('menu has no "children" filter and shows the general note', async ({ page }) => {
    await page.goto('/menu');
    await expect(page.locator('input[name="for"][value="kids"]')).toHaveCount(0);
    await expect(page.locator('[data-kids-note]')).toContainText('если нет аллергии на орехи');
  });

  test('pages have descriptions and no analytics', async ({ page }) => {
    for (const path of ['/', '/menu', '/order', '/menu/praga', '/about']) {
      await page.goto(path);
      await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /.{40,}/);
      await expect(page.locator('script[src*="mc.yandex"]')).toHaveCount(0);
    }
  });
});

test.describe('home page blocks', () => {
  test('structure blocks are rendered in order', async ({ page }) => {
    await page.goto('/');
    for (const heading of [
      'Что такое raw-десерт',
      'В наличии сейчас',
      'Что я готовлю',
      'Здравствуйте, я Елена',
      'Когда мои десерты особенно кстати',
      'От сада до десерта',
      'Как заказать',
      'Частые вопросы',
    ]) {
      await expect(page.getByRole('heading', { name: heading })).toBeVisible();
    }
  });

  test('category cards link to the menu with the category filter', async ({ page }) => {
    await page.goto('/');
    const cards = page.locator('.cat-card');
    await expect(cards).toHaveCount(6);
    await expect(cards.first()).toContainText('Торты и чизкейки');
    await expect(cards.first().locator('a')).toHaveAttribute('href', '/menu?category=cakes');
    await expect(page.getByRole('link', { name: 'Смотреть всё меню' })).toHaveAttribute(
      'href',
      '/menu',
    );
  });

  test('occasion cards link to the filtered menu', async ({ page }) => {
    await page.goto('/');
    const grid = page.locator('.occasion-grid');
    await expect(grid.getByRole('heading', { name: 'Если следите за сахаром' })).toBeVisible();
    await expect(
      grid.getByRole('link', { name: 'Выбрать' }).nth(3), // "Если следите за сахаром"
    ).toHaveAttribute('href', '/menu?for=diabetes');
    await expect(grid.getByRole('link', { name: 'Выбрать' }).nth(0)).toHaveAttribute(
      'href',
      '/menu?for=nutFree',
    );
    await expect(grid.getByRole('link', { name: 'Выбрать' }).nth(5)).toHaveAttribute(
      'href',
      '/menu?category=sweets',
    );
  });

  test('FAQ links to the full questions on the order page', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('link', { name: 'Все вопросы' })).toHaveAttribute(
      'href',
      '/order#faq',
    );
  });
});

test.describe('about page', () => {
  test('renders the structure blocks and SEO tags', async ({ page }) => {
    await page.goto('/about');
    await expect(page).toHaveTitle(/Елена Андросова — raw vegan кондитер/);
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Елена Андросова');
    for (const heading of [
      'Как я пришла к десертам',
      'Вкус + польза',
      'Как я готовлю',
      'Из чего я готовлю',
      'Опыт и обучение',
      'Попробуйте сами',
    ]) {
      await expect(page.getByRole('heading', { name: heading })).toBeVisible();
    }
  });

  test('the header links to it and the page shows the agreed facts', async ({ page, isMobile }) => {
    await page.goto('/');
    if (isMobile) {
      await page.getByRole('button', { name: 'Меню' }).click();
    }
    await page.getByRole('navigation').getByRole('link', { name: 'Обо мне' }).click();
    await expect(page).toHaveURL(/\/about$/);
    await expect(page.getByText('Перешла на растительное питание', { exact: true })).toBeVisible();
    await expect(
      page.getByText('Основала онлайн raw vegan кафе, позже — Live Sweets'),
    ).toBeVisible();
  });
});

test('Yandex map loads only after a click', async ({ page }) => {
  const requests: string[] = [];
  page.on('request', (r) => requests.push(r.url()));
  // `goto` waits for `load`; the map can only appear after the click, so no
  // extra network idle wait is needed (it is flaky under parallel load).
  await page.goto('/');
  expect(requests.filter((u) => u.includes('yandex'))).toHaveLength(0);
  const showMap = page.getByRole('button', { name: 'Показать карту' });
  // Center the button before clicking so sticky UI cannot cover it.
  await clickByCoordinates(showMap);
  await expect(page.locator('#contacts iframe')).toHaveAttribute('src', /yandex\.ru\/map-widget/);
});

test('Rutube video loads only after a click', async ({ page }) => {
  const requests: string[] = [];
  page.on('request', (r) => requests.push(r.url()));
  await page.goto('/about');
  expect(requests.filter((u) => u.includes('rutube'))).toHaveLength(0);
  await page.getByRole('button', { name: 'Смотреть сюжет ГТРК «Краснодар»' }).click();
  await expect(page.locator('[data-video] iframe')).toHaveAttribute(
    'src',
    /rutube\.ru\/play\/embed\//,
  );
});
