import { createFrameScheduler } from "../../core/utils.js";

export function setActiveNavLink(header, sectionId) {
  const targetId = sectionId?.replace(/^#/, "");

  if (!targetId) {
    return;
  }

  header?.querySelectorAll(".header-nav__link").forEach((link) => {
    const linkId = link.getAttribute("href")?.replace(/^#/, "");
    link.classList.toggle("header-nav__link--active", linkId === targetId);
  });
}

export function initActiveNavigation(header) {
  function updateActiveNavLink() {
    const sections = Array.from(document.querySelectorAll("main section[id]"));

    if (!sections.length) {
      return;
    }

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
  window.addEventListener("scroll", scheduleActiveLinkUpdate, {
    passive: true,
  });
  window.addEventListener("resize", scheduleActiveLinkUpdate);
  scheduleActiveLinkUpdate();
}
