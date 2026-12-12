(() => {
  const preview = document.querySelector("#specials-preview");
  const flyer = document.querySelector("#weekly-flyer");
  if (!preview && !flyer) return;

  const lang = new URLSearchParams(location.search).get("lang") === "en" || location.pathname.startsWith("/en/") ? "en" : "fr";
  const text = (fr, en) => lang === "en" ? en : fr;
  const categories = {
    butcher: text("Boucherie", "Butcher"),
    produce: text("Fruits et légumes", "Produce"),
    deli: text("Charcuterie et fromages", "Deli and cheese"),
    grocery: text("Épicerie", "Grocery")
  };
  const make = (tag, className, value) => {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (value !== undefined) element.textContent = value;
    return element;
  };
  const link = (label, href, className) => {
    const element = make("a", className, label);
    element.href = href;
    return element;
  };
  const dateLabel = (data) => {
    const format = new Intl.DateTimeFormat(lang === "en" ? "en-CA" : "fr-CA", {
      day: "numeric", month: "long", year: "numeric", timeZone: "UTC"
    });
    return `${format.format(new Date(`${data.start}T12:00:00Z`))} – ${format.format(new Date(`${data.end}T12:00:00Z`))}`;
  };
  const today = () => {
    const parts = new Intl.DateTimeFormat("en-CA", {
      timeZone: "America/Toronto", year: "numeric", month: "2-digit", day: "2-digit"
    }).formatToParts(new Date());
    const part = (type) => parts.find((entry) => entry.type === type).value;
    return `${part("year")}-${part("month")}-${part("day")}`;
  };
  const status = (data) => today() < data.start
    ? text("Édition à venir — prix valides uniquement aux dates indiquées.", "Upcoming edition — prices apply only on the dates shown.")
    : today() > data.end
      ? text("Édition terminée — ces prix ne sont plus en vigueur.", "Past edition — these prices are no longer in effect.")
      : text("Édition datée — vérifiez les disponibilités et conditions auprès du marché.", "Dated edition — check availability and conditions with the store.");
  const flyerUrl = lang === "en" && location.pathname.startsWith("/en/")
    ? "./specials.html"
    : `./speciaux-hebdomadaires.html${lang === "en" ? "?lang=en" : ""}`;

  function updateOfferSchema(data) {
    const schema = document.querySelector("#weekly-offers-schema");
    if (!schema) return;
    schema.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": `${text("Spéciaux hebdomadaires", "Weekly specials")} — ${dateLabel(data)}`,
      "itemListElement": data.items.map((item, index) => {
        const offer = {
          "@type": "Offer",
          "name": item.name[lang],
          "validFrom": data.start,
          "validThrough": data.end,
          "seller": {"@id": "https://marchelaflamme.jopism.com/#store"}
        };
        if (item.priceValue !== null) {
          offer.price = item.priceValue;
          offer.priceCurrency = "CAD";
        }
        const description = [item.price[lang], item.detail?.[lang]].filter(Boolean).join(" — ");
        if (description) offer.description = description;
        return {"@type": "ListItem", "position": index + 1, "item": offer};
      })
    });
  }

  function productVisual(item, className) {
    const visual = make("div", className);
    visual.setAttribute("aria-hidden", "true");
    if (item.image) {
      const image = make("img", "");
      image.src = new URL(item.image, new URL(location.pathname.startsWith("/en/") ? "../" : "./", location.href)).href;
      image.alt = "";
      image.loading = "lazy";
      visual.append(image);
    } else {
      visual.classList.add("weekly-visual--placeholder");
      visual.textContent = categories[item.category];
    }
    return visual;
  }

  function showPreview(data) {
    const grid = make("div", "weekly-preview__grid");
    const flyerCard = link("", flyerUrl, "weekly-preview__flyer");
    flyerCard.append(
      make("span", "weekly-preview__eyebrow", "Marché Laflamme"),
      make("strong", "weekly-preview__title", text("Les spéciaux de la semaine", "This week’s specials")),
      make("span", "weekly-preview__date", dateLabel(data)),
      make("span", "weekly-preview__action", text("Voir toutes les offres →", "See all offers →"))
    );
    grid.append(flyerCard);
    const featured = data.items.filter((item) => item.hero);
    const highlights = featured.length ? featured : data.items;
    [...highlights.filter((item) => item.image), ...highlights.filter((item) => !item.image)].slice(0, 3).forEach((item) => {
      const card = make("article", "weekly-preview__card");
      const body = make("div", "weekly-preview__body");
      body.append(make("p", "weekly-card__category", categories[item.category]), make("h3", "", item.name[lang]),
        make("p", "weekly-card__price", item.price[lang]));
      if (item.detail) body.append(make("p", "weekly-card__detail", item.detail[lang]));
      card.append(productVisual(item, "weekly-preview__visual"), body);
      grid.append(card);
    });
    const note = make("p", "weekly-preview__note");
    note.append(document.createTextNode(text("Photos à titre illustratif. ", "Photos are illustrative. ")),
      link(text("Consulter la circulaire officielle ↗", "View the official flyer ↗"),
        "https://marchelaflamme.com/speciaux-hebdomadaires/", "text-link text-link--red"));
    preview.replaceChildren(make("p", "weekly-preview__status", status(data)), grid, note);
  }

  function showFlyer(data) {
    const heading = make("p", "weekly-flyer__dates", dateLabel(data));
    const notice = make("p", "weekly-flyer__notice", status(data));
    const filters = make("div", "weekly-flyer__filters");
    filters.setAttribute("role", "group");
    filters.setAttribute("aria-label", text("Filtrer par catégorie", "Filter by category"));
    const grid = make("div", "weekly-flyer__grid");
    const buttons = [];
    function render(category) {
      grid.replaceChildren();
      data.items.filter((item) => category === "all" || item.category === category).forEach((item) => {
        const card = make("article", "weekly-card");
        const body = make("div", "weekly-card__body");
        body.append(make("p", "weekly-card__category", categories[item.category]), make("h3", "", item.name[lang]),
          make("p", "weekly-card__price", item.price[lang]));
        if (item.detail) body.append(make("p", "weekly-card__detail", item.detail[lang]));
        card.append(productVisual(item, "weekly-card__visual"), body);
        grid.append(card);
      });
    }
    [["all", text("Tout", "All")], ...Object.entries(categories)].forEach(([key, label]) => {
      const button = make("button", "weekly-filter", label);
      button.type = "button";
      button.setAttribute("aria-pressed", String(key === "all"));
      button.addEventListener("click", () => {
        buttons.forEach((other) => other.setAttribute("aria-pressed", String(other === button)));
        render(key);
      });
      buttons.push(button);
      filters.append(button);
    });
    const footnote = make("p", "weekly-flyer__footnote", text(
      "Cette circulaire annonce la livraison gratuite du lundi au vendredi pour un achat minimum de 50 $ effectué en magasin. Le marché se réserve le droit de limiter les quantités. Prix, disponibilités et autres conditions à confirmer.",
      "This flyer advertises free delivery Monday to Friday with a minimum $50 in-store purchase. The store reserves the right to limit quantities. Confirm prices, availability and other terms."
    ));
    const socialLink = link(text("Créer une carte sociale ↗", "Create a social card ↗"),
      `${flyerUrl.split("?")[0]}?view=social${lang === "en" ? "&lang=en" : ""}`, "text-link text-link--red");
    flyer.replaceChildren(heading, notice, filters, grid, footnote, socialLink);
    render("all");
  }

  function showSocial(data) {
    document.body.classList.add("social-view");
    const intro = make("p", "social-instructions", text(
      "Aperçu de démonstration : vérifiez les offres avant publication. Capturez le carré ci-dessous ou imprimez cette page.",
      "Demo preview: verify the offers before publishing. Capture the square below or print this page."
    ));
    const card = make("section", "social-card");
    const logo = make("img", "social-card__logo");
    logo.src = "./assets/marche-laflamme-logo.webp";
    logo.alt = "Marché Laflamme";
    const heroItems = make("div", "social-card__items");
    data.items.filter((item) => item.hero).forEach((item) => {
      const itemCard = make("div", "social-card__item");
      itemCard.append(make("strong", "", item.name[lang]), make("span", "", item.price[lang]));
      if (item.detail) itemCard.append(make("small", "", item.detail[lang]));
      heroItems.append(itemCard);
    });
    card.append(logo, make("p", "social-card__eyebrow", text("Les vedettes de la semaine", "This week’s highlights")),
      make("h2", "", dateLabel(data)), heroItems,
      make("p", "social-card__address", "126, rue Principale · Aylmer"),
      make("p", "social-card__disclaimer", text("Prix valides aux dates indiquées. Conditions et disponibilité à confirmer.", "Prices valid on the dates shown. Conditions and availability to be confirmed.")));
    const caption = make("textarea", "social-caption");
    caption.rows = 8;
    caption.value = `🛒 Les vedettes / This week’s highlights · ${dateLabel(data)}\n\n${data.items.filter((item) => item.hero).map((item) => `• ${item.name.fr} / ${item.name.en} — ${item.price.fr}${item.detail ? ` (${item.detail.fr})` : ""}`).join("\n")}\n\n📍 126, rue Principale, Aylmer\nDétails et conditions / Details and conditions: https://marchelaflamme.com/speciaux-hebdomadaires/\n#AylmerQC #MarcheLaflamme #AchatLocal`;
    const label = make("label", "", text("Légende à copier et à vérifier", "Caption to copy and verify"));
    label.htmlFor = "social-caption";
    caption.id = "social-caption";
    flyer.replaceChildren(intro, noticeForSocial(data), card, label, caption, link(text("Retour aux offres", "Back to offers"), flyerUrl, "text-link text-link--red"));
  }

  function noticeForSocial(data) {
    return make("p", "weekly-flyer__notice", status(data));
  }

  function validDate(value) {
    if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
    const date = new Date(`${value}T12:00:00Z`);
    return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
  }

  fetch(`${location.pathname.startsWith("/en/") ? "../" : "./"}specials.json`)
    .then((response) => {
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return response.json();
    })
    .then((data) => {
      if (!data || !validDate(data.start) || !validDate(data.end) || data.start > data.end ||
          !Array.isArray(data.items) || !data.items.length ||
          new Set(data.items.map((item) => item?.id)).size !== data.items.length ||
          data.items.some((item) => !item || !item.id || !Object.hasOwn(categories, item.category) ||
            !item.name?.fr || !item.name?.en || !item.price?.fr || !item.price?.en ||
            (item.detail && (!item.detail.fr || !item.detail.en)) ||
            (item.priceValue !== null && (!Number.isFinite(item.priceValue) || item.priceValue < 0)))) {
        throw new Error("Invalid specials data");
      }
      updateOfferSchema(data);
      if (preview) showPreview(data);
      if (flyer) {
        if (new URLSearchParams(location.search).get("view") === "social") showSocial(data);
        else showFlyer(data);
      }
    })
    .catch((error) => {
      console.error("Could not load weekly specials:", error);
      const container = flyer || preview;
      const notice = make("p", "weekly-flyer__notice", text(
        "Impossible de charger les offres. Consultez la circulaire officielle.",
        "Could not load the offers. Please consult the official flyer."
      ));
      container.prepend(notice, link(text("Voir la circulaire officielle ↗", "View the official flyer ↗"), "https://marchelaflamme.com/speciaux-hebdomadaires/", "text-link text-link--red"));
    });
})();
