// Menu filters: hide non-matching cards and keep the state in the URL query.
import {
  matches,
  parseFilterState,
  serializeFilterState,
  type FilterState,
} from '../lib/menu-filter';

const form = document.querySelector<HTMLFormElement>('[data-filters]');
const cards = [...document.querySelectorAll<HTMLElement>('[data-dessert-card]')];
const groups = [...document.querySelectorAll<HTMLElement>('[data-group]')];
const empty = document.querySelector<HTMLElement>('[data-empty]');
const count = document.querySelector<HTMLElement>('[data-result-count]');

function readForm(f: HTMLFormElement): FilterState {
  const data = new FormData(f);
  return {
    category: String(data.get('category') ?? ''),
    for: data.getAll('for').map(String),
    free: data.getAll('free').map(String),
  };
}

function writeForm(f: HTMLFormElement, state: FilterState) {
  for (const input of f.querySelectorAll<HTMLInputElement>('input')) {
    if (input.name === 'category') input.checked = input.value === state.category;
    if (input.name === 'for') input.checked = state.for.includes(input.value);
    if (input.name === 'free') input.checked = state.free.includes(input.value);
  }
}

function apply(state: FilterState) {
  let visible = 0;
  for (const card of cards) {
    const ok = matches(
      {
        category: card.dataset.category ?? '',
        labels: (card.dataset.labels ?? '').split(' ').filter(Boolean),
        free: (card.dataset.free ?? '').split(' ').filter(Boolean),
      },
      state,
    );
    card.hidden = !ok;
    if (ok) visible++;
  }
  for (const group of groups) {
    group.hidden = !group.querySelector('[data-dessert-card]:not([hidden])');
  }
  if (empty) empty.hidden = visible > 0;
  if (count) count.textContent = `Найдено десертов: ${visible}`;
}

if (form) {
  const initial = parseFilterState(location.search);
  // Ignore unknown categories in the URL.
  if (!form.querySelector(`input[name="category"][value="${CSS.escape(initial.category)}"]`)) {
    initial.category = '';
  }
  writeForm(form, initial);
  apply(initial);

  form.addEventListener('change', () => {
    const state = readForm(form);
    apply(state);
    history.replaceState(null, '', location.pathname + serializeFilterState(state));
  });
  form.addEventListener('submit', (e) => e.preventDefault());
}
