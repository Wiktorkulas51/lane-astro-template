import {
  ShaderMount,
  ShaderFitOptions,
  defaultObjectSizing,
  meshGradientFragmentShader,
} from '@paper-design/shaders';

// Kolory shadera bierzemy z tokenów motywu, żeby zmiana palety szablonu zmieniała też tło hero.
const COLOR_TOKENS = ['--shader-color-1', '--shader-color-2', '--shader-color-3', '--shader-color-4'];

// Tokeny mogą zawierać color-mix(), którego biblioteka nie parsuje, więc rozwiązujemy kolor przez przeglądarkę i piksel canvasu.
const probe = document.createElement('canvas').getContext('2d', { willReadFrequently: true });

const resolveColor = (element: HTMLElement, token: string): number[] | null => {
  if (!probe) return null;
  const holder = document.createElement('span');
  holder.style.color = `var(${token})`;
  holder.style.display = 'none';
  element.append(holder);
  const computed = getComputedStyle(holder).color;
  holder.remove();
  if (!computed) return null;
  probe.clearRect(0, 0, 1, 1);
  probe.fillStyle = computed;
  probe.fillRect(0, 0, 1, 1);
  const [r, g, b, a] = probe.getImageData(0, 0, 1, 1).data;
  return [r / 255, g / 255, b / 255, a / 255];
};

const readColors = (element: HTMLElement) =>
  COLOR_TOKENS.map((token) => resolveColor(element, token)).filter((color): color is number[] => color !== null);

const mounts = new WeakMap<HTMLElement, ShaderMount>();
let observer: IntersectionObserver | null = null;

const clearObserver = () => {
	observer?.disconnect();
	observer = null;
};

const mount = (element: HTMLElement) => {
  if (mounts.has(element)) return;
  const colors = readColors(element);
  if (colors.length < 2) return;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  try {
    const shader = new ShaderMount(
      element,
      meshGradientFragmentShader,
      {
        u_colors: colors,
        u_colorsCount: colors.length,
        u_distortion: 0.8,
        u_swirl: 0.15,
        u_grainMixer: 0,
        u_grainOverlay: 0.06,
        u_fit: ShaderFitOptions.cover,
        u_scale: defaultObjectSizing.scale,
        u_rotation: defaultObjectSizing.rotation,
        u_originX: defaultObjectSizing.originX,
        u_originY: defaultObjectSizing.originY,
        u_offsetX: defaultObjectSizing.offsetX,
        u_offsetY: defaultObjectSizing.offsetY,
        u_worldWidth: defaultObjectSizing.worldWidth,
        u_worldHeight: defaultObjectSizing.worldHeight,
      },
      undefined,
      reduceMotion ? 0 : 0.18,
      2000,
      1,
    );
    mounts.set(element, shader);
    element.dataset.shaderReady = '';
  } catch {
    // Bez WebGL zostaje statyczne tło z CSS, strona działa dalej.
  }
};

const init = () => {
	clearObserver();
  const elements = document.querySelectorAll<HTMLElement>('[data-shader-backdrop]');
  if (!elements.length) return;
  // Shader startuje dopiero blisko widoku, żeby nie obciążać ładowania strony.
	const pageObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        mount(entry.target as HTMLElement);
				pageObserver.unobserve(entry.target);
      }
    },
    { rootMargin: '200px' },
  );
	observer = pageObserver;
	elements.forEach((element) => pageObserver.observe(element));
};

init();
document.addEventListener('astro:before-swap', clearObserver);
document.addEventListener('astro:page-load', init);
