document.addEventListener('click', (event) => {
  const toggle = event.target.closest('.menu-toggle');
  const navbar = toggle?.closest('.navbar');
  if (!toggle || !navbar) return;

  const isOpen = navbar.classList.toggle('menu-open');
  toggle.setAttribute('aria-expanded', String(isOpen));
  toggle.textContent = isOpen ? '×' : '☰';
});

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-year]').forEach((item) => {
    item.textContent = new Date().getFullYear();
  });
});
