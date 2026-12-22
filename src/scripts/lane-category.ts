// Wybrana kategoria prawa jazdy jest stanem całej strony: przełącznik w nawigacji,
// zakładki cennika i tablica terminów pokazują tę samą kategorię. Stan żyje w atrybucie
// <html data-cat> i w localStorage, a nasłuchy są delegowane na document, więc przetrwają
// podmianę DOM przez Astro View Transitions.

const KEY = 'lane-category';
const CATEGORIES = ['a', 'b', 'c', 'be'] as const;
type Category = (typeof CATEGORIES)[number];
const DEFAULT: Category = 'b';

const isCategory = (value: unknown): value is Category => CATEGORIES.includes(value as Category);

const readStored = (): Category => {
  try {
    const stored = localStorage.getItem(KEY);
    return isCategory(stored) ? stored : DEFAULT;
  } catch {
    return DEFAULT;
  }
};

// Magic line: tło przesuwa się pod aktywny przycisk zamiast zmieniać kolor przycisku.
const placeIndicator = (group: HTMLElement) => {
  const indicator = group.querySelector<HTMLElement>('[data-seg-indicator]');
  const active = group.querySelector<HTMLElement>('[data-cat-btn][aria-pressed="true"], [data-cat-btn][aria-selected="true"]');
  if (!indicator || !active) return;
  indicator.style.setProperty('--seg-x', `${active.offsetLeft}px`);
  indicator.style.setProperty('--seg-w', `${active.offsetWidth}px`);
  indicator.dataset.ready = 'true';
};

// Rows outside a board (the mobile menu's next start) always follow the selected category.
const filterRows = (cat: Category) => {
  // The visible order index drives the staggered entrance after a category change.
  const order = new Map<Element | null, number>();
  document.querySelectorAll<HTMLElement>('[data-cat-row]').forEach((row) => {
    const showAll = row.closest('[data-cat-board]')?.querySelector('[data-board-all][aria-pressed="true"]');
    row.hidden = !showAll && row.dataset.catRow !== cat;
    if (row.hidden) return;
    const parent = row.parentElement;
    const index = order.get(parent) ?? 0;
    row.style.setProperty('--i', String(index));
    order.set(parent, index + 1);
  });

  document.querySelectorAll<HTMLElement>('[data-cat-empty]').forEach((empty) => {
    const board = empty.closest('[data-cat-board]');
    const anyVisible = board?.querySelector('[data-cat-row]:not([hidden])');
    empty.hidden = Boolean(anyVisible);
  });
};

const apply = (cat: Category, { focus = false } = {}) => {
  document.documentElement.dataset.cat = cat;

  document.querySelectorAll<HTMLElement>('[data-cat-btn]').forEach((button) => {
    const on = button.dataset.catBtn === cat;
    if (button.getAttribute('role') === 'tab') {
      button.setAttribute('aria-selected', String(on));
      button.tabIndex = on ? 0 : -1;
      if (on && focus && button.closest('[role="tablist"]')?.contains(document.activeElement)) button.focus();
    } else {
      button.setAttribute('aria-pressed', String(on));
    }
  });

  // Panele w grupie: gdy grupa nie ma wybranej kategorii (np. strona C i B+E przy wyborze B),
  // zostaje widoczny jej pierwszy panel, żeby sekcja nie zniknęła.
  document.querySelectorAll<HTMLElement>('[data-cat-group]').forEach((group) => {
    const panels = Array.from(group.querySelectorAll<HTMLElement>('[data-cat-panel]'));
    const target = panels.some((panel) => panel.dataset.catPanel === cat) ? cat : panels[0]?.dataset.catPanel;
    panels.forEach((panel) => {
      panel.hidden = panel.dataset.catPanel !== target;
    });
    group.querySelectorAll<HTMLElement>('[data-cat-btn]').forEach((button) => {
      const on = button.dataset.catBtn === target;
      button.setAttribute('aria-selected', String(on));
      button.tabIndex = on ? 0 : -1;
    });
  });

  // Choosing a category always leaves the board's "all categories" mode.
  document.querySelectorAll<HTMLElement>('[data-board-all]').forEach((button) => button.setAttribute('aria-pressed', 'false'));
  filterRows(cat);

  document.querySelectorAll<HTMLElement>('[data-cat-label]').forEach((label) => {
    const text = label.dataset[`label${cat.toUpperCase()}` as 'labelA'];
    if (text) label.textContent = text;
  });

  document.querySelectorAll<HTMLElement>('[data-seg]').forEach(placeIndicator);
  document.dispatchEvent(new CustomEvent('lane:category', { detail: cat }));
};

const set = (cat: Category, options?: { focus?: boolean }) => {
  try {
    localStorage.setItem(KEY, cat);
  } catch {
    /* tryb prywatny: stan zostaje tylko na tej stronie */
  }
  apply(cat, options);
};

// Entrance motion only follows a visitor's choice, so the first render and forced category pages stay still.
const markMoved = () => {
  document.documentElement.dataset.catMoved = '';
};

document.addEventListener('click', (event) => {
  const button = (event.target as HTMLElement).closest<HTMLElement>('[data-cat-btn]');
  if (!button || !isCategory(button.dataset.catBtn)) return;
  markMoved();
  set(button.dataset.catBtn);
});

document.addEventListener('click', (event) => {
  const button = (event.target as HTMLElement).closest<HTMLElement>('[data-board-all]');
  if (!button) return;
  button.setAttribute('aria-pressed', String(button.getAttribute('aria-pressed') !== 'true'));
  const cat = document.documentElement.dataset.cat;
  filterRows(isCategory(cat) ? cat : DEFAULT);
});

// Zakładki: strzałki przełączają kategorie zgodnie z wzorcem ARIA tabs.
document.addEventListener('keydown', (event) => {
  const tab = (event.target as HTMLElement).closest<HTMLElement>('[role="tab"][data-cat-btn]');
  if (!tab || !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
  const tabs = Array.from(tab.closest('[role="tablist"]')?.querySelectorAll<HTMLElement>('[role="tab"][data-cat-btn]') ?? []);
  const index = tabs.indexOf(tab);
  let next = index;
  if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
  if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
  if (event.key === 'Home') next = 0;
  if (event.key === 'End') next = tabs.length - 1;
  event.preventDefault();
  const cat = tabs[next]?.dataset.catBtn;
  if (isCategory(cat)) {
    markMoved();
    set(cat, { focus: true });
  }
});

// Strona kategorii (np. kurs A) ustawia swoją kategorię jako wybraną.
const init = () => {
  const forced = document.querySelector<HTMLElement>('[data-cat-force]')?.dataset.catForce;
  if (isCategory(forced)) set(forced);
  else apply(readStored());
};

let resizeFrame: number | undefined;
window.addEventListener('resize', () => {
  if (resizeFrame) cancelAnimationFrame(resizeFrame);
  resizeFrame = requestAnimationFrame(() => document.querySelectorAll<HTMLElement>('[data-seg]').forEach(placeIndicator));
});

document.addEventListener('astro:page-load', init);
// Fonty zmieniają szerokość przycisków po załadowaniu, więc wskaźnik liczymy jeszcze raz.
document.fonts?.ready.then(() => document.querySelectorAll<HTMLElement>('[data-seg]').forEach(placeIndicator));
init();

export {};
