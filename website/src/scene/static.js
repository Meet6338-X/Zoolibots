export function createStaticFallback(container) {
  const wide = container.clientWidth > 860;
  const block = document.createElement("div");
  block.setAttribute("aria-hidden", "true");
  block.style.cssText = [
    "position:absolute",
    wide ? "left:56%" : "left:0",
    "right:0",
    "top:0",
    "bottom:0",
    "pointer-events:none",
    "background:" +
      "radial-gradient(circle at 70% 42%, #f2b84b 0 6%, transparent 6.5%)," +
      "radial-gradient(circle at 50% 50%, #d9643a 0 26%, transparent 26.5%)," +
      "radial-gradient(circle at 50% 50%, #2f5d46 0 40%, transparent 40.5%)",
  ].join(";");
  container.appendChild(block);

  return {
    dispose() {
      block.remove();
    },
  };
}
