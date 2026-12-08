import { createFrameScheduler } from "../utils.js";

function setActiveNavLink(header, sectionId) {
  const targetId = sectionId?.replace(/^#/, "");
  if (!targetId) return;

  header?.querySelectorAll(".header-nav__link").forEach((link) => {
    const linkId = link.getAttribute("href")?.replace(/^#/, "");
    link.classList.toggle("header-nav__link--active", linkId === targetId);
  });
}

function initActiveNavigation(header) {
  function updateActiveNavLink() {
    const sections = Array.from(document.querySelectorAll("main section[id]"));
    if (!sections.length) return;

    const viewportCenter = window.innerHeight * 0.35;
    let activeId = sections[0]?.id || "section-home";
    let closestDistance = Infinity;

    sections.forEach((section) => {
      const rect = section.getBoundingClientRect();
      const isInView =
        rect.top <= viewportCenter && rect.bottom >= viewportCenter;
      if (isInView) {
        activeId = section.id;
        closestDistance = -1;
        return;
      }

      const distance = Math.abs(rect.top - viewportCenter);
      if (distance < closestDistance) {
        closestDistance = distance;
        activeId = section.id;
      }
    });

    setActiveNavLink(header, activeId);
  }

  const scheduleActiveLinkUpdate = createFrameScheduler(updateActiveNavLink);
  window.addEventListener("scroll", scheduleActiveLinkUpdate, { passive: true });
  window.addEventListener("resize", scheduleActiveLinkUpdate);
  scheduleActiveLinkUpdate();
}

function initHeaderMenu(header) {
  const navList = header?.querySelector(".header-nav__list");
  const navToggle = header?.querySelector("#header-nav-toggle");
  const navMoreToggle = header?.querySelector("#header-nav-more-toggle");
  const navMoreMenu = header?.querySelector("#header-nav-more-menu");
  const tabletMenuQuery = window.matchMedia("(max-width: 820px)");

  function setMainMenuState(isOpen) {
    if (!navToggle) return;

    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu",
    );
    navList?.classList.toggle("is-open", isOpen);
    if (!navMoreMenu) return;

    if (tabletMenuQuery.matches) {
      navMoreMenu.hidden = !isOpen;
      navMoreMenu.classList.toggle("is-open", isOpen);
      navMoreToggle?.setAttribute("aria-expanded", String(isOpen));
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
    if (!navMoreToggle) return;

    navMoreToggle.setAttribute("aria-expanded", String(isOpen));
    navMoreToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu",
    );
    if (!navMoreMenu) return;

    if (tabletMenuQuery.matches) {
      navMoreMenu.hidden = !isOpen;
      navMoreMenu.classList.toggle("is-open", isOpen);
      navList?.classList.toggle("is-open", isOpen);
      navToggle?.setAttribute("aria-expanded", String(isOpen));
      navToggle?.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu",
      );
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
    if (!isOpen) setMoreMenuState(false);
  });
  navMoreToggle?.addEventListener("click", (event) => {
    event.stopPropagation();
    const isOpen = navMoreToggle.getAttribute("aria-expanded") !== "true";
    setMoreMenuState(isOpen);
    if (isOpen) setMainMenuState(true);
  });

  if (typeof tabletMenuQuery.addEventListener === "function") {
    tabletMenuQuery.addEventListener("change", resetMenuState);
  } else {
    tabletMenuQuery.addListener(resetMenuState);
  }

  document.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    if (!target.closest(".header-nav")) {
      resetMenuState();
      return;
    }
    const clickedMenu =
      target.closest(".header-nav__list") ||
      target.closest(".header-nav__more") ||
      target.closest(".header-nav__toggle") ||
      target.closest(".header-nav__more-toggle");
    if (!clickedMenu) resetMenuState();
  });

  header?.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", () => {
      setActiveNavLink(header, link.getAttribute("href"));
      resetMenuState();
    });
  });

  document.addEventListener("keydown", (event) => {
    const isMainMenuOpen = navToggle?.getAttribute("aria-expanded") === "true";
    const isMoreMenuOpen = navMoreToggle?.getAttribute("aria-expanded") === "true";
    if (event.key === "Escape" && (isMainMenuOpen || isMoreMenuOpen)) {
      event.preventDefault();
      resetMenuState();
      navToggle?.focus();
    }
  });

  return resetMenuState;
}

export function initHeader() {
  const root = document.documentElement;
  const header = document.querySelector("header");
  function syncHeaderHeight() {
    const headerHeight = header ? header.offsetHeight : 0;
    root.style.setProperty("--headersize", `${headerHeight}px`);
  }

  const resetMenuState = initHeaderMenu(header);
  const scheduleHeaderSync = createFrameScheduler(() => {
    syncHeaderHeight();
    resetMenuState();
  });

  syncHeaderHeight();
  window.addEventListener("load", syncHeaderHeight, { once: true });
  window.addEventListener("resize", scheduleHeaderSync);
  initActiveNavigation(header);
}
