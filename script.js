const nav = document.querySelector('.nav');
const menuToggle = document.querySelector('.mobile-toggle');

menuToggle?.addEventListener('click', () => {
  const open = nav.classList.toggle('menu-open');
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.textContent = open ? '×' : '☰';
});

document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
  const id = a.getAttribute('href');
  if (id.length > 1) {
    e.preventDefault();
    document.querySelector(id)?.scrollIntoView({behavior: 'smooth'});
    nav?.classList.remove('menu-open');
    if (menuToggle) {
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.textContent = '☰';
    }
  }
}));
