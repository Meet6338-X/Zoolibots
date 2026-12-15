export function createScrollProgress(container) {
  let progress = 0;

  function update() {
    const rect = container.getBoundingClientRect();
    progress = Math.min(1, Math.max(0, -rect.top / Math.max(1, rect.height)));
  }

  update();
  window.addEventListener("scroll", update, { passive: true });

  return {
    value() {
      return progress;
    },
    dispose() {
      window.removeEventListener("scroll", update);
    },
  };
}
