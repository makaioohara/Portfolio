import { setActiveNavLink } from "./activeNavigation.js";

export function initHeaderMenu(header) {
  const navList = header?.querySelector(".header-nav__list");
  const navToggle = header?.querySelector("#header-nav-toggle");
  const navMoreToggle = header?.querySelector("#header-nav-more-toggle");
  const navMoreMenu = header?.querySelector("#header-nav-more-menu");
  const tabletMenuQuery = window.matchMedia("(max-width: 820px)");

  function setMainMenuState(isOpen) {
    if (!navToggle) {
      return;
    }

    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu",
    );
    navList?.classList.toggle("is-open", isOpen);

    if (!navMoreMenu) {
      return;
    }

    if (tabletMenuQuery.matches) {
      navMoreMenu.hidden = !isOpen;
      navMoreMenu.classList.toggle("is-open", isOpen);
      return;
    }

    if (!isOpen && navMoreToggle?.getAttribute("aria-expanded") !== "true") {
      navMoreMenu.classList.remove("is-open");
      window.setTimeout(() => {
        if (navMoreToggle?.getAttribute("aria-expanded") !== "true") {
          navMoreMenu.hidden = true;
        }
      }, 220);
    }
  }

  function setMoreMenuState(isOpen) {
    if (!navMoreToggle) {
      return;
    }

    navMoreToggle.setAttribute("aria-expanded", String(isOpen));
    navMoreToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu",
    );

    if (!navMoreMenu) {
      return;
    }

    if (isOpen) {
      navMoreMenu.hidden = false;
      window.requestAnimationFrame(() => {
        navMoreMenu.classList.add("is-open");
      });
      return;
    }

    navMoreMenu.classList.remove("is-open");
    window.setTimeout(() => {
      if (navMoreToggle?.getAttribute("aria-expanded") !== "true") {
        navMoreMenu.hidden = true;
      }
    }, 220);
  }

  function resetMenuState() {
    navList?.classList.remove("is-open");
    navMoreMenu?.classList.remove("is-open");
    if (navMoreMenu) {
      navMoreMenu.hidden = true;
    }

    navToggle?.setAttribute("aria-expanded", "false");
    navMoreToggle?.setAttribute("aria-expanded", "false");
    navToggle?.setAttribute("aria-label", "Open navigation menu");
    navMoreToggle?.setAttribute("aria-label", "Open navigation menu");
  }

  resetMenuState();

  navToggle?.addEventListener("click", (event) => {
    event.stopPropagation();
    const isOpen = navToggle.getAttribute("aria-expanded") !== "true";
    setMainMenuState(isOpen);
    if (!isOpen) {
      setMoreMenuState(false);
    }
  });

  navMoreToggle?.addEventListener("click", (event) => {
    event.stopPropagation();
    const isOpen = navMoreToggle.getAttribute("aria-expanded") !== "true";
    setMoreMenuState(isOpen);
    if (isOpen) {
      setMainMenuState(true);
    }
  });

  tabletMenuQuery.addEventListener("change", resetMenuState);

  document.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof Element)) {
      return;
    }

    const clickedInsideHeader = target.closest(".header-nav");
    if (!clickedInsideHeader) {
      resetMenuState();
      return;
    }

    if (
      !target.closest(".header-nav__list") &&
      !target.closest(".header-nav__more") &&
      !target.closest(".header-nav__toggle") &&
      !target.closest(".header-nav__more-toggle")
    ) {
      resetMenuState();
    }
  });

  header?.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", () => {
      setActiveNavLink(header, link.getAttribute("href"));
      resetMenuState();
    });
  });

  document.addEventListener("keydown", (event) => {
    const isMainMenuOpen = navToggle?.getAttribute("aria-expanded") === "true";
    const isMoreMenuOpen =
      navMoreToggle?.getAttribute("aria-expanded") === "true";

    if (event.key === "Escape" && (isMainMenuOpen || isMoreMenuOpen)) {
      event.preventDefault();
      resetMenuState();
      navToggle?.focus();
    }
  });

  return resetMenuState;
}
