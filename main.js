// URL del webhook de n8n que recibe el formulario de contacto (POST con JSON).
const CONTACT_WEBHOOK_URL = 'https://api.colorlessbox.net/webhook/portfolio-contacto';
const CONTACT_EMAIL = 'cesartraver@gmail.com';
const CONTACT_TIMEOUT_MS = 15000;

function t(key) {
  return window.I18N ? window.I18N.t(key) : key;
}

// — Animaciones .reveal —
const observer = new IntersectionObserver((entries) => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add('visible'), i * 80);
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.08 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// — Filtros de proyectos (products.html) —
const filterButtons = document.querySelectorAll('.filter-btn[data-filter]');
const workCards = document.querySelectorAll('.work-card[data-category]');
const workCount = document.getElementById('work-count');
let activeFilter = 'all';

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

// — Formulario de contacto (links.html) —
const contactForm = document.getElementById('contact-form');

if (contactForm) {
  const fields = {
    name: contactForm.elements.name,
    email: contactForm.elements.email,
    message: contactForm.elements.message
  };
  const honeypot = contactForm.elements.website;
  const submitBtn = contactForm.querySelector('.form-submit');
  const statusEl = document.getElementById('cf-status');
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  // Estado: idle | sending | sent | error. Se guarda para poder re-pintarlo al cambiar de idioma.
  let state = 'idle';
  let fieldErrors = {};
  let resetTimer = null;

  function validate() {
    const errors = {};
    const name = fields.name.value.trim();
    const email = fields.email.value.trim();
    const message = fields.message.value.trim();

    if (!name) errors.name = 'form.err.name.required';
    else if (name.length < 2) errors.name = 'form.err.name.short';

    if (!email) errors.email = 'form.err.email.required';
    else if (!EMAIL_RE.test(email)) errors.email = 'form.err.email.invalid';

    if (!message) errors.message = 'form.err.message.required';
    else if (message.length < 10) errors.message = 'form.err.message.short';

    return errors;
  }

  function renderFieldErrors() {
    Object.keys(fields).forEach(key => {
      const input = fields[key];
      const errorEl = document.getElementById('cf-' + key + '-error');
      const errorKey = fieldErrors[key];
      if (errorKey) {
        input.setAttribute('aria-invalid', 'true');
        errorEl.textContent = t(errorKey);
        errorEl.hidden = false;
      } else {
        input.removeAttribute('aria-invalid');
        errorEl.textContent = '';
        errorEl.hidden = true;
      }
    });
  }

  function renderStatus() {
    statusEl.className = 'form-status';
    statusEl.replaceChildren();

    if (state === 'sent') {
      statusEl.classList.add('is-ok');
      statusEl.textContent = t('form.status.sent');
    } else if (state === 'error') {
      // Mensaje con el correo como alternativa, montado con nodos (sin innerHTML).
      statusEl.classList.add('is-error');
      const parts = t('form.status.error').split('{email}');
      const link = document.createElement('a');
      link.href = 'mailto:' + CONTACT_EMAIL;
      link.textContent = CONTACT_EMAIL;
      statusEl.append(parts[0] || '', link, parts[1] || '');
    }
  }

  function renderButton() {
    const labels = {
      idle: 'form.submit',
      sending: 'form.sending',
      sent: 'form.sent',
      error: 'form.retry'
    };
    submitBtn.textContent = t(labels[state]);
    submitBtn.disabled = state === 'sending' || state === 'sent';
    submitBtn.classList.toggle('is-sent', state === 'sent');
    submitBtn.classList.toggle('is-error', state === 'error');
    contactForm.setAttribute('aria-busy', String(state === 'sending'));
  }

  function setState(next) {
    state = next;
    clearTimeout(resetTimer);
    renderButton();
    renderStatus();
    if (state === 'sent') {
      // El botón vuelve a estar disponible; el aviso de "recibido" se queda.
      resetTimer = setTimeout(() => {
        state = 'idle';
        renderButton();
      }, 5000);
    }
  }

  async function send(payload) {
    if (!/^https?:\/\//i.test(CONTACT_WEBHOOK_URL)) {
      // Webhook sin configurar: no hay a dónde enviar.
      return false;
    }
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), CONTACT_TIMEOUT_MS);
    try {
      const res = await fetch(CONTACT_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: controller.signal
      });
      return res.ok; // solo 2xx cuenta como enviado
    } catch (err) {
      return false;
    } finally {
      clearTimeout(timeout);
    }
  }

  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (state === 'sending') return;

    // Honeypot relleno: es un bot, no se envía nada.
    if (honeypot && honeypot.value.trim() !== '') return;

    fieldErrors = validate();
    renderFieldErrors();
    const firstInvalid = Object.keys(fields).find(key => fieldErrors[key]);
    if (firstInvalid) {
      fields[firstInvalid].focus();
      return;
    }

    setState('sending');
    const ok = await send({
      name: fields.name.value.trim(),
      email: fields.email.value.trim(),
      message: fields.message.value.trim(),
      lang: window.I18N ? window.I18N.lang : document.documentElement.lang,
      page: window.location.pathname.split('/').pop() || 'index.html',
      website: honeypot ? honeypot.value : '' // honeypot: el servidor también descarta si viene relleno
    });

    if (ok) {
      contactForm.reset();
      setState('sent');
    } else {
      setState('error');
    }
  });

  // Al corregir un campo, su error desaparece.
  Object.keys(fields).forEach(key => {
    fields[key].addEventListener('input', () => {
      if (fieldErrors[key]) {
        delete fieldErrors[key];
        renderFieldErrors();
      }
    });
  });

  document.addEventListener('langchange', () => {
    renderButton();
    renderStatus();
    renderFieldErrors();
  });

  renderButton();
}
