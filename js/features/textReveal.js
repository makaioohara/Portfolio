import { prefersReducedMotion } from "../core/utils.js";
import { splitWords } from "./text/splitWords.js";

const WORD_CLASS = "reveal-word";
const TEXT_SELECTOR = ".reveal-text";
const TRIGGER_SELECTOR = ".reveal-section";

export function initTextReveal() {
  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;
  const textEls = document.querySelectorAll(TEXT_SELECTOR);

  if (!gsap || !ScrollTrigger || !textEls.length) {
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  textEls.forEach((textEl) => {
    const trigger = textEl.closest(TRIGGER_SELECTOR) ?? textEl;
    const wordSpans = splitWords(textEl, WORD_CLASS);

    if (!wordSpans.length) {
      return;
    }

    if (prefersReducedMotion()) {
      return;
    }

    gsap.fromTo(
      wordSpans,
      { opacity: 0.24 },
      {
        opacity: 1,
        ease: "none",
        stagger: 0.1,
        duration: 0.5,
        scrollTrigger: {
          trigger,
          start: "top 40%",
          end: "bottom 98%",
          scrub: 1.5,
        },
      },
    );
  });
}
