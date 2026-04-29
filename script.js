let currentLang = localStorage.getItem("ironpulse-language") || "pt";

const langBtn = document.getElementById("langBtn");
const languageMenu = document.getElementById("languageMenu");
const languageOptions = document.querySelectorAll("[data-lang]");

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

function changeLanguage(lang) {
  const elements = document.querySelectorAll("[data-pt]");

  elements.forEach(function(element) {
    const translation = element.getAttribute("data-" + lang);

    if (translation) {
      element.textContent = translation;
    }
  });

  if (lang === "pt") {
    document.documentElement.lang = "pt-BR";
    langBtn.textContent = "🇧🇷 PT";
  }

  if (lang === "en") {
    document.documentElement.lang = "en";
    langBtn.textContent = "🇺🇸 EN";
  }

  if (lang === "es") {
    document.documentElement.lang = "es";
    langBtn.textContent = "🇪🇸 ES";
  }

  currentLang = lang;
  localStorage.setItem("ironpulse-language", lang);

  if (languageMenu) {
    languageMenu.classList.remove("active");
  }
}

if (langBtn) {
  langBtn.addEventListener("click", function(event) {
    event.stopPropagation();

    if (languageMenu) {
      languageMenu.classList.toggle("active");
    }

    if (navLinks) {
      navLinks.classList.remove("active");
    }
  });
}

languageOptions.forEach(function(option) {
  option.addEventListener("click", function() {
    const selectedLang = option.getAttribute("data-lang");
    changeLanguage(selectedLang);
  });
});

if (menuBtn) {
  menuBtn.addEventListener("click", function(event) {
    event.stopPropagation();

    if (navLinks) {
      navLinks.classList.toggle("active");
    }

    if (languageMenu) {
      languageMenu.classList.remove("active");
    }
  });
}

document.addEventListener("click", function(event) {
  if (!event.target.closest(".language-selector") && languageMenu) {
    languageMenu.classList.remove("active");
  }

  if (!event.target.closest(".navbar") && navLinks) {
    navLinks.classList.remove("active");
  }
});

if (navLinks) {
  navLinks.querySelectorAll("a").forEach(function(link) {
    link.addEventListener("click", function() {
      navLinks.classList.remove("active");
    });
  });
}

changeLanguage(currentLang);


/* ===== FAQ ===== */

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(function(item) {
  const question = item.querySelector(".faq-question");

  if (question) {
    question.addEventListener("click", function() {
      item.classList.toggle("active");
    });
  }
});


/* ===== ANIMAÇÃO AO ROLAR ===== */

const revealElements = document.querySelectorAll(
  ".hero-content, .hero-card, .section-title, .card, .plan-card, .result-box, .contact-box, .stat-card, .faq-item"
);

revealElements.forEach(function(element) {
  element.classList.add("reveal");
});

function revealOnScroll() {
  const windowHeight = window.innerHeight;

  revealElements.forEach(function(element) {
    const elementTop = element.getBoundingClientRect().top;

    if (elementTop < windowHeight - 100) {
      element.classList.add("active");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);


/* ===== WHATSAPP MULTILÍNGUE ===== */

function openWhatsApp(plano) {
  const mensagens = {
    pt: {
      geral: "Olá! Quero saber mais sobre a IronPulse.",
      mensal: "Olá! Quero saber mais sobre o plano Mensal da IronPulse.",
      "12semanas": "Olá! Quero começar o plano de 12 semanas da IronPulse.",
      premium: "Olá! Quero saber mais sobre o plano Premium da IronPulse."
    },

    en: {
      geral: "Hello! I want to know more about IronPulse.",
      mensal: "Hello! I want to know more about the IronPulse Monthly plan.",
      "12semanas": "Hello! I want to start the IronPulse 12-week plan.",
      premium: "Hello! I want to know more about the IronPulse Premium plan."
    },

    es: {
      geral: "¡Hola! Quiero saber más sobre IronPulse.",
      mensal: "¡Hola! Quiero saber más sobre el plan Mensual de IronPulse.",
      "12semanas": "¡Hola! Quiero empezar el plan de 12 semanas de IronPulse.",
      premium: "¡Hola! Quiero saber más sobre el plan Premium de IronPulse."
    }
  };

  const numero = "5511999999999";
  const idioma = mensagens[currentLang] ? currentLang : "pt";
  const texto = mensagens[idioma][plano] || mensagens[idioma].geral;

  const url = `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;

  window.open(url, "_blank");
}