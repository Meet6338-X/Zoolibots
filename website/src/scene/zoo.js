const COLORS = {
  ink: 0x17211b,
  moss: 0x2f5d46,
  clay: 0xd9643a,
  sun: 0xf2b84b,
  cream: 0xf4efe6,
  grey: 0x8a8f88,
  mist: 0xdfd6c6,
  blush: 0xe58a6a,
  white: 0xffffff,
};

const RING_RADIUS = 3;
const BLINK_PERIOD = 3400;
const BLINK_LENGTH = 130;
const HEAD_SCALE = 1.3;
const HEAD_TURN_Y = 0.6;
const HEAD_TURN_Z = 0.35;
const OUTLINE_SCALE = 1.08;
const OUTLINE_MIN_SIZE = 0.12;
const NO_LOOK = { x: 0, y: 0 };

const sphere = (r, color, pos) => ({ kind: "sphere", dims: [r], color, pos, rotY: 0, rotZ: 0 });
const box = (w, h, d, color, pos) => ({ kind: "box", dims: [w, h, d], color, pos, rotY: 0, rotZ: 0 });
const cone = (r, h, color, pos, rotZ = 0) => ({ kind: "cone", dims: [r, h], color, pos, rotY: 0, rotZ });
const cylinder = (r, h, color, pos) => ({ kind: "cylinder", dims: [r, h], color, pos, rotY: 0, rotZ: 0 });
const smile = (r, tube, color, pos) => ({ kind: "arc", dims: [r, tube], color, pos, rotY: Math.PI / 2, rotZ: Math.PI });
const role = (part, name) => ({ ...part, role: name });
const legs = (color) => [
  cylinder(0.06, 0.4, color, [0.2, 0.2, 0.2]),
  cylinder(0.06, 0.4, color, [0.2, 0.2, -0.2]),
  cylinder(0.06, 0.4, color, [-0.2, 0.2, 0.2]),
  cylinder(0.06, 0.4, color, [-0.2, 0.2, -0.2]),
];

const face = (c, r, o = {}) => {
  const { eye = 0.3, spread = 0.4, nose = "ink", noseR = 0.12, mouth = true, blush = true, brows = true, mouthY = -0.3 } = o;
  const [cx, cy] = c;
  const ex = cx + r * 0.74;
  const ey = cy + r * 0.25;
  const er = r * eye;
  const parts = [];
  for (const side of [1, -1]) {
    const ez = side * r * spread;
    parts.push(role(sphere(er, "white", [ex, ey, ez]), "eye"));
    parts.push(role(sphere(er * 0.62, "ink", [ex + er * 0.45, ey, ez]), "eye"));
    parts.push(role(sphere(er * 0.24, "white", [ex + er * 0.9, ey + er * 0.3, ez - side * er * 0.12]), "hi"));
    if (brows) parts.push(box(r * 0.05, r * 0.05, er * 1.6, "ink", [ex - er * 0.1, ey + er * 1.45, ez]));
    if (blush) parts.push(sphere(r * 0.14, "blush", [cx + r * 0.62, cy - r * 0.2, side * r * 0.66]));
  }
  parts.push(sphere(r * noseR, nose, [cx + r * 0.97, cy - r * 0.05, 0]));
  if (mouth) parts.push(smile(r * 0.24, r * 0.04, "ink", [cx + r * 0.9, cy + r * mouthY, 0]));
  return parts;
};

export const DEPARTMENTS = [
  {
    name: "Marketing",
    animal: "Fox",
    line: "Get found, get attention, get chosen.",
    parts: [
      sphere(0.5, "clay", [0, 0.5, 0]),
      cone(0.14, 0.6, "clay", [-0.65, 0.45, 0], Math.PI / 2),
      sphere(0.11, "mist", [-0.95, 0.45, 0]),
      ...legs("ink"),
    ],
    head: {
      pivot: [0.3, 0.7, 0],
      parts: [
        sphere(0.3, "clay", [0.45, 0.85, 0]),
        cone(0.12, 0.3, "clay", [0.5, 1.2, 0.12]),
        cone(0.12, 0.3, "clay", [0.5, 1.2, -0.12]),
        cone(0.05, 0.18, "ink", [0.5, 1.2, 0.12]),
        cone(0.05, 0.18, "ink", [0.5, 1.2, -0.12]),
        ...face([0.45, 0.85], 0.3),
      ],
    },
  },
  {
    name: "Sales",
    animal: "Shark",
    line: "Turn attention into pipeline, proposals, and revenue.",
    parts: [
      sphere(0.5, "grey", [0, 0.6, 0]),
      cone(0.15, 0.55, "grey", [0, 1.2, 0]),
      cone(0.16, 0.55, "grey", [-0.7, 0.6, 0], Math.PI / 2),
      sphere(0.3, "mist", [0.1, 0.4, 0]),
    ],
    head: {
      pivot: [0.3, 0.6, 0],
      parts: [
        sphere(0.34, "grey", [0.45, 0.6, 0]),
        sphere(0.22, "mist", [0.55, 0.42, 0]),
        box(0.04, 0.06, 0.1, "white", [0.8, 0.4, 0.08]),
        box(0.04, 0.06, 0.1, "white", [0.8, 0.4, -0.08]),
        ...face([0.45, 0.6], 0.34, { spread: 0.5, blush: false, noseR: 0.06, mouthY: -0.28 }),
      ],
    },
  },
  {
    name: "Finance",
    animal: "Cash Cow",
    line: "Keep the money honest: invoices, costs, cash, tax, fundraising.",
    parts: [
      sphere(0.5, "cream", [0, 0.55, 0]),
      sphere(0.18, "ink", [0.05, 0.85, 0.3]),
      sphere(0.15, "ink", [-0.2, 0.55, -0.35]),
      cone(0.05, 0.4, "ink", [-0.55, 0.5, 0], Math.PI / 2),
      ...legs("cream"),
    ],
    head: {
      pivot: [0.35, 0.7, 0],
      parts: [
        sphere(0.3, "cream", [0.5, 0.8, 0]),
        sphere(0.09, "cream", [0.4, 0.98, 0.32]),
        sphere(0.09, "cream", [0.4, 0.98, -0.32]),
        cone(0.06, 0.25, "sun", [0.55, 1.12, 0.12]),
        cone(0.06, 0.25, "sun", [0.55, 1.12, -0.12]),
        ...face([0.5, 0.8], 0.3, { nose: "blush", noseR: 0.16 }),
      ],
    },
  },
  {
    name: "Operations",
    animal: "Bee",
    line: "Make the machine run: people, supply, legal, security, SOPs.",
    parts: [
      sphere(0.4, "sun", [0, 0.5, 0]),
      box(0.1, 0.78, 0.78, "ink", [-0.15, 0.5, 0]),
      box(0.1, 0.78, 0.78, "ink", [0.15, 0.5, 0]),
      sphere(0.22, "cream", [-0.05, 1.0, 0.25]),
      sphere(0.22, "cream", [-0.05, 1.0, -0.25]),
      cone(0.06, 0.2, "ink", [-0.42, 0.5, 0], Math.PI / 2),
    ],
    head: {
      pivot: [0.3, 0.55, 0],
      parts: [
        sphere(0.26, "sun", [0.45, 0.58, 0]),
        cylinder(0.02, 0.3, "ink", [0.5, 0.9, 0.1]),
        cylinder(0.02, 0.3, "ink", [0.5, 0.9, -0.1]),
        sphere(0.05, "ink", [0.5, 1.06, 0.1]),
        sphere(0.05, "ink", [0.5, 1.06, -0.1]),
        ...face([0.45, 0.58], 0.26, { eye: 0.32, nose: "ink", noseR: 0.08 }),
      ],
    },
  },
  {
    name: "Strategy",
    animal: "Owl",
    line: "Choose the battlefield: plans, positioning, OKRs, tenders.",
    parts: [
      sphere(0.5, "clay", [0, 0.5, 0]),
      sphere(0.28, "mist", [0.28, 0.45, 0]),
      box(0.5, 0.1, 0.3, "ink", [-0.5, 0.25, 0]),
      ...legs("ink"),
    ],
    head: {
      pivot: [0.2, 0.75, 0],
      parts: [
        sphere(0.34, "cream", [0.25, 0.95, 0]),
        cone(0.1, 0.3, "ink", [0.25, 1.3, 0.18]),
        cone(0.1, 0.3, "ink", [0.25, 1.3, -0.18]),
        sphere(0.17, "sun", [0.5, 0.98, 0.15]),
        sphere(0.17, "sun", [0.5, 0.98, -0.15]),
        ...face([0.25, 0.95], 0.34, { eye: 0.34, spread: 0.42, blush: false, nose: "sun", noseR: 0.1, mouthY: -0.34 }),
      ],
    },
  },
  {
    name: "Startups",
    animal: "Unicorn",
    line: "Think at venture scale.",
    parts: [
      sphere(0.45, "cream", [0, 0.5, 0]),
      cone(0.1, 0.45, "clay", [-0.55, 0.45, 0], Math.PI / 2),
      ...legs("cream"),
    ],
    head: {
      pivot: [0.3, 0.75, 0],
      parts: [
        sphere(0.3, "cream", [0.4, 0.9, 0]),
        cone(0.07, 0.5, "sun", [0.45, 1.35, 0]),
        sphere(0.2, "clay", [0.2, 0.95, 0]),
        cone(0.07, 0.2, "cream", [0.3, 1.2, 0.15]),
        cone(0.07, 0.2, "cream", [0.3, 1.2, -0.15]),
        ...face([0.4, 0.9], 0.3, { nose: "blush", noseR: 0.1 }),
      ],
    },
  },
  {
    name: "Leadership",
    animal: "Elephant",
    line: "Communicate with clarity and build culture.",
    parts: [
      sphere(0.5, "grey", [0, 0.5, 0]),
      cylinder(0.04, 0.3, "grey", [-0.5, 0.45, 0]),
      ...legs("grey"),
    ],
    head: {
      pivot: [0.3, 0.7, 0],
      parts: [
        sphere(0.32, "grey", [0.45, 0.8, 0]),
        sphere(0.22, "mist", [0.4, 0.85, 0.34]),
        sphere(0.22, "mist", [0.4, 0.85, -0.34]),
        cylinder(0.08, 0.6, "grey", [0.72, 0.5, 0]),
        cone(0.04, 0.2, "cream", [0.62, 0.62, 0.15], -Math.PI / 3),
        cone(0.04, 0.2, "cream", [0.62, 0.62, -0.15], -Math.PI / 3),
        ...face([0.45, 0.8], 0.32, { eye: 0.24, spread: 0.42, nose: "grey", noseR: 0.001, mouth: false }),
      ],
    },
  },
  {
    name: "Consulting",
    animal: "Chameleon",
    line: "Adapt to the client in front of you.",
    parts: [
      box(0.9, 0.3, 0.4, "moss", [0, 0.4, 0]),
      cone(0.1, 0.6, "moss", [-0.8, 0.4, 0], Math.PI / 2),
      sphere(0.12, "sun", [-0.2, 0.6, 0]),
      sphere(0.12, "clay", [0.15, 0.6, 0]),
      ...legs("moss"),
    ],
    head: {
      pivot: [0.4, 0.5, 0],
      parts: [
        sphere(0.3, "moss", [0.55, 0.6, 0]),
        sphere(0.12, "moss", [0.5, 0.88, 0]),
        ...face([0.55, 0.6], 0.3, { eye: 0.34, spread: 0.48, nose: "moss", noseR: 0.001, blush: false, mouthY: -0.3 }),
      ],
    },
  },
  {
    name: "Risk",
    animal: "Black Swan",
    line: "See the black swan before it lands.",
    parts: [
      sphere(0.42, "ink", [0, 0.45, 0]),
      box(0.3, 0.12, 0.3, "ink", [-0.5, 0.55, 0]),
      cylinder(0.09, 0.7, "ink", [0.3, 0.95, 0]),
      cylinder(0.04, 0.2, "clay", [0.05, 0.1, 0.1]),
      cylinder(0.04, 0.2, "clay", [0.05, 0.1, -0.1]),
    ],
    head: {
      pivot: [0.3, 1.2, 0],
      parts: [
        sphere(0.19, "ink", [0.3, 1.38, 0]),
        cone(0.08, 0.32, "clay", [0.55, 1.34, 0], -Math.PI / 2),
        ...face([0.3, 1.38], 0.19, { eye: 0.34, spread: 0.5, blush: false, mouth: false, nose: "clay", noseR: 0.001, brows: false }),
      ],
    },
  },
  {
    name: "Engineering",
    animal: "Beaver",
    line: "Run projects and technical work without chaos.",
    parts: [
      sphere(0.45, "moss", [0, 0.45, 0]),
      sphere(0.28, "mist", [0.12, 0.38, 0]),
      box(0.5, 0.1, 0.3, "ink", [-0.5, 0.1, 0]),
      ...legs("ink"),
    ],
    head: {
      pivot: [0.3, 0.65, 0],
      parts: [
        sphere(0.3, "moss", [0.4, 0.8, 0]),
        sphere(0.09, "moss", [0.32, 1.05, 0.2]),
        sphere(0.09, "moss", [0.32, 1.05, -0.2]),
        box(0.05, 0.1, 0.08, "white", [0.7, 0.58, 0.035]),
        box(0.05, 0.1, 0.08, "white", [0.7, 0.58, -0.035]),
        ...face([0.4, 0.8], 0.3, { nose: "ink", noseR: 0.11, mouthY: -0.22 }),
      ],
    },
  },
];

function geometryFor(part, THREE) {
  const [a, b] = part.dims;
  switch (part.kind) {
    case "sphere":
      return new THREE.SphereGeometry(a, 16, 12);
    case "box":
      return new THREE.BoxGeometry(part.dims[0], part.dims[1], part.dims[2]);
    case "cone":
      return new THREE.ConeGeometry(a, b, 12);
    case "cylinder":
      return new THREE.CylinderGeometry(a, a, b, 10);
    case "arc":
      return new THREE.TorusGeometry(a, b, 6, 16, Math.PI);
    default:
      throw new Error(`unknown part kind: ${part.kind}`);
  }
}

export function createZoo(THREE) {
  const materials = {};
  for (const [key, color] of Object.entries(COLORS)) {
    materials[key] = new THREE.MeshStandardMaterial({ color, roughness: 0.5, metalness: 0.05 });
  }
  const outlineMaterial = new THREE.MeshBasicMaterial({ color: COLORS.ink, side: THREE.BackSide });

  const geometries = [];
  const ring = new THREE.Group();
  ring.rotation.x = -0.3;

  function addPart(parent, part, origin) {
    const geometry = geometryFor(part, THREE);
    geometries.push(geometry);
    const mesh = new THREE.Mesh(geometry, materials[part.color]);
    mesh.position.set(part.pos[0] - origin[0], part.pos[1] - origin[1], part.pos[2] - origin[2]);
    mesh.rotation.set(0, part.rotY, part.rotZ);
    if (part.color !== "ink" && !part.role && part.kind !== "arc" && part.dims[0] >= OUTLINE_MIN_SIZE) {
      const outline = new THREE.Mesh(geometry, outlineMaterial);
      outline.scale.setScalar(OUTLINE_SCALE);
      mesh.add(outline);
    }
    parent.add(mesh);
    return mesh;
  }

  const bodyOrigin = [0, 0, 0];
  const rigs = DEPARTMENTS.map((dept, index) => {
    const group = new THREE.Group();
    for (const part of dept.parts) addPart(group, part, bodyOrigin);

    const head = new THREE.Group();
    head.position.set(...dept.head.pivot);
    head.scale.setScalar(HEAD_SCALE);
    const eyes = [];
    const highlights = [];
    for (const part of dept.head.parts) {
      const mesh = addPart(head, part, dept.head.pivot);
      if (part.role === "eye") eyes.push(mesh);
      if (part.role === "hi") highlights.push(mesh);
    }
    group.add(head);

    group.rotation.y = -Math.PI / 2;
    group.userData.index = index;
    ring.add(group);
    return { group, head, eyes, highlights, turnY: 0, turnZ: 0 };
  });

  const step = (Math.PI * 2) / DEPARTMENTS.length;
  const startTurn = Math.PI / 2 - Math.floor(Math.random() * DEPARTMENTS.length) * step;

  function update(progress, time, hovered = -1, yaw = 0, look = NO_LOOK) {
    const turn = startTurn + progress * Math.PI * 2 + time * 0.0001;
    let front = 0;
    let frontDepth = -Infinity;
    const targetY = Math.max(-1, Math.min(1, look.x)) * HEAD_TURN_Y;
    const targetZ = Math.max(-1, Math.min(1, look.y)) * HEAD_TURN_Z;
    for (let i = 0; i < rigs.length; i++) {
      const rig = rigs[i];
      const a = i * step + turn;
      const depth = Math.sin(a + yaw);
      if (depth > frontDepth) {
        frontDepth = depth;
        front = i;
      }
      rig.group.position.set(Math.cos(a) * RING_RADIUS, Math.sin(time * 0.002 + i * 1.3) * 0.06 + (i === hovered ? 0.18 : 0), Math.sin(a) * RING_RADIUS);
      rig.group.rotation.y = -Math.PI / 2 + yaw;
      rig.turnY += (targetY - rig.turnY) * 0.12;
      rig.turnZ += (targetZ - rig.turnZ) * 0.12;
      rig.head.rotation.set(0, rig.turnY, rig.turnZ);
      const closed = (time + i * 730) % BLINK_PERIOD < BLINK_LENGTH;
      for (const eye of rig.eyes) eye.scale.y = closed ? 0.1 : 1;
      for (const highlight of rig.highlights) highlight.visible = !closed;
    }
    for (let i = 0; i < rigs.length; i++) {
      rigs[i].group.scale.setScalar((i === front ? 1.25 : 0.8) * (i === hovered ? 1.12 : 1));
    }
    return front;
  }

  function pick(raycaster) {
    const hit = raycaster.intersectObjects(ring.children, true)[0];
    if (!hit) return -1;
    let node = hit.object;
    while (node.parent !== ring) node = node.parent;
    return node.userData.index;
  }

  function dispose() {
    for (const geometry of geometries) geometry.dispose();
    for (const material of Object.values(materials)) material.dispose();
    outlineMaterial.dispose();
  }

  return { group: ring, update, pick, dispose };
}
