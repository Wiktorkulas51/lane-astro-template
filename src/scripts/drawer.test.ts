import { afterEach, describe, expect, it, vi } from 'vitest';

type Listener = (event: any) => void;

class FakeClassList {
  private values = new Set<string>();

  add(value: string) {
    this.values.add(value);
  }

  remove(value: string) {
    this.values.delete(value);
  }

  contains(value: string) {
    return this.values.has(value);
  }

  toggle(value: string, force?: boolean) {
    const shouldAdd = force ?? !this.values.has(value);
    if (shouldAdd) this.values.add(value);
    else this.values.delete(value);
    return shouldAdd;
  }
}

const installDomMocks = () => {
  let desktop = false;
  let activeElement: any;
  const documentListeners = new Map<string, Listener[]>();
  const windowListeners = new Map<string, Listener[]>();
  const focusableElements: any[] = [];

  const createElement = (selectors: string[] = []) => {
    const attributes = new Map<string, string>();
    const element: any = {
      attributes,
      classList: new FakeClassList(),
      isConnected: true,
      setAttribute: (name: string, value: string) => attributes.set(name, value),
      getAttribute: (name: string) => attributes.get(name) ?? null,
      closest: (selector: string) => selectors.includes(selector) ? element : null,
      focus: () => {
        if (desktop && (element === drawer || element === toggle || focusableElements.includes(element))) {
          throw new Error('A hidden element must not receive focus');
        }
        activeElement = element;
      },
    };
    return element;
  };

  const drawer = createElement();
  const toggle = createElement(['[data-navbar-toggle]']);
  const firstLink = createElement(['a[href]']);
  const lastLink = createElement();
  focusableElements.push(firstLink, lastLink);
  drawer.querySelectorAll = () => focusableElements;
  drawer.contains = (element: unknown) => focusableElements.includes(element);

  const bodyStyle: Record<string, any> = {
    removeProperty: (name: string) => {
      const value = bodyStyle[name];
      delete bodyStyle[name];
      return value ?? '';
    },
  };
  const documentMock = {
    body: { style: bodyStyle },
    get activeElement() { return activeElement; },
    set activeElement(element: unknown) { activeElement = element; },
    querySelector: (selector: string) => selector === '#site-nav-drawer' ? drawer : null,
    querySelectorAll: (selector: string) => selector === '[data-navbar-toggle]' ? [toggle] : [],
    addEventListener: (name: string, listener: Listener) => {
      const listeners = documentListeners.get(name) ?? [];
      listeners.push(listener);
      documentListeners.set(name, listeners);
    },
    // Menu ogłasza otwarcie i zamknięcie zdarzeniem, z którego korzysta płynne przewijanie.
    dispatchEvent: (event: { type: string }) => {
      (documentListeners.get(event.type) ?? []).forEach((listener) => listener(event));
      return true;
    },
  };
  const windowMock = {
    addEventListener: (name: string, listener: Listener) => {
      const listeners = windowListeners.get(name) ?? [];
      listeners.push(listener);
      windowListeners.set(name, listeners);
    },
    getComputedStyle: (element: unknown) => ({
      display: desktop && (element === drawer || element === toggle || focusableElements.includes(element))
        ? 'none'
        : 'block',
      visibility: 'visible',
    }),
  };

  activeElement = toggle;
  vi.stubGlobal('document', documentMock);
  vi.stubGlobal('window', windowMock);
  vi.stubGlobal('requestAnimationFrame', (callback: (time: number) => void) => {
    callback(0);
    return 1;
  });

  return {
    documentMock,
    documentListeners,
    drawer,
    firstLink,
    lastLink,
    setDesktop: (value: boolean) => { desktop = value; },
    toggle,
    windowListeners,
  };
};

afterEach(() => {
  vi.unstubAllGlobals();
  vi.resetModules();
});

describe('mobile drawer behavior', () => {
  it('closes after activating a nested menu link and restores focus and scrolling', async () => {
    const { documentMock, documentListeners, drawer, firstLink, toggle } = installDomMocks();
    await import('./drawer');
    const states: boolean[] = [];
    documentMock.addEventListener('drawer:toggle', (event) => states.push(event.detail));

    documentListeners.get('click')?.[0]({ target: toggle });
    expect(document.body.style.overflow).toBe('hidden');
    const nestedCardLabel = {
      closest: (selector: string) => selector === 'a[href]' ? firstLink : null,
    };
    documentListeners.get('click')?.[0]({ target: nestedCardLabel });

    expect(drawer.classList.contains('is-open')).toBe(false);
    expect(toggle.getAttribute('aria-expanded')).toBe('false');
    expect(document.body.style.overflow).toBeUndefined();
    expect(documentMock.activeElement).toBe(toggle);
    expect(states).toEqual([true, false]);
  });

  it('keeps the focus trap and Escape restoration while the drawer is visible', async () => {
    const { documentMock, documentListeners, firstLink, lastLink, toggle, windowListeners } = installDomMocks();
    await import('./drawer');
    await import('./drawer');

    expect(windowListeners.get('resize')).toHaveLength(1);
    expect(documentListeners.get('click')).toHaveLength(1);
    expect(documentListeners.get('keydown')).toHaveLength(1);

    documentListeners.get('click')?.[0]({ target: toggle });
    expect(documentMock.activeElement).toBe(firstLink);

    let prevented = false;
    documentListeners.get('keydown')?.[0]({
      key: 'Tab',
      shiftKey: true,
      preventDefault: () => { prevented = true; },
    });
    expect(prevented).toBe(true);
    expect(documentMock.activeElement).toBe(lastLink);

    documentListeners.get('keydown')?.[0]({ key: 'Escape' });
    expect(documentMock.activeElement).toBe(toggle);
    expect(toggle.getAttribute('aria-expanded')).toBe('false');
  });

  it('closes and releases focus and scroll when resizing to the hidden desktop breakpoint', async () => {
    const { documentListeners, drawer, setDesktop, toggle, windowListeners } = installDomMocks();
    await import('./drawer');

    documentListeners.get('click')?.[0]({ target: toggle });
    expect(drawer.classList.contains('is-open')).toBe(true);
    expect(toggle.getAttribute('aria-expanded')).toBe('true');

    setDesktop(true);
    windowListeners.get('resize')?.[0]({});

    expect(drawer.classList.contains('is-open')).toBe(false);
    expect(toggle.classList.contains('is-open')).toBe(false);
    expect(toggle.getAttribute('aria-expanded')).toBe('false');
    expect(document.body.style.overflow).toBeUndefined();

    let prevented = false;
    documentListeners.get('keydown')?.[0]({
      key: 'Tab',
      shiftKey: false,
      preventDefault: () => { prevented = true; },
    });
    expect(prevented).toBe(false);
  });
});
