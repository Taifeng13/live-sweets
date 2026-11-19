// Request text and messenger links for the "Заказать" dialog.
// Pure functions: used at build time and in the browser.

export type OrderContext =
  { kind: 'general' } | { kind: 'dessert'; name: string; weight?: string } | { kind: 'occasion' };

export function buildOrderMessage(context: OrderContext): string {
  switch (context.kind) {
    case 'dessert': {
      const item = context.weight ? `${context.name}, ${context.weight}` : context.name;
      return `Здравствуйте, Елена! Хочу заказать: ${item}. Дата: … Самовывоз или доставка: …`;
    }
    case 'occasion':
      return 'Здравствуйте! Хочу обсудить торт на праздник';
    default:
      return 'Здравствуйте, Елена! Хочу заказать десерт. Дата: … Самовывоз или доставка: …';
  }
}

/**
 * Telegram documents `t.me/<username>?text=<draft>` for public username links.
 * A draft starting with "@" would trigger an inline query, so a space is prepended.
 */
export function telegramChatUrl(username: string, text: string): string {
  const safe = text.startsWith('@') ? ` ${text}` : text;
  return `https://t.me/${encodeURIComponent(username)}?text=${encodeURIComponent(safe)}`;
}

/** Reads the order context from data attributes of an order button. */
export function contextFromDataset(dataset: DOMStringMap): OrderContext {
  if (dataset.orderKind === 'occasion') return { kind: 'occasion' };
  if (dataset.orderDessert) {
    return dataset.orderWeight
      ? { kind: 'dessert', name: dataset.orderDessert, weight: dataset.orderWeight }
      : { kind: 'dessert', name: dataset.orderDessert };
  }
  return { kind: 'general' };
}
