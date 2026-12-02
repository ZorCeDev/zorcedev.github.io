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
      'meta.contact.desc': 'Contacta con César Traver, desarrollador junior de automatización, IA y full stack en Castellón. CV, LinkedIn, GitHub y formulario de contacto.',

      // — Inicio (index.html) —
      'home.hero.tag': 'Desarrollador junior · Automatización, IA y full stack',
      'home.hero.title': 'Construyo herramientas<br><span class="dim">que resuelven problemas</span><br><span class="hi">y hacen el trabajo solas.</span>',
      'home.hero.sub': 'Soy César Traver (ZorCeDev), desarrollador junior en Castellón. Me dedico a la <strong>automatización con n8n e IA, desarrollo full stack y apps</strong>, y vengo de <em>los videojuegos y la realidad virtual</em>.',
      'home.hero.cta.work': 'Ver proyectos →',
      'home.hero.cta.contact': 'Contacto',
      'home.divider.about': 'Sobre mí',
      'home.about.tag': 'Quién soy',
      'home.about.title': 'Si una tarea se repite, la automatizo.',
      'home.about.p1': 'Soy <strong>César Traver</strong>, ZorCeDev en internet, de Castellón de la Plana. Me formé en <strong>Desarrollo de Aplicaciones Multiplataforma (DAM)</strong> y en Sistemas Microinformáticos y Redes, y después me especialicé en videojuegos y realidad virtual.',
      'home.about.p2': 'Lo que más me gusta es construir <em>herramientas que resuelven un problema concreto y después funcionan solas</em>: flujos de n8n que actualizan datos y envían informes cada mañana, agentes de IA que leen facturas o una web full stack que mantengo en mi propio servidor.',
      'home.about.p3': 'Los videojuegos y la VR son mi diferenciador: me dieron una base de arquitectura (SOLID, inyección de dependencias, ScriptableObjects) que ahora aplico en todo lo que hago.',
      'home.stack.automation': '<strong>Automatización e IA</strong> n8n · agentes de IA · API de Gemini · bots de Telegram · webhooks · APIs REST',
      'home.stack.web': '<strong>Web y backend</strong> Next.js · TypeScript · ASP.NET Core · PostgreSQL · TailwindCSS',
      'home.stack.devops': '<strong>Servidores y DevOps</strong> VPS (OVH) · Debian · Docker · Caddy · GitHub Actions · Git',
      'home.stack.apps': '<strong>Apps y ERP</strong> Kotlin · Jetpack Compose · Android · Python · Odoo (básico)',
      'home.stack.games': '<strong>Videojuegos y XR</strong> Unity · C# · Godot · XR Interaction Toolkit · Netcode for GameObjects · ScriptableObjects · SOLID · inyección de dependencias',
      'home.card.quote': 'Construyo herramientas que resuelven problemas reales y hacen el trabajo solas.',
      'home.stat.cards.n': '+23.000',
      'home.stat.cards.l': 'cartas en ColorlessBox',
      'home.stat.langs.l': 'idiomas en ColorlessBox',
      'home.stat.flows.l': 'flujos de n8n en producción · ~40 min/día ahorrados',
      'home.stat.products.l': 'productos publicados: web, app en Google Play y 2 assets de Unity',
      'home.divider.xp': 'Experiencia y formación',
      'home.xp.tag': 'Experiencia',
      'home.xp.title': 'Dónde he trabajado',
      'home.xp.rem.date': 'feb. 2025 – may. 2025',
      'home.xp.rem.role': 'Desarrollador de realidad virtual (prácticas)',
      'home.xp.rem.p1': 'Herramienta de realidad virtual para universitarios en Unity y C#.',
      'home.xp.rem.p2': 'Más de 5 paneles de interfaz, multijugador con Netcode for GameObjects y personajes 3D con Animation Rigging.',
      'home.xp.rem.p3': 'Empecé sin saber Unity y en menos de 3 meses trabajaba con inyección de dependencias, ScriptableObjects y SOLID.',
      'home.xp.mp.date': 'feb. 2023 – may. 2023',
      'home.xp.mp.role': 'Técnico informático',
      'home.xp.mp.org': 'Muscleprime SL · tienda online de suplementos',
      'home.xp.mp.p1': 'Mantenimiento de equipos y de la web en WordPress.',
      'home.xp.mp.p2': 'Aplicación de inventario en Excel con lector de código de barras, como alternativa gratuita a un programa de pago.',
      'home.edu.tag': 'Formación',
      'home.edu.title': 'Qué he estudiado',
      'home.edu.n8n.date': 'nov. 2026',
      'home.edu.n8n.role': 'Automatización de empresas con IA (n8n)',
      'home.edu.n8n.org': 'Cámara de Comercio',
      'home.edu.vr.role': 'Curso de especialización en Videojuegos y Realidad Virtual',
      'home.edu.dam.role': 'Desarrollo de Aplicaciones Multiplataforma (DAM)',
      'home.edu.dam.org': 'Ciclo formativo de grado superior',
      'home.edu.smr.role': 'Sistemas Microinformáticos y Redes (SMR)',
      'home.edu.smr.org': 'Ciclo formativo de grado medio',
      'home.extra.langs.k': 'Idiomas',
      'home.extra.langs.v': 'Español y catalán nativos · inglés B1',
      'home.extra.hiring.k': 'Contratación',
      'home.extra.hiring.v': 'Contrato bonificado por Garantía Juvenil',

      // — Proyectos (products.html) —
      'work.tag': 'Lo que he construido',
      'work.title': 'Proyectos',
      'work.sub': 'Automatización, IA, web, apps y videojuegos: lo que está en producción, lo publicado y lo que estoy desarrollando ahora.',
      'work.filter.label': 'Filtrar proyectos por categoría',
      'work.filter.all': 'Todos',
      'work.filter.automation': 'Automatización e IA',
      'work.filter.web': 'Web',
      'work.filter.apps': 'Apps',
      'work.filter.games': 'Videojuegos y VR',
      'work.count.one': '1 proyecto',
      'work.count.other': '{n} proyectos',
      'work.type.web': 'Aplicación web',
      'work.type.automation': 'Automatización',
      'work.type.ai': 'IA',
      'work.type.android': 'App Android',
      'work.type.asset': 'Asset de Unity',
      'work.type.game': 'Videojuego',
      'work.pill.featured': 'Destacado',
      'work.pill.selfhosted': 'Autoalojado',
      'work.pill.agents': 'Agentes de IA',
      'work.tag.restapi': 'API REST',
      'work.tag.multiplayer': 'Multijugador',
      'work.status.published': 'Publicado · 2026',
      'work.link.asset': 'Ver en la Asset Store →',
      'work.link.itch': 'Jugar en itch.io →',
      'work.cb.desc': 'Web gratuita para crear y compartir mazos de Pokémon TCG. Tiene más de 23.000 cartas, está traducida a 13 idiomas y recibe mazos publicados por usuarios y visitas de varios países.',
      'work.cb.p1': 'Alojada en mi VPS (OVH, Debian, Docker, Caddy) desde 11/2026, tras migrarla desde Vercel, Render y Supabase.',
      'work.cb.p2': 'Resolví un desbordamiento de consumo en Supabase optimizando consultas y comprimiendo datos.',
      'work.cb.p3': 'Pruebas automatizadas e integración continua con GitHub Actions.',
      'work.cb.status': 'En producción desde 07/2026 · Gratis',
      'work.cb.link': 'Visitar ColorlessBox →',
      'work.n8n.name': 'Automatizaciones diarias con n8n',
      'work.n8n.desc': 'Dos flujos que se ejecutan solos cada mañana. A las 5:00, uno consulta una API, actualiza la base de datos si hay datos nuevos y envía un informe por correo. A las 8:00, otro envía por correo los usuarios nuevos del día anterior a partir de una consulta SQL. Ahorran unos 40 minutos al día.',
      'work.n8n.status': 'Nov. 2026 · En producción',
      'work.inv.name': 'Extracción de datos de facturas con agentes de IA',
      'work.inv.desc': 'Un agente recibe una factura (un PDF por webhook, o un PDF o una imagen por un bot de Telegram) y extrae sus datos. Si llega una imagen, un segundo agente saca antes el texto.',
      'work.inv.status': 'Nov. 2026 · En desarrollo',
      'work.nova.desc': 'App de agenda y rutinas integrada con Google Drive, Google Calendar e inicio de sesión con Google. Pasó la revisión de Google Play a la primera. Tiene versión gratuita y versión premium de pago.',
      'work.nova.status': 'Publicada · Gratis y premium · 2026',
      'work.nova.link': 'Ver en Google Play →',
      'work.tel.desc': 'Sistema modular para registrar eventos del jugador y datos de sesión y enviarlos a tu base de datos.',
      'work.ach.desc': 'Sistema para añadir logros a un juego hecho en Unity.',
      'work.ach.docs': 'Documentación (PDF)',
      'work.coco.pill': '3D · Plataformas · Multijugador',
      'work.coco.desc': 'Juego de plataformas 3D multijugador hecho en Unity 6 como proyecto del curso de especialización en Videojuegos y Realidad Virtual. Disponible para Windows y Linux.',
      'work.coco.status': 'Publicado en itch.io · 2026',
      'work.pactum.pill': '2D · Acción · Pixel art',
      'work.pactum.desc': 'Prototipo de acción 2D en pixel art, hecho en equipo durante el curso de especialización. Disponible para Windows y Linux. Está publicado en la cuenta de itch.io del equipo.',
      'work.pactum.status': 'Prototipo · En equipo · 2026',

      // — Contacto (links.html) —
      'links.tagline': 'Desarrollador junior · Automatización, IA y full stack',
      'links.location': 'Castellón de la Plana, España',
      'links.cv': 'Descargar CV (PDF)',
      'links.divider': 'Escríbeme',
      'links.contact.tag': 'Contacto',
      'links.contact.title': 'Hablemos.',
      'links.contact.text': 'Si buscas un desarrollador junior para <strong>automatización, IA o desarrollo web</strong>, o quieres comentar algún proyecto, escríbeme por el formulario o directamente por correo.',
      'links.email.label': 'Correo',
      'form.name': 'Nombre',
      'form.name.ph': 'Tu nombre',
      'form.email': 'Correo',
      'form.email.ph': 'tu@correo.com',
      'form.message': 'Mensaje',
      'form.message.ph': 'Cuéntame en qué puedo ayudarte',
      'form.submit': 'Enviar mensaje →',
      'form.sending': 'Enviando…',
      'form.sent': 'Enviado ✓',
      'form.retry': 'Reintentar →',
      'form.status.sent': 'Gracias, he recibido tu mensaje.',
      'form.status.error': 'No se ha podido enviar el mensaje. Escríbeme directamente a {email}.',
      'form.err.name.required': 'Escribe tu nombre.',
      'form.err.name.short': 'El nombre debe tener al menos 2 caracteres.',
      'form.err.email.required': 'Escribe tu correo.',
      'form.err.email.invalid': 'Ese correo no parece válido.',
      'form.err.message.required': 'Escribe un mensaje.',
      'form.err.message.short': 'El mensaje debe tener al menos 10 caracteres.'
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
      'meta.contact.desc': 'Get in touch with César Traver, a junior automation, AI and full-stack developer in Castellón, Spain. CV, LinkedIn, GitHub and contact form.',

      // — Home (index.html) —
      'home.hero.tag': 'Junior Developer · Automation, AI & Full Stack',
      'home.hero.title': 'I build tools<br><span class="dim">that solve problems</span><br><span class="hi">and do the work on their own.</span>',
      'home.hero.sub': 'I’m César Traver (ZorCeDev), a junior developer based in Castellón, Spain. I work on <strong>n8n and AI automation, full-stack development and apps</strong>, and my background is in <em>games and virtual reality</em>.',
      'home.hero.cta.work': 'See projects →',
      'home.hero.cta.contact': 'Contact',
      'home.divider.about': 'About me',
      'home.about.tag': 'Who I am',
      'home.about.title': 'If a task repeats, I automate it.',
      'home.about.p1': 'I’m <strong>César Traver</strong>, ZorCeDev online, from Castellón de la Plana, Spain. I trained in <strong>Cross-Platform Application Development (DAM)</strong> and in Microcomputer Systems and Networks, and then specialised in games and virtual reality.',
      'home.about.p2': 'What I enjoy most is building <em>tools that solve a specific problem and then run on their own</em>: n8n workflows that update data and send reports every morning, AI agents that read invoices, or a full-stack website I run on my own server.',
      'home.about.p3': 'Games and VR are what set me apart: they gave me an architecture foundation (SOLID, dependency injection, ScriptableObjects) that I now apply to everything I build.',
      'home.stack.automation': '<strong>Automation & AI</strong> n8n · AI agents · Gemini API · Telegram bots · webhooks · REST APIs',
      'home.stack.web': '<strong>Web & backend</strong> Next.js · TypeScript · ASP.NET Core · PostgreSQL · TailwindCSS',
      'home.stack.devops': '<strong>Servers & DevOps</strong> VPS (OVH) · Debian · Docker · Caddy · GitHub Actions · Git',
      'home.stack.apps': '<strong>Apps & ERP</strong> Kotlin · Jetpack Compose · Android · Python · Odoo (basic)',
      'home.stack.games': '<strong>Games & XR</strong> Unity · C# · Godot · XR Interaction Toolkit · Netcode for GameObjects · ScriptableObjects · SOLID · dependency injection',
      'home.card.quote': 'I build tools that solve real problems and do the work on their own.',
      'home.stat.cards.n': '23,000+',
      'home.stat.cards.l': 'cards on ColorlessBox',
      'home.stat.langs.l': 'languages on ColorlessBox',
      'home.stat.flows.l': 'n8n workflows in production · ~40 min/day saved',
      'home.stat.products.l': 'published products: website, Google Play app and 2 Unity assets',
      'home.divider.xp': 'Experience & education',
      'home.xp.tag': 'Experience',
      'home.xp.title': 'Where I’ve worked',
      'home.xp.rem.date': 'Feb 2025 – May 2025',
      'home.xp.rem.role': 'Virtual Reality Developer (internship)',
      'home.xp.rem.p1': 'Virtual reality tool for university students, built in Unity and C#.',
      'home.xp.rem.p2': 'More than 5 UI panels, multiplayer with Netcode for GameObjects and 3D characters with Animation Rigging.',
      'home.xp.rem.p3': 'I started without knowing Unity, and in under 3 months I was working with dependency injection, ScriptableObjects and SOLID.',
      'home.xp.mp.date': 'Feb 2023 – May 2023',
      'home.xp.mp.role': 'IT Technician',
      'home.xp.mp.org': 'Muscleprime SL · online supplement store',
      'home.xp.mp.p1': 'Maintenance of computers and of the WordPress website.',
      'home.xp.mp.p2': 'Inventory app in Excel with a barcode scanner, as a free alternative to paid software.',
      'home.edu.tag': 'Education',
      'home.edu.title': 'What I’ve studied',
      'home.edu.n8n.date': 'Nov 2026',
      'home.edu.n8n.role': 'Business Automation with AI (n8n)',
      'home.edu.n8n.org': 'Chamber of Commerce',
      'home.edu.vr.role': 'Specialisation Course in Video Games and Virtual Reality',
      'home.edu.dam.role': 'Cross-Platform Application Development (DAM)',
      'home.edu.dam.org': 'Higher vocational training (CFGS)',
      'home.edu.smr.role': 'Microcomputer Systems and Networks (SMR)',
      'home.edu.smr.org': 'Intermediate vocational training (CFGM)',
      'home.extra.langs.k': 'Languages',
      'home.extra.langs.v': 'Spanish and Catalan (native) · English B1',
      'home.extra.hiring.k': 'Hiring',
      'home.extra.hiring.v': 'Eligible for a subsidised contract under Spain’s Youth Guarantee (Garantía Juvenil)',

      // — Projects (products.html) —
      'work.tag': 'What I’ve built',
      'work.title': 'Projects',
      'work.sub': 'Automation, AI, web, apps and games: what’s in production, what’s published and what I’m building right now.',
      'work.filter.label': 'Filter projects by category',
      'work.filter.all': 'All',
      'work.filter.automation': 'Automation & AI',
      'work.filter.web': 'Web',
      'work.filter.apps': 'Apps',
      'work.filter.games': 'Games & VR',
      'work.count.one': '1 project',
      'work.count.other': '{n} projects',
      'work.type.web': 'Web app',
      'work.type.automation': 'Automation',
      'work.type.ai': 'AI',
      'work.type.android': 'Android app',
      'work.type.asset': 'Unity asset',
      'work.type.game': 'Game',
      'work.pill.featured': 'Featured',
      'work.pill.selfhosted': 'Self-hosted',
      'work.pill.agents': 'AI agents',
      'work.tag.restapi': 'REST API',
      'work.tag.multiplayer': 'Multiplayer',
      'work.status.published': 'Published · 2026',
      'work.link.asset': 'View on the Asset Store →',
      'work.link.itch': 'Play on itch.io →',
      'work.cb.desc': 'A free website for building and sharing Pokémon TCG decks. It has more than 23,000 cards, is translated into 13 languages, and gets decks published by users and visitors from several countries.',
      'work.cb.p1': 'Hosted on my own VPS (OVH, Debian, Docker, Caddy) since 11/2026, after migrating it from Vercel, Render and Supabase.',
      'work.cb.p2': 'I fixed a usage overrun on Supabase by optimising queries and compressing data.',
      'work.cb.p3': 'Automated tests and continuous integration with GitHub Actions.',
      'work.cb.status': 'In production since 07/2026 · Free',
      'work.cb.link': 'Visit ColorlessBox →',
      'work.n8n.name': 'Daily automations with n8n',
      'work.n8n.desc': 'Two workflows that run on their own every morning. At 5:00, one queries an API, updates the database if there is new data and sends a report by email. At 8:00, another emails the previous day’s new users, based on an SQL query. They save about 40 minutes a day.',
      'work.n8n.status': 'Nov 2026 · In production',
      'work.inv.name': 'Invoice data extraction with AI agents',
      'work.inv.desc': 'An agent receives an invoice (a PDF via webhook, or a PDF or image via a Telegram bot) and extracts its data. When an image comes in, a second agent extracts the text first.',
      'work.inv.status': 'Nov 2026 · In development',
      'work.nova.desc': 'A planner and routines app integrated with Google Drive, Google Calendar and Google sign-in. It passed Google Play review on the first try. It has a free version and a paid premium version.',
      'work.nova.status': 'Published · Free and premium · 2026',
      'work.nova.link': 'View on Google Play →',
      'work.tel.desc': 'A modular system that records player events and session data and sends them to your database.',
      'work.ach.desc': 'A system for adding achievements to a game made in Unity.',
      'work.ach.docs': 'Documentation (PDF)',
      'work.coco.pill': '3D · Platformer · Multiplayer',
      'work.coco.desc': 'A multiplayer 3D platformer made in Unity 6 as a project for the specialisation course in Video Games and Virtual Reality. Available for Windows and Linux.',
      'work.coco.status': 'Published on itch.io · 2026',
      'work.pactum.pill': '2D · Action · Pixel art',
      'work.pactum.desc': 'A 2D pixel-art action prototype, made as a team during the specialisation course. Available for Windows and Linux. It’s published on the team’s itch.io account.',
      'work.pactum.status': 'Prototype · Team project · 2026',

      // — Contact (links.html) —
      'links.tagline': 'Junior Developer · Automation, AI & Full Stack',
      'links.location': 'Castellón de la Plana, Spain',
      'links.cv': 'Download CV (PDF)',
      'links.divider': 'Get in touch',
      'links.contact.tag': 'Contact',
      'links.contact.title': 'Let’s talk.',
      'links.contact.text': 'If you’re looking for a junior developer for <strong>automation, AI or web development</strong>, or want to talk about a project, write to me using the form or directly by email.',
      'links.email.label': 'Email',
      'form.name': 'Name',
      'form.name.ph': 'Your name',
      'form.email': 'Email',
      'form.email.ph': 'you@email.com',
      'form.message': 'Message',
      'form.message.ph': 'Tell me how I can help',
      'form.submit': 'Send message →',
      'form.sending': 'Sending…',
      'form.sent': 'Sent ✓',
      'form.retry': 'Try again →',
      'form.status.sent': 'Thanks, I’ve received your message.',
      'form.status.error': 'Your message couldn’t be sent. Please email me directly at {email}.',
      'form.err.name.required': 'Please enter your name.',
      'form.err.name.short': 'Your name must be at least 2 characters long.',
      'form.err.email.required': 'Please enter your email.',
      'form.err.email.invalid': 'That email doesn’t look valid.',
      'form.err.message.required': 'Please write a message.',
      'form.err.message.short': 'Your message must be at least 10 characters long.'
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
