import "@fontsource/fraunces/400.css";
import "@fontsource/fraunces/600.css";
import "@fontsource/fraunces/800.css";
import "@fontsource/ibm-plex-sans/400.css";
import "@fontsource/ibm-plex-sans/500.css";
import "@fontsource/ibm-plex-sans/600.css";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import * as THREE from "three";
import { createCore } from "./scene/core.js";
import { createZoo, DEPARTMENTS } from "./scene/zoo.js";
import { createStaticFallback } from "./scene/static.js";

const ZOO_REACH = 4.2;

const stage = document.getElementById("stage");
const hero = stage.parentElement;
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function mountFallback() {
  createStaticFallback(stage);
}

function createLabel() {
  const label = document.createElement("div");
  label.className = "zoo-label";
  const WIDE_CSS = [
    "position:absolute",
    "right:4%",
    "bottom:6%",
    "max-width:320px",
    "text-align:right",
    "pointer-events:none",
    "font-family:inherit",
    "color:#17211b",
  ].join(";");
  const NARROW_CSS = ["order:3", "margin-top:12px", "pointer-events:none", "font-family:inherit", "color:#17211b"].join(";");
  label.style.cssText = WIDE_CSS;
  const heading = document.createElement("div");
  heading.style.cssText = "font-size:13px;letter-spacing:0.08em;text-transform:uppercase;color:#2f5d46";
  const line = document.createElement("div");
  line.style.cssText = "font-size:17px;margin-top:6px";
  label.append(heading, line);
  stage.appendChild(label);
  return {
    el: label,
    setNarrow(narrow) {
      if (narrow) hero.appendChild(label);
      else stage.appendChild(label);
      label.style.cssText = narrow ? NARROW_CSS : WIDE_CSS;
    },
    show(dept) {
      heading.textContent = `${dept.name} · ${dept.animal}`;
      line.textContent = dept.line;
    },
  };
}

function startScene() {
  let core;
  try {
    core = createCore(stage);
  } catch (error) {
    console.warn("WebGL unavailable, showing static fallback", error);
    mountFallback();
    return;
  }

  const zoo = createZoo(THREE);
  core.scene.add(zoo.group);
  const label = createLabel();
  let shownFront = -1;

  const animated = !reduceMotion.matches;
  let narrow = false;
  let progress = 0;
  let frameId = 0;
  let visible = true;

  function readProgress() {
    if (!animated) {
      placeLabel();
      return;
    }
    const rect = hero.getBoundingClientRect();
    progress = Math.min(1, Math.max(0, -rect.top / rect.height));
  }

  function layout() {
    const w = stage.clientWidth;
    const h = stage.clientHeight;
    const halfH = 9 * Math.tan(THREE.MathUtils.degToRad(22.5));
    const halfW = halfH * (w / h);
    const wasNarrow = narrow;
    narrow = !(w / h >= 1 && w > 860);
    if (narrow !== wasNarrow) label.setNarrow(narrow);
    if (!narrow) {
      zoo.group.position.set(0.44 * halfW, 0, 0);
      zoo.group.scale.setScalar(Math.min(0.55 * halfW, 0.9 * halfH) / ZOO_REACH);
    } else {
      const scale = Math.min(0.9 * halfW, 0.9 * halfH) / ZOO_REACH;
      zoo.group.position.set(0, halfH - ZOO_REACH * scale, 0);
      zoo.group.scale.setScalar(scale);
    }
  }

  function placeLabel() {
    if (narrow) return;
    const r = hero.getBoundingClientRect();
    const inView = r.bottom > 0 && r.top < window.innerHeight;
    label.el.style.position = inView ? "fixed" : "absolute";
  }

  function draw(time) {
    placeLabel();
    const front = zoo.update(progress, time);
    if (front !== shownFront) {
      shownFront = front;
      label.show(DEPARTMENTS[front]);
    }
    core.camera.position.x = Math.sin(progress * Math.PI) * 0.6;
    core.camera.lookAt(0, 0, 0);
    core.render();
  }

  function frame(time) {
    draw(time);
    frameId = requestAnimationFrame(frame);
  }

  function start() {
    if (frameId === 0 && visible) frameId = requestAnimationFrame(frame);
  }

  function stop() {
    if (frameId !== 0) {
      cancelAnimationFrame(frameId);
      frameId = 0;
    }
  }

  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  const canvas = core.renderer.domElement;
  const INTERACTIVE = "a,button,input,select,textarea,summary,label";

  function animalAt(event) {
    if (event.target.closest(INTERACTIVE)) return -1;
    const rect = canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    if (x < 0 || y < 0 || x > rect.width || y > rect.height) return -1;
    pointer.set((x / rect.width) * 2 - 1, -(y / rect.height) * 2 + 1);
    raycaster.setFromCamera(pointer, core.camera);
    return zoo.pick(raycaster);
  }

  function onPointerMove(event) {
    hero.style.cursor = animalAt(event) === -1 ? "" : "pointer";
  }

  function onClick(event) {
    if (window.getSelection().toString() !== "") return;
    const index = animalAt(event);
    if (index === -1) return;
    document.getElementById(`dept-${DEPARTMENTS[index].name.toLowerCase()}`)?.scrollIntoView({ behavior: animated ? "smooth" : "auto" });
  }

  const observer = new IntersectionObserver((entries) => {
    visible = entries[0].isIntersecting;
    if (visible) start();
    else stop();
  });

  readProgress();
  layout();
  window.addEventListener("scroll", readProgress, { passive: true });
  window.addEventListener("resize", () => {
    layout();
    if (!animated) draw(0);
  });
  window.addEventListener("pointermove", onPointerMove, { passive: true });
  window.addEventListener("click", onClick);
  if (animated) {
    observer.observe(hero);
    start();
  } else {
    draw(0);
  }
}

startScene();
