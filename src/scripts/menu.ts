/** The phone menu. Newer browsers open it without this; older ones need it. */
const menu = document.querySelector<HTMLDialogElement>('#site-menu');

if (menu) {
  document.querySelectorAll('[data-menu-open]').forEach((button) =>
    button.addEventListener('click', () => {
      if (!menu.open) menu.showModal();
    }),
  );
  // A link to a place on the same page must not leave the menu covering it.
  menu.addEventListener('click', (event) => {
    if ((event.target as Element).closest('a')) menu.close();
  });
  window.matchMedia('(min-width: 900px)').addEventListener('change', (event) => {
    if (event.matches) menu.close();
  });
}

export {};
