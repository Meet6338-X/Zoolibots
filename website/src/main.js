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
const MOTION_KEY = "zoo-motion";
const MIN_DIST = 8.6;
const MAX_DIST = 13;
const MAX_YAW = 0.9;
const MIN_PITCH = -0.2;
const MAX_PITCH = 0.7;
const DRAG_THRESHOLD = 5;

function readMotionOff() {
  try {
    return localStorage.getItem(MOTION_KEY) === "off";
  } catch {
    return false;
  }
}

function writeMotion(on) {
  try {
    localStorage.setItem(MOTION_KEY, on ? "on" : "off");
  } catch {
    return;
  }
}

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

function mountFallback() {
  createStaticFallback(stage);
}

function createLabel() {
  const label = document.createElement("div");
  label.className = "zoo-label";
  const WIDE_CSS = [
    "position:absolute",
    "left:50%",
    "transform:translateX(-50%)",
    "bottom:4%",
    "width:min(90%,420px)",
    "text-align:center",
    "pointer-events:none",
    "font-family:inherit",
    "color:#17211b",
  ].join(";");
  label.style.cssText = WIDE_CSS;
  const heading = document.createElement("div");
  heading.style.cssText = "font-size:13px;letter-spacing:0.08em;text-transform:uppercase;color:#2f5d46";
  const line = document.createElement("div");
  line.style.cssText = "font-size:17px;margin-top:6px";
  label.append(heading, line);
  stage.appendChild(label);
  return {
    el: label,
    show(dept) {
      heading.textContent = `${dept.name} · ${dept.animal}`;
      line.textContent = dept.line;
    },
  };
}

function createMotionToggle(onToggle) {
  const button = document.createElement("button");
  button.type = "button";
  button.style.cssText = [
    "position:fixed",
    "right:16px",
    "top:16px",
    "z-index:10",
    "min-height:44px",
    "padding:0 18px",
    "font:500 12px/1 'IBM Plex Mono',monospace",
    "letter-spacing:0.08em",
    "text-transform:uppercase",
    "color:#f4efe6",
    "background:#17211b",
    "border:1px solid #f4efe6",
    "border-radius:2px",
    "cursor:pointer",
  ].join(";");
  button.className = "motion-toggle";
  const focusRing = document.createElement("style");
  focusRing.textContent = ".motion-toggle:focus-visible{outline:3px solid #17211b;box-shadow:0 0 0 6px #f2b84b}";
  document.head.appendChild(focusRing);
  button.addEventListener("click", onToggle);
  document.body.prepend(button);
  return {
    setVisible(shown) {
      button.style.display = shown ? "" : "none";
    },
    setPressed(on) {
      button.textContent = on ? "Pause motion" : "Play motion";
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

  let animated = !readMotionOff();
  let hovered = -1;
  const look = { x: 0, y: 0 };
  const view = { yaw: 0, pitch: 0.12, dist: 9, targetYaw: 0, targetPitch: 0.12, targetDist: 9 };
  const toggle = createMotionToggle(() => setMotion(!animated));
  const BASE_TILT = zoo.group.rotation.x;
  zoo.group.rotation.order = "YXZ";
  let baseScale = 1;
  let progress = 0;
  let frameId = 0;
  let visible = true;

  function updateToggleVisibility() {
    toggle.setVisible(hero.getBoundingClientRect().bottom > 80);
  }

  function readProgress() {
    updateToggleVisibility();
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
    baseScale = Math.min(0.9 * halfW, 0.8 * halfH) / ZOO_REACH;
    zoo.group.position.set(0, -0.2 * halfH, 0);
  }

  function placeLabel() {
    const r = hero.getBoundingClientRect();
    const inView = r.bottom > 0 && r.top < window.innerHeight;
    label.el.style.position = inView ? "fixed" : "absolute";
  }

  function draw(time) {
    placeLabel();
    const yaw = applyView();
    const front = zoo.update(progress, time, hovered, yaw, look);
    if (front !== shownFront) {
      shownFront = front;
      label.show(DEPARTMENTS[front]);
    }
    core.render();
  }

  function applyView() {
    const ease = animated ? 0.12 : 1;
    view.yaw += (view.targetYaw - view.yaw) * ease;
    view.pitch += (view.targetPitch - view.pitch) * ease;
    view.dist += (view.targetDist - view.dist) * ease;
    const yaw = view.yaw + Math.sin(progress * Math.PI) * 0.15;
    zoo.group.rotation.y = -yaw;
    zoo.group.rotation.x = BASE_TILT + (view.pitch - 0.12);
    zoo.group.scale.setScalar((baseScale * 9) / view.dist);
    return yaw;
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

  function animalAt(event) {
    if (event.target !== canvas) return -1;
    const rect = canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    if (x < 0 || y < 0 || x > rect.width || y > rect.height) return -1;
    pointer.set((x / rect.width) * 2 - 1, -(y / rect.height) * 2 + 1);
    raycaster.setFromCamera(pointer, core.camera);
    return zoo.pick(raycaster);
  }

  const reduceScroll = window.matchMedia("(prefers-reduced-motion: reduce)");
  const pointers = new Map();
  let dragMoved = 0;
  let suppressClick = false;
  let pinchSpan = 0;
  let pinchDist = 0;

  function redrawIfStill() {
    if (!animated) draw(0);
  }

  function resetPointerState() {
    pointers.clear();
    dragMoved = 0;
    suppressClick = false;
    hovered = -1;
    stage.style.cursor = "";
    redrawIfStill();
  }

  function onPointerDown(event) {
    if (event.target !== canvas || (event.pointerType === "mouse" && event.button !== 0)) return;
    suppressClick = false;
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (pointers.size === 1) dragMoved = 0;
    if (pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      pinchSpan = Math.hypot(a.x - b.x, a.y - b.y);
      pinchDist = view.targetDist;
      dragMoved = Infinity;
    }
  }

  function onPointerMove(event) {
    look.x = (event.clientX / window.innerWidth) * 2 - 1;
    look.y = 1 - (event.clientY / window.innerHeight) * 2;
    const last = pointers.get(event.pointerId);
    if (last) {
      pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
      if (pointers.size === 2) {
        const [a, b] = [...pointers.values()];
        const span = Math.hypot(a.x - b.x, a.y - b.y);
        if (pinchSpan > 0 && span > 0) view.targetDist = clamp((pinchDist * pinchSpan) / span, MIN_DIST, MAX_DIST);
      } else {
        const dx = event.clientX - last.x;
        const dy = event.clientY - last.y;
        dragMoved += Math.abs(dx) + Math.abs(dy);
        if (dragMoved > DRAG_THRESHOLD) {
          window.getSelection().removeAllRanges();
          view.targetYaw = clamp(view.targetYaw - dx * 0.006, -MAX_YAW, MAX_YAW);
          view.targetPitch = clamp(view.targetPitch + dy * 0.004, MIN_PITCH, MAX_PITCH);
        }
      }
      if (dragMoved > DRAG_THRESHOLD) {
        hovered = -1;
        stage.style.cursor = "grabbing";
        redrawIfStill();
        return;
      }
    }
    const next = animalAt(event);
    if (next !== hovered) {
      hovered = next;
      redrawIfStill();
    }
    stage.style.cursor = hovered === -1 ? "" : "pointer";
  }

  function onPointerEnd(event) {
    if (!pointers.delete(event.pointerId)) return;
    if (event.pointerType === "touch") {
      hovered = -1;
      redrawIfStill();
    }
    if (pointers.size === 0) {
      suppressClick = dragMoved > DRAG_THRESHOLD;
      if (suppressClick) window.getSelection().removeAllRanges();
      stage.style.cursor = "";
    }
  }

  function onWheel(event) {
    if (!(event.ctrlKey || event.metaKey) || event.target !== canvas) return;
    event.preventDefault();
    view.targetDist = clamp(view.targetDist * Math.exp(event.deltaY * 0.002), MIN_DIST, MAX_DIST);
    redrawIfStill();
  }

  function onClick(event) {
    if (suppressClick || window.getSelection().toString() !== "") return;
    const index = animalAt(event);
    if (index === -1) return;
    document.getElementById(`dept-${DEPARTMENTS[index].name.toLowerCase()}`)?.scrollIntoView({ behavior: reduceScroll.matches ? "auto" : "smooth" });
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
  canvas.style.touchAction = "pan-y";
  window.addEventListener("pointerdown", onPointerDown, { passive: true });
  window.addEventListener("pointermove", onPointerMove, { passive: true });
  window.addEventListener("pointerup", onPointerEnd);
  window.addEventListener("pointercancel", onPointerEnd);
  window.addEventListener("wheel", onWheel, { passive: false });
  window.addEventListener("click", onClick);
  document.addEventListener("selectstart", (event) => {
    if (pointers.size > 0) event.preventDefault();
  });
  window.addEventListener("blur", resetPointerState);
  window.addEventListener("contextmenu", resetPointerState);
  document.addEventListener("visibilitychange", resetPointerState);
  function setMotion(on) {
    animated = on;
    writeMotion(on);
    toggle.setPressed(on);
    if (on) {
      readProgress();
      observer.observe(hero);
      start();
    } else {
      stop();
      observer.unobserve(hero);
      hovered = -1;
      progress = 0;
      draw(0);
    }
  }

  toggle.setPressed(animated);
  if (animated) {
    observer.observe(hero);
    start();
  } else {
    draw(0);
  }
}

startScene();
