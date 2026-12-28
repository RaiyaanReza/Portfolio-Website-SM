/**
 * Two small jobs for the background: rest the loop when it is off screen,
 * and let the spotlight on the dots follow a mouse.
 */
const lessMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const mouse = window.matchMedia('(hover: hover) and (pointer: fine)');

document.querySelectorAll<HTMLElement>('[data-background]').forEach((background) => {
  new IntersectionObserver(([entry]) => {
    background.toggleAttribute('data-paused', !entry?.isIntersecting);
  }).observe(background);

  const spot = background.querySelector<HTMLElement>('[data-spotlight]');
  const area = background.parentElement;
  if (!spot || !area) return;

  let frame = 0;
  area.addEventListener('pointermove', (event) => {
    if (!mouse.matches || lessMotion.matches) return;
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      const box = area.getBoundingClientRect();
      spot.style.setProperty('--px', `${event.clientX - box.left - box.width / 2}px`);
      spot.style.setProperty('--py', `${event.clientY - box.top}px`);
      spot.style.setProperty('--follow', '1');
    });
  });
  area.addEventListener('pointerleave', () => {
    cancelAnimationFrame(frame);
    spot.style.setProperty('--follow', '0');
  });
});

export {};
