/* Luxe Unisex Salon — script.js (small, plain JavaScript) */

// 1. Mobile menu open/close
const menuBtn = document.getElementById('menu-toggle');
const nav = document.getElementById('main-nav');
menuBtn.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open);
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  nav.classList.remove('open');
  menuBtn.setAttribute('aria-expanded', 'false');
}));

// 2. Service filter (All / Men / Women / Kids)
const filterButtons = document.querySelectorAll('.filter');
const services = document.querySelectorAll('.service');
function filterServices(category) {
  services.forEach(s => {
    const cats = s.dataset.category.split(' ');
    s.hidden = category !== 'all' && !cats.includes(category);
  });
  filterButtons.forEach(b => b.classList.toggle('active', b.dataset.filter === category));
}
filterButtons.forEach(b => b.addEventListener('click', () => filterServices(b.dataset.filter)));

// 3. "Book now" on a service pre-selects it in the booking form
const select = document.getElementById('service-select');
document.querySelectorAll('.svc-link').forEach(link => link.addEventListener('click', () => {
  const name = link.dataset.service;
  [...select.options].forEach(o => { if (o.text === name) select.value = o.text; });
}));

// 4. Booking date: no past dates
const dateInput = document.getElementById('date-input');
dateInput.min = new Date().toISOString().split('T')[0];

// 5. Highlight the menu link of the section being viewed
const links = document.querySelectorAll('.main-nav a');
const ids = ['home', 'about', 'services', 'stylists', 'pricing', 'book'];
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id));
  });
}, { rootMargin: '-40% 0px -55% 0px' });
ids.forEach(id => observer.observe(document.getElementById(id)));

// 6. Footer year
document.getElementById('year').textContent = new Date().getFullYear();
