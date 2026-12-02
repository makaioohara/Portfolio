export function initLogoHover() {
  const logo = document.querySelector(".header-nav__logo");
  if (!logo || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  const radius = 17;
  const ease = 0.7;

  [...logo.childNodes].forEach((node) => {
    if (node.nodeType !== Node.TEXT_NODE) {
      return;
    }

    const fragment = document.createDocumentFragment();
    for (const character of node.textContent.trim()) {
      const span = document.createElement("span");
      span.className = "ch";
      span.setAttribute("aria-hidden", "true");
      span.textContent = character;
      fragment.appendChild(span);
    }
    node.replaceWith(fragment);
  });

  const letters = [...logo.querySelectorAll(".ch")].map((element) => ({
    element,
    value: 0,
    centerX: 0,
    centerY: 0,
  }));
  let pointer = null;
  let frame = null;

  function measureLetters() {
    letters.forEach((letter) => {
      const rect = letter.element.getBoundingClientRect();
      letter.centerX = rect.left + rect.width / 2;
      letter.centerY = rect.top + rect.height / 2;
    });
  }

  function scheduleAnimation() {
    if (frame === null) {
      frame = window.requestAnimationFrame(animate);
    }
  }

  function animate() {
    frame = null;
    let changing = false;

    letters.forEach((letter) => {
      const target = pointer
        ? Math.max(
            0,
            1 -
              Math.hypot(
                pointer.x - letter.centerX,
                pointer.y - letter.centerY,
              ) /
                radius,
          )
        : 0;
      const difference = target - letter.value;

      if (Math.abs(difference) < 0.005) {
        letter.value = target;
      } else {
        letter.value += difference * ease;
        changing = true;
      }

      letter.element.style.setProperty("--v", letter.value.toFixed(3));
    });

    if (changing) {
      scheduleAnimation();
    }
  }

  measureLetters();
  document.fonts?.ready.then(() => {
    measureLetters();
    scheduleAnimation();
  });
  window.addEventListener("resize", () => {
    measureLetters();
    scheduleAnimation();
  });
  window.addEventListener("pointermove", (event) => {
    pointer = { x: event.clientX, y: event.clientY };
    scheduleAnimation();
  });
  document.addEventListener("pointerleave", () => {
    pointer = null;
    scheduleAnimation();
  });
}
