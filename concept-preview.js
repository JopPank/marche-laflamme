const languageButtons = document.querySelectorAll("[data-language]");
const translatableElements = document.querySelectorAll("[data-fr][data-en]");

function setLanguage(language) {
  const suffix = language === "en" ? "En" : "Fr";
  document.documentElement.lang = language === "en" ? "en-CA" : "fr-CA";
  translatableElements.forEach((element) => {
    if (element instanceof HTMLImageElement) {
      element.alt = element.dataset[language];
    } else {
      element.textContent = element.dataset[language];
    }
  });
  document.title = document.querySelector("title").dataset[`title${suffix}`];
  document.querySelector('meta[name="description"]').content =
    document.querySelector('meta[name="description"]').dataset[`description${suffix}`];
  document.querySelector(".language-switch").setAttribute(
    "aria-label",
    document.querySelector(".language-switch").dataset[`label${suffix}`]
  );
  languageButtons.forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.language === language));
  });
}

languageButtons.forEach((button) => {
  button.addEventListener("click", () => setLanguage(button.dataset.language));
});
