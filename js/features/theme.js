const THEME_STORAGE_KEY = "portfolio-theme";
const DEFAULT_THEME = "dark";

export function initTheme() {
  const root = document.documentElement;
  const toggle = document.getElementById("header-theme-toggle");
  let theme = DEFAULT_THEME;

  try {
    const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (savedTheme === "light" || savedTheme === "dark") {
      theme = savedTheme;
    }
  } catch {
    // Theme switching still works when storage is unavailable.
  }

  function setTheme(nextTheme) {
    theme = nextTheme;
    root.dataset.theme = theme;
    root
      .querySelectorAll("img[data-theme-light-src][data-theme-dark-src]")
      .forEach((image) => {
        const source = image.getAttribute(`data-theme-${theme}-src`);
        if (source) {
          image.src = source;
        }
      });
    toggle?.setAttribute(
      "aria-label",
      theme === "dark" ? "Switch to light theme" : "Switch to dark theme",
    );

    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Keep the selected theme for the current page session.
    }
  }

  setTheme(theme);
  toggle?.addEventListener("click", () => {
    setTheme(theme === "dark" ? "light" : "dark");
  });
}
