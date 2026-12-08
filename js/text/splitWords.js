export function splitWords(
  element,
  className,
  { accessibleText = false } = {},
) {
  const selector = `.${className}`;

  if (element.dataset.split === "true") {
    return element.querySelectorAll(selector);
  }

  const words = element.textContent.trim().split(/\s+/).filter(Boolean);
  if (!words.length) {
    return [];
  }

  if (accessibleText) {
    element.setAttribute("aria-label", words.join(" "));
  }

  const fragment = document.createDocumentFragment();
  words.forEach((word, index) => {
    if (index > 0) {
      fragment.append(" ");
    }

    const span = document.createElement("span");
    span.className = className;
    if (accessibleText) {
      span.setAttribute("aria-hidden", "true");
    }
    span.textContent = word;
    fragment.appendChild(span);
  });

  element.replaceChildren(fragment);
  element.dataset.split = "true";
  return element.querySelectorAll(selector);
}
