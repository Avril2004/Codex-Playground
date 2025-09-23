const navToggle = document.querySelector('.nav-toggle');
const primaryNav = document.querySelector('.primary-navigation');
const body = document.body;
const yearEl = document.getElementById('year');

if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

if (navToggle && primaryNav) {
  navToggle.addEventListener('click', () => {
    const isOpen = primaryNav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', isOpen);
    body.classList.toggle('menu-open', isOpen);
  });

  primaryNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      primaryNav.classList.remove('open');
      body.classList.remove('menu-open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

document.addEventListener('keyup', (event) => {
  if (event.key === 'Escape' && primaryNav?.classList.contains('open')) {
    primaryNav.classList.remove('open');
    body.classList.remove('menu-open');
    navToggle?.setAttribute('aria-expanded', 'false');
  }
});
