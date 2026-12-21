// Contacts, links and order conditions shown in more than one place.
// Values marked "open" are not provided by the client yet (docs/REQUIREMENTS.md, open questions).

export type MessengerId = 'vk' | 'telegram' | 'max';

export interface Messenger {
  id: MessengerId;
  name: string;
  /** Chat link with Elena; null while the client has not provided it. */
  chatUrl: string | null;
  /** Telegram username for pre-filled messages. */
  telegramUsername?: string;
}

/**
 * Owner's MAX links, mirroring the Telegram structure (owner answers of
 * 2026-12-17 and 2026-12-21): the group join link is the channel analogue,
 * the `/u/...` address is the personal chat analogue.
 */
export const maxChannelUrl = 'https://max.ru/join/EF1vN0IA7r33tBqsXGy_Su3uNz8JmNU9ErghaE91eco';
export const maxPersonalUrl =
  'https://max.ru/u/f9LHodD0cOLv3lqfBnoH2nvdpJ6u1BdirWEwGrB-LkPk1rC4neXCaHyVnyM';

export const messengers: Messenger[] = [
  { id: 'vk', name: 'ВКонтакте', chatUrl: null }, // open: VK chat link
  {
    id: 'telegram',
    name: 'Telegram',
    chatUrl: 'https://t.me/elen_raw',
    telegramUsername: 'elen_raw',
  },
  { id: 'max', name: 'MAX', chatUrl: maxPersonalUrl },
];

/** Elena's public channels (client answer of 2026-11-23). */
export const channels: { id: MessengerId; name: string; url: string }[] = [
  { id: 'telegram', name: 'Telegram', url: 'https://t.me/rawvegan_desert_krd' },
  // The client's "desrt" spelling returned 404; the working address uses "desert" (checked 2026-12-01).
  { id: 'vk', name: 'ВКонтакте', url: 'https://vk.ru/rawvegan_desert_krd' },
  { id: 'max', name: 'MAX', url: maxChannelUrl },
];

/** Telegram channel: Elena publishes ready desserts there first ("Available now"). */
export const telegramChannelUrl = 'https://t.me/rawvegan_desert_krd';

export const business = {
  brand: 'Live Sweets',
  tagline: 'Домашняя raw-кондитерская · Краснодар',
  owner: 'Елена Андросова',
  since: 2017,
  city: 'Краснодар',
  pickupAddress: 'Краснодар, ул. Седина, 23/1',
  pickupNote: 'заезд с Ростовского шоссе',
  routeUrl: 'https://yandex.ru/maps/?text=' + encodeURIComponent('Краснодар, улица Седина, 23/1'),
};

export const orderTerms = {
  leadTimeDays: 3,
  holidayLeadTimeDays: 5,
  cakePricePerKg: 4000,
  cakeMinKg: 1,
  bentoWeight: '240–340 г',
  pastryMinQty: 4,
  pastryWeightG: 100,
  prepaymentPercent: 100,
  prepaymentMethod: 'переводом по номеру телефона через СБП',
  delivery: 'Яндекс Go — только по Краснодару',
  storageFridgeDays: 5,
  storageFreezerDays: 30,
  thawHours: '2–3',
};

/** General note instead of a "Можно детям" label (client decision of 2026-11-23). */
export const kidsNote =
  'Все\u00A0десерты подходят детям с\u00A03\u00A0лет, если\u00A0нет\u00A0аллергии на\u00A0орехи. Состав всегда обсуждаем с\u00A0вами индивидуально.';

/** Seasonal banner above the header; switched on manually. */
export const seasonalBanner: { enabled: boolean; text: string } = {
  enabled: false,
  text: '',
};
