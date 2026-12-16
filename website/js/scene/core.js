import * as THREE from "three";

const MOBILE_PIXEL_RATIO_CAP = 1.5;
const DESKTOP_PIXEL_RATIO_CAP = 2;

export function createCore(container) {
  const coarse = window.matchMedia("(pointer: coarse)").matches;
  const pixelRatioCap = coarse ? MOBILE_PIXEL_RATIO_CAP : DESKTOP_PIXEL_RATIO_CAP;
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, pixelRatioCap));
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
  camera.position.set(0, 0, 9);

  scene.add(new THREE.AmbientLight(0xffffff, 0.8));
  const key = new THREE.DirectionalLight(0xffffff, 1.4);
  key.position.set(4, 6, 6);
  scene.add(key);

  function resize() {
    const w = container.clientWidth;
    const h = container.clientHeight;
    if (w === 0 || h === 0) return;
    renderer.setSize(w, h);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }

  function render() {
    renderer.render(scene, camera);
  }

  function dispose() {
    renderer.domElement.remove();
    renderer.dispose();
    renderer.forceContextLoss();
  }

  resize();

  return { scene, camera, renderer, resize, render, dispose };
}
