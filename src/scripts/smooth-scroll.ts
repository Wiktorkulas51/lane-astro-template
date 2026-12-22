// Why: jedna instancja Lenis na całą sesję, bo ClientRouter podmienia tylko treść strony,
// a skrypty modułowe uruchamiają się raz. Przy ograniczonym ruchu zostaje natywne przewijanie.
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!prefersReducedMotion) {
  const lenis = new Lenis({ autoRaf: true });

  // Po zmianie strony nowa treść ma inną wysokość, a przewinięcie musi zacząć się od góry.
  document.addEventListener('astro:after-swap', () => {
    // ClientRouter podmienia atrybuty <html>, więc klasa, od której zależą style Lenis, znika.
    document.documentElement.classList.add('lenis');
    lenis.scrollTo(0, { immediate: true, force: true });
    lenis.resize();
  });

  // Otwarte menu mobilne blokuje przewijanie strony pod spodem.
  document.addEventListener('drawer:toggle', (event) => {
    if ((event as CustomEvent<boolean>).detail) lenis.stop();
    else lenis.start();
  });
}

export {};
