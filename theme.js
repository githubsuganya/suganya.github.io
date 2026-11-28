try {
  if (localStorage.getItem('portfolio-theme') === 'dark') {
    document.documentElement.dataset.theme = 'dark';
  }
} catch {
  // Use the default palette when storage is unavailable.
}

document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.getElementById('themeToggle');
  if (!toggle) return;

  const root = document.documentElement;
  toggle.setAttribute('aria-pressed', String(root.dataset.theme === 'dark'));
  toggle.addEventListener('click', () => {
    const nextTheme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = nextTheme;
    toggle.setAttribute('aria-pressed', String(nextTheme === 'dark'));
    try {
      localStorage.setItem('portfolio-theme', nextTheme);
    } catch {
      // The theme still applies to the current page.
    }
  });
});

document.addEventListener('DOMContentLoaded', () => {
  const button = document.querySelector('.site-menu-toggle');
  if (!button) return;

  const header = button.closest('.site-header-inner');
  const menu = document.getElementById(button.getAttribute('aria-controls'));
  const mobile = window.matchMedia('(max-width: 840px)');
  const isOpen = () => button.getAttribute('aria-expanded') === 'true';
  const setOpen = open => button.setAttribute('aria-expanded', String(open));

  header.dataset.menuReady = '';
  button.addEventListener('click', () => setOpen(!isOpen()));
  menu.addEventListener('click', event => {
    if (isOpen() && event.target.closest('a')) setOpen(false);
  });
  document.addEventListener('click', event => {
    if (isOpen() && !header.contains(event.target)) setOpen(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || !isOpen()) return;
    setOpen(false);
    button.focus();
  });
  mobile.addEventListener('change', () => setOpen(false));
});
