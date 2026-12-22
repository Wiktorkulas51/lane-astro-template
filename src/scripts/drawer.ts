// Why: mobile drawer behavior lives in a module so Layout stays a thin shell.
// Listeners use event delegation on document and re-query the DOM on every
// event, so they survive Astro View Transitions swaps and never double-bind
// when scripts re-execute after navigation.

let previouslyFocused: HTMLElement | null = null;

const getDrawer = () => document.querySelector<HTMLElement>('#site-nav-drawer');

const getFocusableElements = (container: HTMLElement | null): HTMLElement[] => container
  ? Array.from(container.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'))
  : [];

const isVisible = (element: HTMLElement) => {
  const style = window.getComputedStyle(element);
  return style.display !== 'none' && style.visibility !== 'hidden';
};

const setToggleState = (isOpen: boolean) => {
  document.querySelectorAll<HTMLButtonElement>('[data-navbar-toggle]').forEach((toggle) => {
    toggle.setAttribute('aria-expanded', String(isOpen));
    toggle.classList.toggle('is-open', isOpen);
  });
  // Inne moduły (np. płynne przewijanie) reagują na otwarcie menu bez bezpośredniej zależności.
  document.dispatchEvent(new CustomEvent('drawer:toggle', { detail: isOpen }));
};

const closeDrawer = () => {
  const drawer = getDrawer();
  setToggleState(false);
  drawer?.classList.remove('is-open');
  document.body.style.removeProperty('overflow');
  const focusTarget = previouslyFocused;
  previouslyFocused = null;
  if (focusTarget?.isConnected && isVisible(focusTarget)) focusTarget.focus();
};

const openDrawer = () => {
  const drawer = getDrawer();
  if (!drawer) return;
  previouslyFocused = document.activeElement as HTMLElement | null;
  drawer.classList.add('is-open');
  setToggleState(true);
  document.body.style.overflow = 'hidden';
  requestAnimationFrame(() => getFocusableElements(drawer)[0]?.focus());
};

const isDrawerOpen = () => getDrawer()?.classList.contains('is-open') ?? false;

const closeHiddenDrawer = () => {
  const drawer = getDrawer();
  if (drawer?.classList.contains('is-open') && !isVisible(drawer)) closeDrawer();
};

// Gdy breakpoint ukryje drawer, nie może on dalej blokować scrolla ani fokusu.
window.addEventListener('resize', closeHiddenDrawer);

document.addEventListener('click', (event) => {
  const target = event.target as HTMLElement;
  if (target.closest('[data-navbar-toggle]')) {
    if (isDrawerOpen()) closeDrawer();
    else openDrawer();
    return;
  }
  if (target.closest('[data-navbar-close]')) {
    closeDrawer();
    return;
  }
  const link = target.closest<HTMLAnchorElement>('a[href]');
  if (isDrawerOpen() && link && getDrawer()?.contains(link)) {
    closeDrawer();
    return;
  }
  const subToggle = target.closest('[data-navbar-sub-toggle]');
  if (subToggle) {
    const item = subToggle.closest('[data-drawer-item]');
    const isOpen = item?.classList.toggle('is-open') ?? false;
    subToggle.setAttribute('aria-expanded', String(isOpen));
  }
});

document.addEventListener('keydown', (event) => {
  const drawer = getDrawer();
  if (!drawer?.classList.contains('is-open')) return;
  if (!isVisible(drawer)) {
    closeDrawer();
    return;
  }
  if (event.key === 'Escape') {
    closeDrawer();
    return;
  }
  if (event.key === 'Tab') {
    const focusable = getFocusableElements(drawer);
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (!first || !last) return;
    if (!drawer.contains(document.activeElement)) {
      event.preventDefault();
      first.focus();
    } else if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }
});

export {};
