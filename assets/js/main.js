/* =========================================================
   Chinese Language Institute — Static Site (EN/ES)
   Edit the config below to customize name, email and links.
   ========================================================= */

const SITE_CONFIG = {
  instituteName: "Chinese Language Institute",
  email: "cindy-x@hotmail.com",
  contactFormUrl: "https://forms.gle/REPLACE_ME",
  bookingUrl: "https://youcanbook.me/REPLACE_ME",
  ogUrl: "https://example.com"
};

const I18N = {
  en: {
    skipToContent: "Skip to content",
    brandTagline: "Chinese classes and language services",
    navServices: "Services",
    navAudience: "Who it’s for",
    navWhy: "Why us",
    navTestimonials: "Testimonials",
    navContact: "Contact",
    ctaContact: "Contact",
    ctaBook: "Book a Class",

    heroEyebrow: "Online-first • Flexible • Premium",
    heroTitle: "Learn Chinese with confidence—classes and language services that fit your world.",
    heroSubtitle: "Tailored Chinese classes for adults and kids, plus professional translation and interpretation. Delivered online, and in-person when location allows.",
    heroPrimary: "Book a Class",
    heroSecondary: "Contact",
    trust1Kicker: "Adults & Kids",
    trust1Desc: "Friendly guidance, strong structure",
    trust2Kicker: "Individuals & Groups",
    trust2Desc: "Private lessons or team learning",
    trust3Kicker: "Online-first",
    trust3Desc: "Work from anywhere, across borders",
    heroImageTitle: "Premium learning experience",
    heroImageSub: "Replace images easily in assets/img",

    servicesTitle: "Services",
    servicesSubtitle: "Clear offerings, flexible delivery—built for global students and international work.",
    svc1Title: "Chinese classes (adults & kids)",
    svc1Body: "Structured lessons with practical speaking, listening, reading, and writing.",
    svc1Li1: "Individuals or small groups",
    svc1Li2: "Online or in-person (location dependent)",
    svc1Li3: "Tailored level and pace",
    svc2Title: "Translation services",
    svc2Body: "Accurate translations that preserve meaning, tone, and cultural context.",
    svc2Li1: "Documents and business content",
    svc2Li2: "Marketing and web copy",
    svc2Li3: "Fast, quality-focused delivery",
    svc3Title: "Interpretation services",
    svc3Body: "Professional interpretation for meetings, calls, and events.",
    svc3Li1: "Remote or on-site (location dependent)",
    svc3Li2: "Business, travel, and personal contexts",
    svc3Li3: "Clear communication, low friction",

    audTitle: "Who it’s for",
    audSubtitle: "Whether you’re learning for life, travel, or work—our approach adapts to your goals.",
    aud1Title: "Adults",
    aud1Body: "Build real-world fluency with structured progress and practical practice.",
    aud2Title: "Kids",
    aud2Body: "A supportive, structured approach that keeps learning consistent and clear.",
    aud3Title: "Professionals",
    aud3Body: "Communication for business: meetings, emails, presentations, and etiquette.",
    aud4Title: "Travelers & expats",
    aud4Body: "Focus on essential language and confidence for day-to-day situations.",

    whyTitle: "Why choose us",
    whySubtitle: "Premium teaching quality, flexible delivery, and a clean process—from first message to results.",
    why1Title: "Tailored learning",
    why1Body: "We match your level and goal, then build a plan you can follow with clarity.",
    why2Title: "Flexible format",
    why2Body: "Online-first by default, with in-person options when location makes it practical.",
    why3Title: "Professional language services",
    why3Body: "Translation and interpretation delivered with accuracy, confidentiality, and care.",
    why4Title: "Simple workflow",
    why4Body: "Contact → schedule → confirm → payment handled after confirmation, depending on currency.",

    howTitle: "How it works",
    howSubtitle: "A straightforward, premium process—built for international students and clients.",
    how1Title: "Contact",
    how1Body: "Tell us your goal (classes, translation, interpretation) and preferred format.",
    how2Title: "Schedule",
    how2Body: "We agree on a time or delivery plan that fits both sides—globally friendly.",
    how3Title: "Payment after confirmation",
    how3Body: "Payment is arranged after confirmation, depending on currency and method.",
    howCta1: "Contact",
    howCta2: "Book a Class",

    testTitle: "Testimonials",
    testSubtitle: "Placeholder reviews to be replaced with real client feedback.",
    t1Name: "L. M.",
    t1Role: "Adult learner",
    t1Quote: "“Clear structure, calm pace, and strong progress. The process feels premium and professional.”",
    t2Name: "A. R.",
    t2Role: "Professional client",
    t2Quote: "“Translation quality was accurate and culturally aware. Delivery was smooth and reliable.”",
    t3Name: "J. S.",
    t3Role: "Parent",
    t3Quote: "“My child stays consistent because lessons are structured and supportive. We’ve seen real improvement.”",

    contactTitle: "Contact",
    contactSubtitle: "Reach out anytime. We operate globally—online-first—with in-person support when location allows.",
    contactEmailLabel: "Email",
    contactFormLabel: "External form",
    contactFormBtn: "Open Contact Form",
    contactFineprint: "No in-site email sending is used. Links open your email client or an external form.",
    contactCardTitle: "Prefer to book first?",
    contactCardBody: "Choose a time that fits. We’ll confirm details and handle payment after confirmation.",
    contactBookBtn: "Book a Class",

    footerTag: "Premium Chinese classes • Translation • Interpretation",
    footerMini: "Online-first. Global-ready. Built for clarity."
  },

  es: {
    skipToContent: "Saltar al contenido",
    brandTagline: "Clases de chino y servicios lingüísticos",
    navServices: "Servicios",
    navAudience: "Para quién",
    navWhy: "Por qué nosotros",
    navTestimonials: "Testimonios",
    navContact: "Contacto",
    ctaContact: "Contactar",
    ctaBook: "Reservar una clase",

    heroEyebrow: "Online-first • Flexible • Premium",
    heroTitle: "Aprende chino con confianza: clases y servicios lingüísticos que se adaptan a tu mundo.",
    heroSubtitle: "Clases de chino para adultos y niños, además de traducción e interpretación profesionales. Principalmente online, y presencial cuando la ubicación lo permite.",
    heroPrimary: "Reservar una clase",
    heroSecondary: "Contactar",
    trust1Kicker: "Adultos y niños",
    trust1Desc: "Guía clara, estructura sólida",
    trust2Kicker: "Individual y grupos",
    trust2Desc: "Clases privadas o en equipo",
    trust3Kicker: "Online-first",
    trust3Desc: "Desde cualquier lugar",
    heroImageTitle: "Experiencia premium",
    heroImageSub: "Sustituye imágenes en assets/img",

    servicesTitle: "Servicios",
    servicesSubtitle: "Oferta clara y flexible—pensada para estudiantes globales y trabajo internacional.",
    svc1Title: "Clases de chino (adultos y niños)",
    svc1Body: "Lecciones estructuradas con enfoque práctico en hablar, escuchar, leer y escribir.",
    svc1Li1: "Individuales o grupos pequeños",
    svc1Li2: "Online o presencial (según ubicación)",
    svc1Li3: "Nivel y ritmo a medida",
    svc2Title: "Servicios de traducción",
    svc2Body: "Traducciones precisas que mantienen significado, tono y contexto cultural.",
    svc2Li1: "Documentos y contenido empresarial",
    svc2Li2: "Marketing y textos web",
    svc2Li3: "Entrega rápida con calidad",
    svc3Title: "Servicios de interpretación",
    svc3Body: "Interpretación profesional para reuniones, llamadas y eventos.",
    svc3Li1: "Remoto o presencial (según ubicación)",
    svc3Li2: "Contextos de negocio, viajes y personales",
    svc3Li3: "Comunicación clara, sin fricción",

    audTitle: "Para quién es",
    audSubtitle: "Aprendas por vida, viajes o trabajo—nos adaptamos a tus objetivos.",
    aud1Title: "Adultos",
    aud1Body: "Fluidez real con progreso estructurado y práctica útil.",
    aud2Title: "Niños",
    aud2Body: "Enfoque de apoyo y estructura para avanzar con consistencia.",
    aud3Title: "Profesionales",
    aud3Body: "Comunicación empresarial: reuniones, emails, presentaciones y etiqueta.",
    aud4Title: "Viajeros y expatriados",
    aud4Body: "Lenguaje esencial y confianza para el día a día.",

    whyTitle: "Por qué elegirnos",
    whySubtitle: "Calidad premium, formato flexible y un proceso claro—desde el primer mensaje hasta resultados.",
    why1Title: "Aprendizaje a medida",
    why1Body: "Alineamos nivel y objetivo, y construimos un plan claro y fácil de seguir.",
    why2Title: "Formato flexible",
    why2Body: "Online-first por defecto, con opción presencial cuando la ubicación lo permite.",
    why3Title: "Servicios profesionales",
    why3Body: "Traducción e interpretación con precisión, confidencialidad y cuidado.",
    why4Title: "Proceso sencillo",
    why4Body: "Contacto → agenda → confirmación → pago tras confirmar, según moneda.",

    howTitle: "Cómo funciona",
    howSubtitle: "Un proceso premium y directo—ideal para estudiantes y clientes internacionales.",
    how1Title: "Contacto",
    how1Body: "Cuéntanos tu objetivo (clases, traducción, interpretación) y el formato deseado.",
    how2Title: "Agenda",
    how2Body: "Acordamos una hora o un plan de entrega que funcione para ambas partes.",
    how3Title: "Pago tras confirmar",
    how3Body: "El pago se gestiona después de la confirmación, según moneda y método.",
    howCta1: "Contactar",
    howCta2: "Reservar una clase",

    testTitle: "Testimonios",
    testSubtitle: "Reseñas de ejemplo para sustituir por opiniones reales.",
    t1Name: "L. M.",
    t1Role: "Estudiante adulta",
    t1Quote: "“Estructura clara, ritmo tranquilo y progreso real. Todo se siente premium y profesional.”",
    t2Name: "A. R.",
    t2Role: "Cliente profesional",
    t2Quote: "“La traducción fue precisa y con contexto cultural. Entrega fluida y fiable.”",
    t3Name: "J. S.",
    t3Role: "Madre / padre",
    t3Quote: "“Mi hijo mantiene la constancia porque las clases son estructuradas y de apoyo. Hemos visto mejoras.”",

    contactTitle: "Contacto",
    contactSubtitle: "Escríbenos cuando quieras. Operamos globalmente—online-first—y presencial cuando la ubicación lo permite.",
    contactEmailLabel: "Email",
    contactFormLabel: "Formulario externo",
    contactFormBtn: "Abrir formulario de contacto",
    contactFineprint: "No se envían emails desde la web. Los enlaces abren tu correo o un formulario externo.",
    contactCardTitle: "¿Prefieres reservar primero?",
    contactCardBody: "Elige una hora. Confirmamos los detalles y gestionamos el pago después de confirmar.",
    contactBookBtn: "Reservar una clase",
    contactNote: "Consejo: Sustituye el email y los enlaces en <strong>assets/js/main.js</strong>.",

    footerTag: "Clases premium de chino • Traducción • Interpretación",
    footerMini: "Online-first. Listo para lo global. Claridad ante todo."
  }
};

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

/* --------------------------
   Initialization
--------------------------- */
document.addEventListener("DOMContentLoaded", () => {
  applyConfig();
  setupNav();
  setupLanguage();
  setupRevealOnScroll();
  setupToTop();
  setupMapParallax();
  $("#year").textContent = new Date().getFullYear();
});

/* --------------------------
   Config injection
--------------------------- */
function applyConfig(){
  // Brand name
  const brandName = SITE_CONFIG.instituteName;
  const ids = ["brandName", "footerBrandName", "footerBrandName2"];
  ids.forEach(id => { const el = document.getElementById(id); if(el) el.textContent = brandName; });

  // Email
  const emailLink = document.getElementById("emailLink");
  if(emailLink){
    emailLink.textContent = SITE_CONFIG.email;
    emailLink.setAttribute("href", "mailto:" + SITE_CONFIG.email);
  }

  // Update all links to placeholders
  $$('a[href="https://forms.gle/REPLACE_ME"]').forEach(a => a.href = SITE_CONFIG.contactFormUrl);
  $$('a[href="https://youcanbook.me/REPLACE_ME"]').forEach(a => a.href = SITE_CONFIG.bookingUrl);

  // OG URL (optional)
  const ogUrl = document.querySelector('meta[property="og:url"]');
  if(ogUrl) ogUrl.setAttribute("content", SITE_CONFIG.ogUrl);
}

/* --------------------------
   Language switching
--------------------------- */
function setupLanguage(){
  const stored = localStorage.getItem("cli_lang");
  const initial = stored && I18N[stored] ? stored : "en";
  setLanguage(initial);

  $$(".lang-btn").forEach(btn => {
    btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
  });
}

function setLanguage(lang){
  if(!I18N[lang]) return;

  // Toggle pressed states
  $$(".lang-btn").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));

  // Apply i18n strings
  $$("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    const value = I18N[lang][key];
    if(typeof value === "string"){
      // Allow a small, controlled amount of inline HTML where needed:
      if(value.includes("<strong>") || value.includes("<em>") || value.includes("<br")){
        el.innerHTML = value;
      } else {
        el.textContent = value;
      }
    }
  });

  // Document lang
  document.documentElement.lang = lang;

  // Update title/description with language (minimal)
  const title = lang === "es"
    ? `${SITE_CONFIG.instituteName} — Clases de chino y servicios lingüísticos premium`
    : `${SITE_CONFIG.instituteName} — Premium Chinese Classes & Language Services`;

  document.title = title;
  const desc = document.querySelector('meta[name="description"]');
  if(desc){
    desc.setAttribute("content", lang === "es"
      ? "Clases de chino online-first para adultos y niños, además de traducción e interpretación profesionales. Flexible y a medida, desde cualquier lugar."
      : "Online-first Chinese classes for adults and kids, plus professional translation and interpretation services. Flexible, tailored learning from anywhere."
    );
  }

  localStorage.setItem("cli_lang", lang);
}

/* --------------------------
   Mobile navigation
--------------------------- */
function setupNav(){
  const toggle = $(".nav-toggle");
  const panel = $(".nav-panel");
  if(!toggle || !panel) return;

  toggle.addEventListener("click", () => {
    const open = panel.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });

  // Close on link click (mobile)
  $$(".nav-links a").forEach(a => {
    a.addEventListener("click", () => {
      if(panel.classList.contains("open")){
        panel.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  });

  // Close on outside click
  document.addEventListener("click", (e) => {
    if(panel.classList.contains("open")){
      const within = panel.contains(e.target) || toggle.contains(e.target);
      if(!within){
        panel.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    }
  });
}

/* --------------------------
   Reveal on scroll
--------------------------- */
function setupRevealOnScroll(){
  const items = $$("[data-reveal]");
  if(!items.length) return;

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add("reveal-in");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -10% 0px" });

  items.forEach(el => io.observe(el));
}

/* --------------------------
   Back to top
--------------------------- */
function setupToTop(){
  const btn = $(".to-top");
  if(!btn) return;

  const onScroll = () => {
    const show = window.scrollY > 700;
    btn.classList.toggle("show", show);
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* --------------------------
   Subtle parallax for maps
--------------------------- */
function setupMapParallax(){
  const stage = $("#mapStage");
  if(!stage) return;

  const world = $(".map-world", stage);
  const china = $(".map-china", stage);
  const glow = $(".map-glow", stage);

  let raf = null;
  let targetX = 0, targetY = 0;
  let curX = 0, curY = 0;

  function update(){
    curX += (targetX - curX) * 0.08;
    curY += (targetY - curY) * 0.08;

    const tx = (curX * 6).toFixed(2);
    const ty = (curY * 6).toFixed(2);

    if(world) world.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
    if(china) china.style.transform = `translate3d(${(-tx*0.7)}px, ${(-ty*0.7)}px, 0)`;
    if(glow) glow.style.transform = `translate3d(${(tx*1.2)}px, ${(ty*1.2)}px, 0)`;

    raf = requestAnimationFrame(update);
  }

  function onMove(e){
    const rect = stage.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    targetX = x;
    targetY = y;
    if(!raf) raf = requestAnimationFrame(update);
  }

  function onLeave(){
    targetX = 0; targetY = 0;
  }

  stage.addEventListener("mousemove", onMove);
  stage.addEventListener("mouseleave", onLeave);

  // Gentle scroll-based movement for touch devices
  window.addEventListener("scroll", () => {
    if(matchMedia("(pointer: coarse)").matches){
      const t = Math.max(-1, Math.min(1, (window.scrollY - stage.offsetTop) / 800));
      targetY = t * 0.25;
      if(!raf) raf = requestAnimationFrame(update);
    }
  }, { passive: true });
}
