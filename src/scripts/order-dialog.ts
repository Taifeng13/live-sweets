// Opens the messenger dialog from any [data-order] button and prepares the request text.
import { buildOrderMessage, contextFromDataset, telegramChatUrl } from '../lib/order-message';

const dialog = document.querySelector<HTMLDialogElement>('#order-dialog');

if (dialog) {
  const textEl = dialog.querySelector<HTMLElement>('[data-request-text]')!;
  const statusEl = dialog.querySelector<HTMLElement>('[data-copy-status]')!;
  const links = dialog.querySelectorAll<HTMLAnchorElement>('[data-messenger]');
  let message = '';

  document.addEventListener('click', (event) => {
    const trigger = (event.target as Element).closest<HTMLElement>('[data-order]');
    if (!trigger) return;
    event.preventDefault();
    message = buildOrderMessage(contextFromDataset(trigger.dataset));
    textEl.textContent = message;
    statusEl.textContent = '';
    for (const link of links) {
      const username = link.dataset.telegramUsername;
      if (username) link.href = telegramChatUrl(username, message);
    }
    dialog.showModal();
  });

  // Messengers without a pre-fill parameter: copy the text first, then the link opens the chat.
  for (const link of links) {
    if (link.dataset.telegramUsername) continue;
    link.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(message);
        statusEl.textContent = 'Текст заявки скопирован — вставьте его в чат.';
      } catch {
        statusEl.textContent = 'Скопируйте текст заявки выше и вставьте его в чат.';
      }
    });
  }

  // Close when clicking on the backdrop.
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
}
