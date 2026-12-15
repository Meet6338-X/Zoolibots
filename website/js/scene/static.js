export function createStaticFallback(container) {
  const block = document.createElement('div');
  block.setAttribute('aria-hidden', 'true');
  block.style.cssText = [
    'position:absolute',
    'inset:0',
    'width:100%',
    'height:100%',
    'pointer-events:none',
    'background:' +
      'radial-gradient(circle at 68% 38%, #f2b84b 0 9%, transparent 9.5%),' +
      'radial-gradient(circle at 50% 62%, #d9643a 0 22%, transparent 22.5%),' +
      'radial-gradient(circle at 50% 62%, #2f5d46 0 34%, transparent 34.5%),' +
      '#17211b',
  ].join(';');
  container.appendChild(block);

  return {
    dispose() {
      block.remove();
    },
  };
}
