(() => {
  // Set this to the deployed Worker URL ending in /chat.
  const endpoint = "https://marche-laflamme-chat.broad-feather-47ee.workers.dev/chat";
  const requestedLanguage = new URLSearchParams(location.search).get("lang");
  const language = requestedLanguage ? (requestedLanguage === "en" ? "en" : "fr") : (location.pathname.startsWith("/en/") ? "en" : "fr");
  const text = {
    fr: {
      open: "Clavarder", close: "Fermer le clavardage", title: "Questions au marché",
      intro: "Démonstration avec IA : les renseignements du site ne sont pas confirmés par le marché et peuvent être périmés. Vérifiez les réponses auprès du marché.",
      privacy: "Votre question et la catégorie précédente sont envoyées à Cloudflare. N’indiquez aucun renseignement personnel ou sensible.",
      placeholder: "Votre question", send: "Envoyer", source: "Voir la source",
      unavailable: "Le clavardage n’est pas encore configuré. Appelez le (819) 684-4156.",
      error: "Le service est temporairement indisponible ou sa limite est atteinte. Réessayez plus tard ou appelez le (819) 684-4156.",
      sending: "Recherche en cours…",
    },
    en: {
      open: "Chat", close: "Close chat", title: "Questions for the market",
      intro: "AI demonstration: this site's information has not been confirmed by the market and may be outdated. Verify answers with the market.",
      privacy: "Your question and the previous topic are sent to Cloudflare. Do not include personal or sensitive information.",
      placeholder: "Your question", send: "Send", source: "View source",
      unavailable: "Chat is not configured yet. Call (819) 684-4156.",
      error: "The service is temporarily unavailable or its limit has been reached. Try again later or call (819) 684-4156.",
      sending: "Looking for an answer…",
    },
  }[language];

  const container = document.createElement("aside");
  container.className = "chat";
  container.innerHTML = `
    <section class="chat__panel" id="chat-panel" aria-labelledby="chat-title" hidden>
      <header class="chat__header">
        <h2 id="chat-title"></h2>
        <button class="chat__close" type="button">×</button>
      </header>
      <div class="chat__content">
        <p class="chat__intro"></p>
        <p class="chat__privacy"></p>
        <div class="chat__messages" aria-live="polite" aria-relevant="additions"></div>
        <p class="chat__status" role="status"></p>
        <form class="chat__form">
          <label for="chat-question"></label>
          <textarea id="chat-question" name="question" maxlength="500" rows="2" required></textarea>
          <button type="submit"></button>
        </form>
      </div>
    </section>
    <button class="chat__toggle" type="button" aria-controls="chat-panel" aria-expanded="false"></button>
  `;
  document.body.append(container);
  const panel = container.querySelector(".chat__panel");
  const toggle = container.querySelector(".chat__toggle");
  const close = container.querySelector(".chat__close");
  const form = container.querySelector("form");
  const question = container.querySelector("textarea");
  const send = form.querySelector("button");
  const status = container.querySelector(".chat__status");
  const messages = container.querySelector(".chat__messages");
  let previousTopic = null;

  container.querySelector("#chat-title").textContent = text.title;
  container.querySelector(".chat__intro").textContent = text.intro;
  container.querySelector(".chat__privacy").textContent = text.privacy;
  form.querySelector("label").textContent = text.placeholder;
  question.placeholder = text.placeholder;
  send.textContent = text.send;
  toggle.textContent = text.open;
  close.setAttribute("aria-label", text.close);
  if (!endpoint) {
    status.textContent = text.unavailable;
    question.disabled = true;
    send.disabled = true;
  }

  function setOpen(open) {
    panel.hidden = !open;
    toggle.setAttribute("aria-expanded", String(open));
    if (open) (question.disabled ? close : question).focus();
    else toggle.focus();
  }
  toggle.addEventListener("click", () => setOpen(panel.hidden));
  close.addEventListener("click", () => setOpen(false));
  panel.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setOpen(false);
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const message = question.value.trim();
    if (!message || !endpoint) return;
    send.disabled = true;
    question.disabled = true;
    status.textContent = text.sending;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 45000);
    try {
      const result = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, language, previousTopic }),
        signal: controller.signal,
      });
      if (!result.ok) throw new Error(`Chat request failed: ${result.status}`);
      const data = await result.json();
      if (typeof data.answer !== "string" || typeof data.path !== "string") {
        throw new Error("Invalid chat response");
      }
      const source = new URL(data.path, location.href);
      if (source.origin !== location.origin || !source.pathname.endsWith(".html")) {
        throw new Error("Invalid chat source");
      }
      if (language === "en") source.searchParams.set("lang", "en");
      const userMessage = document.createElement("p");
      userMessage.className = "chat__message chat__message--user";
      userMessage.textContent = message;
      const answer = document.createElement("p");
      answer.className = "chat__message";
      answer.textContent = data.answer;
      const link = document.createElement("a");
      link.href = source.href;
      link.textContent = text.source;
      answer.append(document.createElement("br"), link);
      messages.append(userMessage, answer);
      previousTopic = typeof data.topic === "string" ? data.topic : null;
      question.value = "";
      status.textContent = "";
      messages.scrollTop = messages.scrollHeight;
    } catch (error) {
      console.error("Chat request failed", error);
      status.textContent = text.error;
    } finally {
      clearTimeout(timer);
      send.disabled = false;
      question.disabled = false;
    }
  });
})();
