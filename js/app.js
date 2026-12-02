import { onReady } from "./core/utils.js";
import { initHeader } from "./features/header.js";
import { initHome } from "./features/home.js";
import { initLoader } from "./features/loader.js";
import { initAboutReveal } from "./features/aboutReveal.js";
import { initSkillsScroll } from "./features/skillsScroll.js";
import { initTextReveal } from "./features/textReveal.js";
import { initLenis } from "./features/lenis.js";
import { initLogoHover } from "./features/logoHover.js";
import { initTheme } from "./features/theme.js";

onReady(() => {
  initTheme();
  initLenis();
  initHeader();
  initHome();
  initLoader();
  initTextReveal();
  initAboutReveal();
  initSkillsScroll();
  initLogoHover();
  document.fonts?.ready.then(() => window.ScrollTrigger?.refresh());
});
