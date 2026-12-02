export function initHome() {
  const deck = document.querySelector(".home-section__deck");

  if (!deck) {
    return;
  }

  let swapped = false;

  deck.addEventListener("mouseenter", () => {
    swapped = !swapped;
    deck.classList.toggle("is-swapped", swapped);
    deck.classList.toggle("is-reversed", !swapped);
  });
}