const observer = new IntersectionObserver((entries) => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add('visible'), i * 80);
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.08 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

const contactForm = document.querySelector('.form');
if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const btn = e.target.querySelector('button[type="submit"]');
    btn.textContent = 'Sent ✓';
    btn.style.background = '#5a9a5a';
    btn.disabled = true;
    setTimeout(() => {
      btn.textContent = 'Send Message →';
      btn.style.background = '';
      btn.disabled = false;
      e.target.reset();
    }, 3000);
  });
}

// — Filtros de proyectos (products.html) —
const filterButtons = document.querySelectorAll('.filter-btn[data-filter]');
const workCards = document.querySelectorAll('.work-card[data-category]');
const workCount = document.getElementById('work-count');
let activeFilter = 'all';

function t(key) {
  return window.I18N ? window.I18N.t(key) : key;
}

function updateWorkCount(visible) {
  if (!workCount) return;
  workCount.textContent = visible === 1 ? t('work.count.one') : t('work.count.other').replace('{n}', visible);
}

function applyFilter(filter) {
  activeFilter = filter;
  let visible = 0;
  workCards.forEach(card => {
    const categories = card.dataset.category.split(' ');
    const show = filter === 'all' || categories.includes(filter);
    card.hidden = !show;
    if (show) visible++;
  });
  filterButtons.forEach(btn => btn.setAttribute('aria-pressed', String(btn.dataset.filter === filter)));
  updateWorkCount(visible);
}

if (filterButtons.length) {
  filterButtons.forEach(btn => btn.addEventListener('click', () => applyFilter(btn.dataset.filter)));
  applyFilter('all');
  document.addEventListener('langchange', () => applyFilter(activeFilter));
}
