/**
 * Light and dark. The theme follows the device until the visitor picks one.
 * The new theme spreads in a circle from the button that was pressed.
 */
type Theme = 'light' | 'dark';

const root = document.documentElement;
const toggles = document.querySelectorAll<HTMLButtonElement>('[data-theme-toggle]');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
const lessMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

const current = (): Theme => (root.dataset.theme === 'light' ? 'light' : 'dark');

function apply(theme: Theme) {
  root.dataset.theme = theme;
  const next = theme === 'dark' ? 'light' : 'dark';
  toggles.forEach((toggle) => toggle.setAttribute('aria-label', `Switch to ${next} theme`));
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute('content', theme === 'dark' ? '#150b26' : '#f7f5fc');
}

function stored(): string | null {
  try {
    return localStorage.getItem('theme');
  } catch {
    return null;
  }
}

function switchFrom(button: HTMLButtonElement) {
  const next: Theme = current() === 'dark' ? 'light' : 'dark';
  try {
    localStorage.setItem('theme', next);
  } catch {
    // Storage can be blocked. The choice then lasts for this page only.
  }

  if (!document.startViewTransition || lessMotion.matches) {
    apply(next);
    return;
  }

  const box = button.getBoundingClientRect();
  const x = box.left + box.width / 2;
  const y = box.top + box.height / 2;
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

  root.classList.add('theme-switching');
  const transition = document.startViewTransition(() => apply(next));
  transition.ready
    .then(() => {
      root.animate(
        { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 600, easing: 'ease-in-out', pseudoElement: '::view-transition-new(root)' },
      );
    })
    .catch(() => {
      // The browser skipped the transition. The theme has still changed.
    });
  transition.finished.finally(() => root.classList.remove('theme-switching'));
}

toggles.forEach((toggle) => toggle.addEventListener('click', () => switchFrom(toggle)));
prefersDark.addEventListener('change', (event) => {
  if (!stored()) apply(event.matches ? 'dark' : 'light');
});
apply(current());

export {};
