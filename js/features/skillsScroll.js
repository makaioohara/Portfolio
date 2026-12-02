export function initSkillsScroll() {
  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;
  const section = document.querySelector("#section-skills");
  const viewport = section?.querySelector(".tech-viewport");
  const track = section?.querySelector(".tech-grid");
  const items = section ? gsap?.utils.toArray(".tech-item", section) : [];

  if (
    !gsap ||
    !ScrollTrigger ||
    !section ||
    !viewport ||
    !track ||
    items.length < 2
  ) {
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  const parts = items.map((item) => ({
    item,
    icon: item.querySelector("img, svg"),
    label: item.querySelector(".tech-label, span, p, figcaption"),
  }));
  const icons = parts.map((p) => p.icon).filter(Boolean);
  const labels = parts.map((p) => p.label).filter(Boolean);

  const mediaQuery = gsap.matchMedia();
  mediaQuery.add("(prefers-reduced-motion: no-preference)", () => {
    let centers = [];
    let spacing = 1;
    let midpoint = 0;
    let leftEdge = 0;
    let rightEdge = 0;
    let edgeFadeStart = 0;
    let edgeFadeLength = 1;

    function measure() {
      gsap.set(track, { x: 0 });
      gsap.set(items, { x: 0, opacity: 1 });
      gsap.set(icons, { scale: 1 });
      gsap.set(labels, { scale: 1 });

      const trackLeft = track.getBoundingClientRect().left;
      centers = items.map((item) => {
        const rect = item.getBoundingClientRect();
        return rect.left - trackLeft + rect.width / 2;
      });
      spacing = centers.length > 1 ? centers[1] - centers[0] : 1;
      midpoint =
        viewport.getBoundingClientRect().left +
        viewport.clientWidth / 2 -
        track.getBoundingClientRect().left;
      leftEdge =
        viewport.getBoundingClientRect().left -
        track.getBoundingClientRect().left;
      rightEdge = leftEdge + viewport.clientWidth;
      edgeFadeStart = viewport.clientWidth * 0.18;
      edgeFadeLength = viewport.clientWidth * 0.12;
    }

    function render() {
      const x = gsap.getProperty(track, "x");

      parts.forEach(({ item, icon, label }, i) => {
        const t = (centers[i] + x - midpoint) / spacing;
        const d = Math.abs(t);

        const focus = 0.5 * (1 + Math.cos(Math.PI * Math.min(d, 1)));

        const colorFocus = Math.exp(-d * d * 1.2);

        const push = t * focus * 70;
        const center = centers[i] + x + push;
        const edgeDistance = Math.min(center - leftEdge, rightEdge - center);
        const edgeFade = gsap.utils.clamp(
          0,
          1,
          (edgeDistance - edgeFadeStart) / edgeFadeLength,
        );
        const opacity = Math.exp(-d * d * 0.4) * edgeFade;

        gsap.set(item, { opacity, x: push });

        if (icon) {
          const gray = (1 - colorFocus) * 0.9;
          const bright = 0.65 + colorFocus * 0.35;
          gsap.set(icon, {
            scale: 0.85 + focus * 0.9,
            filter: `grayscale(${gray.toFixed(3)}) brightness(${bright.toFixed(3)})`,
          });
        }

        if (label) {
          gsap.set(label, {
            scale: 0.92 + focus * 0.16,
          });
        }
      });
    }

    function getDistance() {
      return Math.max(0, track.scrollWidth - viewport.clientWidth);
    }

    measure();
    ScrollTrigger.addEventListener("refreshInit", measure);

    const tween = gsap.to(track, {
      x: () => -getDistance(),
      ease: "none",
      onUpdate: render,
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: () => `+=${getDistance()}`,
        pin: true,
        scrub: 0.8,
        invalidateOnRefresh: true,
        anticipatePin: 1,
      },
    });

    render();

    return () => {
      ScrollTrigger.removeEventListener("refreshInit", measure);
      tween.scrollTrigger?.kill();
      tween.kill();
      gsap.set(track, { clearProps: "transform" });
      gsap.set(items, { clearProps: "transform,opacity" });
      gsap.set(icons, { clearProps: "transform,filter" });
      gsap.set(labels, { clearProps: "transform,color" });
    };
  });
}
