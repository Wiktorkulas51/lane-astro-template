const transitionDuration = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 320;

const keepTriggerInPlace = (trigger: HTMLElement, until: number): void => {
  const startTop = trigger.getBoundingClientRect().top;

  const frame = (): void => {
    const delta = trigger.getBoundingClientRect().top - startTop;
    if (Math.abs(delta) > 0.5) window.scrollBy(0, delta);
    if (performance.now() < until) window.requestAnimationFrame(frame);
  };

  window.requestAnimationFrame(frame);
};

const initAccordions = (): void => {
  document.querySelectorAll<HTMLElement>("[data-slot=accordion]").forEach((root) => {
    if (root.dataset.scrollStabilized === "true") return;
    root.dataset.scrollStabilized = "true";

    root.addEventListener(
      "click",
      (event) => {
        const target = event.target instanceof Element ? event.target : null;
        const trigger = target?.closest<HTMLElement>("[data-slot=accordion-trigger]");
        if (!trigger || !root.contains(trigger)) return;
        keepTriggerInPlace(trigger, performance.now() + transitionDuration + 40);
      },
      true,
    );
  });
};

initAccordions();
document.addEventListener("astro:page-load", initAccordions);
