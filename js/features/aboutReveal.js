import { splitWords } from "./text/splitWords.js";

export function initAboutReveal() {
  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;
  const section = document.querySelector("#section-about");
  const intro = section?.querySelector(".blur-reveal-text");
  const dedicated = section?.querySelector(".dedicated");

  if (!gsap || !ScrollTrigger || !section || !intro || !dedicated) {
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  const label = section.querySelector(".about-section__text--label");
  const values = gsap.utils.toArray(".dedicated__value", section);
  const words = splitWords(intro, "word", { accessibleText: true });
  const mediaQuery = gsap.matchMedia();

  mediaQuery.add("(prefers-reduced-motion: no-preference)", () => {
    gsap.set(words, {
      opacity: 0,
      y: 14,
      filter: "blur(10px)",
      force3D: true,
    });
    gsap.set(intro, { autoAlpha: 1, y: 0, filter: "blur(0px)" });
    gsap.set(dedicated, { autoAlpha: 0 });
    if (label) gsap.set(label, { autoAlpha: 0, y: 12 });
    gsap.set(values, {
      autoAlpha: 0,
      y: 40,
      filter: "blur(8px)",
      force3D: true,
    });

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: () => "+=" + window.innerHeight * 6.5,
        pin: true,
        scrub: 1.1,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onLeave: () => {
          const skills = document.querySelector("#section-skills");
          if (!skills) return;

          if (window.__portfolioLenis) {
            window.__portfolioLenis.scrollTo(skills, { duration: 1.1 });
          } else {
            skills.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        },
      },
      defaults: { ease: "power2.inOut" },
    });

    timeline.to(
      words,
      {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        duration: 1,
        ease: "power2.out",
        stagger: 0.12,
      },
      0,
    );

    timeline.to({}, { duration: 0.8 });
    timeline.to(intro, {
      autoAlpha: 0,
      y: -24,
      filter: "blur(10px)",
      duration: 1,
      ease: "power2.in",
    });

    timeline.to(
      dedicated,
      { autoAlpha: 1, duration: 0.2, ease: "none" },
      ">-0.3",
    );
    if (label) {
      timeline.to(
        label,
        { autoAlpha: 1, y: 0, duration: 0.8, ease: "power2.out" },
        "<",
      );
    }

    values.forEach((value, index) => {
      const isLast = index === values.length - 1;

      timeline.to(
        value,
        {
          autoAlpha: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 1,
          ease: "power3.out",
        },
        index === 0 ? ">-0.1" : ">-0.25",
      );
      timeline.to({}, { duration: 0.7 });
      timeline.to(value, {
        autoAlpha: 0,
        y: -40,
        filter: "blur(8px)",
        duration: 1,
        ease: "power2.in",
      });

      if (isLast && label) {
        timeline.to(
          label,
          {
            autoAlpha: 0,
            y: -12,
            duration: 0.6,
            ease: "power1.in",
          },
          "<",
        );
      }
    });

    timeline.set(dedicated, { autoAlpha: 0 });
    timeline.to({}, { duration: 0.8 });

    return () => {
      timeline.scrollTrigger?.kill();
      timeline.kill();
    };
  });

  mediaQuery.add("(prefers-reduced-motion: reduce)", () => {
    gsap.set(words, { clearProps: "all" });
    gsap.set([intro, dedicated, label, ...values].filter(Boolean), {
      clearProps: "all",
    });
  });
}
