/*
 * i18n sin dependencias para el portfolio.
 *
 * Marcado:
 *   data-i18n="clave"        -> textContent
 *   data-i18n-html="clave"   -> innerHTML (solo textos propios con <strong>, <em>, <br>...)
 *   data-i18n-attr="atributo:clave;atributo:clave" -> atributos (placeholder, aria-label, content...)
 *
 * Idioma: ?lang=xx  >  localStorage  >  español por defecto.
 * El HTML ya trae el texto en español, así que el sitio se lee aunque falle JS.
 */
(function () {
  'use strict';

  var DEFAULT_LANG = 'es';
  var STORAGE_KEY = 'zorcedev-lang';

  var dict = {
    es: {
      // — Común —
      'nav.label': 'Navegación principal',
      'nav.about': 'Sobre mí',
      'nav.work': 'Proyectos',
      'nav.contact': 'Contacto',
      'lang.label': 'Idioma',
      'footer.note': '© 2026 · César Traver · Desarrollador junior',
      'cv.download': 'Descargar CV',
      'meta.home.title': 'César Traver (ZorCeDev) — Desarrollador junior · Automatización, IA y full stack',
      'meta.home.desc': 'Desarrollador junior en Castellón especializado en automatización con n8n, IA y desarrollo full stack, con experiencia en videojuegos y realidad virtual.',
      'meta.work.title': 'Proyectos — César Traver (ZorCeDev)',
      'meta.work.desc': 'Proyectos de César Traver: ColorlessBox, automatizaciones con n8n, agentes de IA, la app Nova Routine, assets de Unity y videojuegos.',
      'meta.contact.title': 'Contacto — César Traver (ZorCeDev)',
      'meta.contact.desc': 'Contacta con César Traver, desarrollador junior de automatización, IA y full stack en Castellón. CV, LinkedIn, GitHub y formulario de contacto.'
    },
    en: {
      // — Common —
      'nav.label': 'Main navigation',
      'nav.about': 'About',
      'nav.work': 'Projects',
      'nav.contact': 'Contact',
      'lang.label': 'Language',
      'footer.note': '© 2026 · César Traver · Junior Developer',
      'cv.download': 'Download CV',
      'meta.home.title': 'César Traver (ZorCeDev) — Junior Developer · Automation, AI & Full Stack',
      'meta.home.desc': 'Junior developer based in Castellón, Spain, focused on n8n automation, AI and full-stack development, with a background in games and virtual reality.',
      'meta.work.title': 'Projects — César Traver (ZorCeDev)',
      'meta.work.desc': 'Projects by César Traver: ColorlessBox, n8n automations, AI agents, the Nova Routine app, Unity assets and games.',
      'meta.contact.title': 'Contact — César Traver (ZorCeDev)',
      'meta.contact.desc': 'Get in touch with César Traver, a junior automation, AI and full-stack developer in Castellón, Spain. CV, LinkedIn, GitHub and contact form.'
    }
  };

  var current = DEFAULT_LANG;
  var storageWorks = true;

  function isSupported(lang) {
    return Object.prototype.hasOwnProperty.call(dict, lang);
  }

  function readStored() {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch (e) {
      storageWorks = false;
      return null;
    }
  }

  function store(lang) {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
      storageWorks = true;
    } catch (e) {
      storageWorks = false;
    }
  }

  function readQuery() {
    try {
      var lang = new URLSearchParams(window.location.search).get('lang');
      return lang ? lang.toLowerCase() : null;
    } catch (e) {
      return null;
    }
  }

  function t(key) {
    var table = dict[current] || dict[DEFAULT_LANG];
    if (Object.prototype.hasOwnProperty.call(table, key)) return table[key];
    if (Object.prototype.hasOwnProperty.call(dict[DEFAULT_LANG], key)) return dict[DEFAULT_LANG][key];
    return key;
  }

  // Si localStorage no está disponible, el idioma viaja en los enlaces internos.
  function syncInternalLinks() {
    if (storageWorks) return;
    document.querySelectorAll('a[href]').forEach(function (a) {
      var href = a.getAttribute('href');
      var match = /^(index|products|links)\.html(?:\?[^#]*)?(#.*)?$/.exec(href);
      if (!match) return;
      var hash = match[2] || '';
      a.setAttribute('href', match[1] + '.html' + (current === DEFAULT_LANG ? '' : '?lang=' + current) + hash);
    });
  }

  function apply() {
    document.documentElement.lang = current;

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      el.textContent = t(el.getAttribute('data-i18n'));
    });
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      el.innerHTML = t(el.getAttribute('data-i18n-html'));
    });
    document.querySelectorAll('[data-i18n-attr]').forEach(function (el) {
      el.getAttribute('data-i18n-attr').split(';').forEach(function (pair) {
        var parts = pair.split(':');
        if (parts.length === 2) el.setAttribute(parts[0].trim(), t(parts[1].trim()));
      });
    });

    document.querySelectorAll('[data-lang-switch]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('data-lang-switch') === current));
    });

    syncInternalLinks();
    document.dispatchEvent(new CustomEvent('langchange', { detail: { lang: current } }));
  }

  function setLang(lang) {
    if (!isSupported(lang)) return;
    current = lang;
    store(lang);
    // Quita ?lang= de la URL para que al recargar mande la elección guardada.
    if (storageWorks) {
      try {
        var url = new URL(window.location.href);
        if (url.searchParams.has('lang')) {
          url.searchParams.delete('lang');
          history.replaceState(null, '', url.pathname + url.search + url.hash);
        }
      } catch (e) { /* file:// u otros contextos sin history: no pasa nada */ }
    }
    apply();
  }

  // Inicio: ?lang= manda y se guarda; si no, lo guardado; si no, español.
  var fromQuery = readQuery();
  var stored = readStored();
  if (isSupported(fromQuery)) {
    current = fromQuery;
    store(fromQuery);
  } else if (isSupported(stored)) {
    current = stored;
  }

  document.querySelectorAll('[data-lang-switch]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      setLang(btn.getAttribute('data-lang-switch'));
    });
  });

  apply();

  window.I18N = {
    t: t,
    setLang: setLang,
    get lang() { return current; }
  };
})();
