import * as THREE from "three";
import { createCore } from "./scene/core.js";
import { createScrollProgress } from "./scene/scroll.js";
import { createStaticFallback } from "./scene/static.js";
import { createZoo } from "../src/scene/zoo.js";

const ZOO_REACH = 4.2;

function mountZoo(container) {
  let core;
  try {
    core = createCore(container);
  } catch (error) {
    console.warn("WebGL unavailable, showing static fallback", error);
    return createStaticFallback(container);
  }

  const zoo = createZoo(THREE);
  core.scene.add(zoo.group);
  const scroll = createScrollProgress(container.parentElement ?? container);
  const canvas = core.renderer.domElement;

  let frameId = 0;
  let visible = true;
  let contextLost = false;

  function placeZoo() {
    const w = container.clientWidth;
    const h = container.clientHeight;
    if (w === 0 || h === 0) return;
    const halfH = core.camera.position.z * Math.tan(THREE.MathUtils.degToRad(core.camera.fov / 2));
    const halfW = halfH * (w / h);
    zoo.group.position.set(0, 0, 0);
    zoo.group.scale.setScalar((0.9 * Math.min(halfW, halfH)) / ZOO_REACH);
  }

  function frame(time) {
    const progress = scroll.value();
    zoo.update(progress, time);
    core.camera.position.x = Math.sin(progress * Math.PI) * 0.6;
    core.camera.lookAt(0, 0, 0);
    core.render();
    frameId = requestAnimationFrame(frame);
  }

  function start() {
    if (frameId === 0 && visible && !contextLost) frameId = requestAnimationFrame(frame);
  }

  function stop() {
    if (frameId !== 0) {
      cancelAnimationFrame(frameId);
      frameId = 0;
    }
  }

  function onContextLost(event) {
    event.preventDefault();
    contextLost = true;
    stop();
  }

  function onContextRestored() {
    contextLost = false;
    start();
  }

  const intersection = new IntersectionObserver((entries) => {
    visible = entries[entries.length - 1].isIntersecting;
    if (visible) start();
    else stop();
  });

  const resizeObserver = new ResizeObserver(() => {
    core.resize();
    placeZoo();
  });

  canvas.addEventListener("webglcontextlost", onContextLost);
  canvas.addEventListener("webglcontextrestored", onContextRestored);
  placeZoo();
  resizeObserver.observe(container);
  intersection.observe(container);
  start();

  return {
    dispose() {
      stop();
      canvas.removeEventListener("webglcontextlost", onContextLost);
      canvas.removeEventListener("webglcontextrestored", onContextRestored);
      intersection.disconnect();
      resizeObserver.disconnect();
      scroll.dispose();
      zoo.dispose();
      core.dispose();
    },
  };
}

export function initScene(container) {
  const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  let mounted = null;

  function mount() {
    mounted = reduceQuery.matches ? createStaticFallback(container) : mountZoo(container);
  }

  function onMotionChange() {
    mounted.dispose();
    mount();
  }

  reduceQuery.addEventListener("change", onMotionChange);
  mount();

  return {
    dispose() {
      reduceQuery.removeEventListener("change", onMotionChange);
      mounted.dispose();
    },
  };
}
