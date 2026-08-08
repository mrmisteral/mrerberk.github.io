const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
reveals.forEach(item => observer.observe(item));

document.getElementById('year').textContent = new Date().getFullYear();

const filter = document.getElementById('projectFilter');
const cards = document.querySelectorAll('.project-card');
if (filter) {
  filter.addEventListener('input', () => {
    const query = filter.value.toLowerCase().trim();
    cards.forEach(card => {
      const haystack = `${card.textContent} ${card.dataset.keywords}`.toLowerCase();
      card.style.display = haystack.includes(query) ? '' : 'none';
    });
  });
}
