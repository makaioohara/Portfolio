import { createFrameScheduler } from "../core/utils.js";
import { initActiveNavigation } from "./header/activeNavigation.js";
import { initHeaderMenu } from "./header/menu.js";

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
