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

export const messengers: Messenger[] = [
  { id: 'vk', name: 'ВКонтакте', chatUrl: null }, // open: VK chat link
  {
    id: 'telegram',
    name: 'Telegram',
    chatUrl: 'https://t.me/elen_raw',
    telegramUsername: 'elen_raw',
  },
  { id: 'max', name: 'MAX', chatUrl: null }, // open: MAX chat link
];

export const channels = {
  telegram: 'https://t.me/rawvegan_desert_krd',
  vk: null as string | null, // open
  max: null as string | null, // open
};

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
  leadTimeDays: '2–3',
  cakePricePerKg: 4000,
  cakeMinKg: 1,
  bentoWeight: '240–340 г',
  prepaymentPercent: 100,
  delivery: 'Яндекс Go — только по Краснодару',
  storageFridgeDays: 5,
  storageFreezerDays: 30,
  thawHours: '2–3',
};

/** Seasonal banner above the header; switched on manually. */
export const seasonalBanner: { enabled: boolean; text: string } = {
  enabled: false,
  text: '',
};
