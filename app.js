const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#navigation");
const isEnglishSite = location.pathname.startsWith("/en/");

const chatStyles = document.createElement("link");
chatStyles.rel = "stylesheet";
chatStyles.href = `${isEnglishSite ? "../" : "./"}chat.css`;
document.head.append(chatStyles);
const chatScript = document.createElement("script");
chatScript.src = `${isEnglishSite ? "../" : "./"}chat.js?v=20261209-static-english`;
document.head.append(chatScript);

const demoFormLoader = document.querySelector(".demo-form-loader");
if (demoFormLoader) {
  demoFormLoader.addEventListener("toggle", () => {
    const frame = demoFormLoader.querySelector("iframe[data-src]");
    if (demoFormLoader.open && frame) {
      frame.src = frame.dataset.src;
      frame.removeAttribute("data-src");
    }
  });
}

const pageLinks = [
  ["index.html", "Accueil"],
  ["service-boucherie.html", "Boucherie"],
  ["charcuterie-fromage.html", "Charcuterie & fromages"],
  ["fruits-legumes.html", "Fruits & légumes"],
  ["boulangerie.html", "Boulangerie"],
  ["service-traiteur.html", "Traiteur"],
  ["pret-a-manger.html", "Prêt à manger"],
  ["speciaux-hebdomadaires.html", "Spéciaux hebdomadaires"],
  ["livraison.html", "Livraison"],
  ["a-propos.html", "À propos"],
  ["contact.html", "Nous joindre"],
];
const currentPage = decodeURIComponent(location.pathname).split("/").pop() || "index.html";
const englishTargets = {
  "index.html": "index.html",
  "service-boucherie.html": "butcher.html",
  "charcuterie-fromage.html": "deli.html",
  "fruits-legumes.html": "produce.html",
  "boulangerie.html": "bakery.html",
  "service-traiteur.html": "catering.html",
  "pret-a-manger.html": "prepared-meals.html",
  "speciaux-hebdomadaires.html": "specials.html",
  "livraison.html": "delivery.html",
  "a-propos.html": "about.html",
  "contact.html": "contact.html"
};
const linkTarget = (file) => {
  if (!isEnglishSite) return file;
  const [base, ...anchors] = file.split("#");
  const target = englishTargets[base] || "index.html";
  if (target.includes("#") || !anchors.length || base === "livraison.html" || base === "boulangerie.html") return target;
  return `${target}#${base === "index.html" ? "departments" : anchors.join("#")}`;
};
const pageLink = ([file, label]) => {
  const target = linkTarget(file);
  const targetPage = target.split("#")[0];
  const current = !target.includes("#") && targetPage === currentPage;
  return `<a href="./${target}"${current ? ' aria-current="page"' : ""}>${label}</a>`;
};

const headerActions = document.createElement("div");
headerActions.className = "header-actions";
headerActions.innerHTML = `
  <a class="header-action header-action--specials" href="./${linkTarget(pageLinks[7][0])}"${currentPage === linkTarget(pageLinks[7][0]) ? ' aria-current="page"' : ""}>
    <span class="header-action__icon" aria-hidden="true">✦</span>
    <span class="header-action__copy">
      <span class="header-action__title">Circulaire de la semaine</span>
      <span class="header-action__subtitle">Voir les spéciaux <span aria-hidden="true">↗</span></span>
    </span>
  </a>
  <a class="header-action header-action--delivery" href="./${linkTarget(pageLinks[8][0])}"${currentPage === linkTarget(pageLinks[8][0]) ? ' aria-current="page"' : ""}>
    <span class="header-action__icon" aria-hidden="true">↗</span>
    <span class="header-action__copy">
      <span class="header-action__title">Livraison et cueillette</span>
      <span class="header-action__subtitle">Voir les options</span>
    </span>
  </a>
  <a class="header-action header-action--express" href="./${linkTarget("livraison.html")}${isEnglishSite ? "" : "#commande"}">
    <span class="header-action__icon" aria-hidden="true">▣</span>
    <span class="header-action__copy">
      <span class="header-action__title">Laflamme Express</span>
      <span class="header-action__subtitle">Commander en ligne</span>
    </span>
  </a>
`;
document.querySelector(".header__inner .brand").after(headerActions);

const headerUtilities = document.createElement("div");
headerUtilities.className = "header-utilities";
const languageSwitch = document.querySelector(".header__inner .language-switch");
languageSwitch.before(headerUtilities);
headerUtilities.append(languageSwitch);
headerUtilities.insertAdjacentHTML("beforeend", `
  <a class="header-social" href="https://www.facebook.com/MarcheLaflamme/" target="_blank" rel="noopener noreferrer" aria-label="Suivez-nous sur Facebook" title="Facebook">
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.6 1.6-1.6h1.7V3.1c-.3 0-1.4-.1-2.6-.1-2.6 0-4.4 1.6-4.4 4.5v2.1H7v3.2h2.8V21h3.7Z"/></svg>
  </a>
  <a class="header-social" href="https://www.instagram.com/marchelaflamme/" target="_blank" rel="noopener noreferrer" aria-label="Suivez-nous sur Instagram" title="Instagram">
    <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle class="header-social__dot" cx="17.5" cy="6.8" r="1"/></svg>
  </a>
`);

navigation.innerHTML = `
  <details class="department-menu">
    <summary>Produits frais</summary>
    <div class="department-menu__links">${[...pageLinks.slice(1, 5), pageLinks[6]].map(pageLink).join("")}</div>
  </details>
  <details class="department-menu">
    <summary>Nos services</summary>
    <div class="department-menu__links">
      ${pageLink(pageLinks[5])}
      ${pageLink(["boulangerie.html#gateaux", "Gâteaux personnalisés"])}
      ${pageLink(pageLinks[8])}
      ${pageLink(["livraison.html#commande", "Laflamme Express"])}
    </div>
  </details>
  ${pageLink(pageLinks[9])}
  ${pageLink(pageLinks[10])}
`;

const navigationBar = document.createElement("div");
navigationBar.className = "navigation-bar";
navigation.classList.add("container");
navigationBar.append(navigation);
document.querySelector(".site-header").append(navigationBar);

navigation.querySelectorAll("details").forEach((menu) => {
  menu.addEventListener("toggle", () => {
    if (menu.open) {
      navigation.querySelectorAll("details").forEach((other) => {
        if (other !== menu) other.open = false;
      });
    }
  });
});

const footer = document.querySelector(".site-footer");
const contactFooter = document.createElement("section");
contactFooter.className = "visit visit--footer";
contactFooter.id = "contact";
contactFooter.setAttribute("aria-labelledby", "visit-title");
contactFooter.innerHTML = `
  <div class="container visit__inner">
    <div class="visit__heading">
      <p class="eyebrow eyebrow--light"><span class="eyebrow__line"></span> On vous attend</p>
      <h2 id="visit-title">À bientôt<br><em>au marché.</em></h2>
      <div class="visit__hours">
        <div>
          <h3>Heures d’ouverture</h3>
          <p class="visit__hours-daily">Du lundi au dimanche</p>
          <p class="visit__hours-caption">Horaire confirmé : 8 h à 22 h</p>
        </div>
        <p class="visit__hours-time">8 h à 22 h</p>
        <p class="visit__hours-note">Horaires des jours fériés à confirmer; appelez avant votre visite.</p>
      </div>
    </div>
    <div class="visit__details">
      <div class="visit__detail">
        <span class="visit__label"><svg class="visit__icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>Adresse</span>
        <a href="https://maps.google.com/?q=126+rue+Principale,+Aylmer,+QC" target="_blank" rel="noopener noreferrer">126, rue Principale<br>Gatineau (secteur Aylmer), QC J9H 3M4</a>
        <a href="https://maps.google.com/?q=March%C3%A9+Laflamme+126+rue+Principale+Gatineau" target="_blank" rel="noopener noreferrer">Itinéraire ↗</a>
      </div>
      <div class="visit__detail">
        <span class="visit__label"><svg class="visit__icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m8 3 3 5-3 3a14 14 0 0 0 5 5l3-3 5 3v3a2 2 0 0 1-2 2C10 21 3 14 3 5a2 2 0 0 1 2-2Z"/></svg>Téléphone</span>
        <a class="visit__phone" href="tel:+18196844156">(819) 684-4156</a>
      </div>
      <div class="visit__detail">
        <span class="visit__label"><svg class="visit__icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 6 9 7 9-7"/></svg>Courriel</span>
        <a href="mailto:direction@marchelaflamme.com">direction@marchelaflamme.com</a>
      </div>
      <div class="visit__detail">
        <span class="visit__label"><svg class="visit__icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m9 10 6-4M9 14l6 4"/></svg>Suivez-nous</span>
        <div class="visit__social-links">
          <a href="https://www.facebook.com/MarcheLaflamme/" target="_blank" rel="noopener noreferrer"><svg class="visit__icon visit__icon--filled" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.6 1.6-1.6h1.7V3.1c-.3 0-1.4-.1-2.6-.1-2.6 0-4.4 1.6-4.4 4.5v2.1H7v3.2h2.8V21h3.7Z"/></svg>Facebook <span aria-hidden="true">↗</span></a>
          <a href="https://www.instagram.com/marchelaflamme/" target="_blank" rel="noopener noreferrer"><svg class="visit__icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.8" r="1"/></svg>Instagram <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </div>
  </div>
  <div class="container visit__more">
    <a href="./${linkTarget("contact.html")}">Coordonnées, carte et renseignements ↗</a>
    <a href="./${linkTarget("a-propos.html")}">Découvrir notre histoire</a>
    <a href="https://maps.google.com/?q=March%C3%A9+Laflamme+126+rue+Principale+Gatineau" target="_blank" rel="noopener noreferrer">Consulter les avis clients sur Google ↗</a>
  </div>
`;
if (!footer.querySelector("[data-static-contact]")) footer.prepend(contactFooter);

const directory = document.createElement("nav");
directory.className = "container footer-directory";
directory.setAttribute("aria-label", "Toutes nos pages");
directory.innerHTML = pageLinks.map(pageLink).join("");
footer.insertBefore(directory, footer.querySelector(".site-footer__inner"));

document.querySelector("#current-year").textContent = new Date().getFullYear();

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  const isEnglish = document.documentElement.lang.startsWith("en");
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isEnglish
    ? (isOpen ? "Open menu" : "Close menu")
    : (isOpen ? "Ouvrir le menu" : "Fermer le menu"));
  navigation.classList.toggle("is-open", !isOpen);
});

navigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    const isEnglish = document.documentElement.lang.startsWith("en");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", isEnglish ? "Open menu" : "Ouvrir le menu");
    navigation.classList.remove("is-open");
    navigation.querySelectorAll("details").forEach((details) => { details.open = false; });
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    const details = navigation.querySelector("details[open]");
    if (details) {
      details.open = false;
      details.querySelector("summary").focus();
    } else if (menuToggle.getAttribute("aria-expanded") === "true") {
      menuToggle.click();
      menuToggle.focus();
    }
  }
});

document.addEventListener("click", (event) => {
  if (!navigation.contains(event.target)) {
    navigation.querySelectorAll("details").forEach((details) => { details.open = false; });
  }
});

const spotlightMedia = window.matchMedia(
  "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)"
);
const spotlightCards = document.querySelectorAll(
  ".department-grid--bento > a.department-card, a.bakery-feature__cake-copy, a.bakery-bento__cupcakes, a.delivery-bento__express"
);

spotlightCards.forEach((card) => {
  card.classList.add("spotlight-card");

  const clearSpotlight = () => {
    card.classList.remove("spotlight-card--active");
    ["--spotlight-x", "--spotlight-y", "--photo-x", "--photo-y"].forEach((property) => {
      card.style.removeProperty(property);
    });
  };

  const moveSpotlight = (event) => {
    if (event.pointerType !== "mouse" || !spotlightMedia.matches) {
      clearSpotlight();
      return;
    }
    const bounds = card.getBoundingClientRect();
    const x = Math.max(0, Math.min(event.clientX - bounds.left, bounds.width));
    const y = Math.max(0, Math.min(event.clientY - bounds.top, bounds.height));
    card.style.setProperty("--spotlight-x", `${x}px`);
    card.style.setProperty("--spotlight-y", `${y}px`);
    card.style.setProperty("--photo-x", `${(x / bounds.width - .5) * 4}px`);
    card.style.setProperty("--photo-y", `${(y / bounds.height - .5) * 4}px`);
    card.classList.add("spotlight-card--active");
  };

  const updateSpotlight = () => {
    clearSpotlight();
    card.removeEventListener("pointermove", moveSpotlight);
    if (spotlightMedia.matches) card.addEventListener("pointermove", moveSpotlight);
  };

  card.addEventListener("pointerleave", clearSpotlight);
  card.addEventListener("pointercancel", clearSpotlight);
  card.addEventListener("focus", clearSpotlight);
  card.addEventListener("blur", clearSpotlight);
  spotlightMedia.addEventListener("change", updateSpotlight);
  updateSpotlight();
});

const breadcrumbName = pageLinks.find(([file]) => file === currentPage)?.[1] || document.title;
if (currentPage !== "index.html") {
  const breadcrumbSchema = document.createElement("script");
  breadcrumbSchema.type = "application/ld+json";
  breadcrumbSchema.textContent = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Accueil",
        "item": "https://marchelaflamme.jopism.com/"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": breadcrumbName,
        "item": `https://marchelaflamme.jopism.com/${currentPage}`
      }
    ]
  });
  document.head.append(breadcrumbSchema);
}
