const COLORS = {
  ink: 0x17211b,
  moss: 0x2f5d46,
  clay: 0xd9643a,
  sun: 0xf2b84b,
  cream: 0xf4efe6,
  grey: 0x8a8f88,
};

const RING_RADIUS = 3;

const sphere = (r, color, pos) => ({ kind: "sphere", dims: [r], color, pos, rotZ: 0 });
const box = (w, h, d, color, pos) => ({ kind: "box", dims: [w, h, d], color, pos, rotZ: 0 });
const cone = (r, h, color, pos, rotZ = 0) => ({ kind: "cone", dims: [r, h], color, pos, rotZ });
const cylinder = (r, h, color, pos) => ({ kind: "cylinder", dims: [r, h], color, pos, rotZ: 0 });
const legs = (color) => [
  cylinder(0.06, 0.4, color, [0.2, 0.2, 0.2]),
  cylinder(0.06, 0.4, color, [0.2, 0.2, -0.2]),
  cylinder(0.06, 0.4, color, [-0.2, 0.2, 0.2]),
  cylinder(0.06, 0.4, color, [-0.2, 0.2, -0.2]),
];

export const DEPARTMENTS = [
  {
    name: "Marketing",
    animal: "Fox",
    line: "Get found, get attention, get chosen.",
    parts: [
      sphere(0.5, "clay", [0, 0.5, 0]),
      sphere(0.3, "clay", [0.45, 0.85, 0]),
      cone(0.12, 0.3, "clay", [0.5, 1.2, 0.12]),
      cone(0.12, 0.3, "clay", [0.5, 1.2, -0.12]),
      cone(0.14, 0.6, "clay", [-0.65, 0.45, 0], Math.PI / 2),
      sphere(0.07, "ink", [0.66, 0.9, 0.1]),
      sphere(0.07, "ink", [0.66, 0.9, -0.1]),
      ...legs("ink"),
    ],
  },
  {
    name: "Sales",
    animal: "Shark",
    line: "Turn attention into pipeline, proposals, and revenue.",
    parts: [
      sphere(0.5, "grey", [0, 0.6, 0]),
      sphere(0.32, "grey", [0.45, 0.6, 0]),
      cone(0.15, 0.55, "grey", [0, 1.2, 0]),
      cone(0.16, 0.55, "grey", [-0.7, 0.6, 0], Math.PI / 2),
      sphere(0.3, "cream", [0.2, 0.4, 0]),
      sphere(0.06, "ink", [0.62, 0.72, 0.15]),
      sphere(0.06, "ink", [0.62, 0.72, -0.15]),
    ],
  },
  {
    name: "Finance",
    animal: "Cash Cow",
    line: "Keep the money honest: invoices, costs, cash, tax, fundraising.",
    parts: [
      sphere(0.5, "cream", [0, 0.55, 0]),
      sphere(0.3, "cream", [0.5, 0.8, 0]),
      sphere(0.18, "ink", [0.05, 0.85, 0.3]),
      sphere(0.15, "ink", [-0.2, 0.55, -0.35]),
      box(0.15, 0.15, 0.3, "clay", [0.78, 0.72, 0]),
      cone(0.06, 0.25, "sun", [0.5, 1.12, 0.15]),
      cone(0.06, 0.25, "sun", [0.5, 1.12, -0.15]),
      ...legs("cream"),
    ],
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
      sphere(0.2, "ink", [0.42, 0.55, 0]),
    ],
  },
  {
    name: "Strategy",
    animal: "Owl",
    line: "Choose the battlefield: plans, positioning, OKRs, tenders.",
    parts: [
      sphere(0.5, "clay", [0, 0.5, 0]),
      sphere(0.32, "cream", [0.25, 0.9, 0]),
      cone(0.1, 0.3, "ink", [0.25, 1.25, 0.15]),
      cone(0.1, 0.3, "ink", [0.25, 1.25, -0.15]),
      sphere(0.07, "ink", [0.42, 0.92, 0.12]),
      sphere(0.07, "ink", [0.42, 0.92, -0.12]),
      ...legs("ink"),
    ],
  },
  {
    name: "Startups",
    animal: "Unicorn",
    line: "Think at venture scale.",
    parts: [
      sphere(0.45, "cream", [0, 0.5, 0]),
      sphere(0.28, "cream", [0.4, 0.9, 0]),
      cone(0.07, 0.5, "sun", [0.5, 1.35, 0]),
      sphere(0.2, "clay", [0.2, 0.95, 0]),
      ...legs("cream"),
    ],
  },
  {
    name: "Leadership",
    animal: "Elephant",
    line: "Communicate with clarity and build culture.",
    parts: [
      sphere(0.5, "grey", [0, 0.5, 0]),
      sphere(0.3, "grey", [0.45, 0.8, 0]),
      cylinder(0.08, 0.6, "grey", [0.7, 0.45, 0]),
      ...legs("grey"),
    ],
  },
  {
    name: "Consulting",
    animal: "Chameleon",
    line: "Adapt to the client in front of you.",
    parts: [
      box(0.9, 0.3, 0.4, "moss", [0, 0.4, 0]),
      sphere(0.3, "moss", [0.55, 0.6, 0]),
      cone(0.1, 0.6, "moss", [-0.8, 0.4, 0], Math.PI / 2),
      sphere(0.08, "sun", [0.7, 0.7, 0.12]),
      sphere(0.08, "sun", [0.7, 0.7, -0.12]),
      ...legs("moss"),
    ],
  },
  {
    name: "Risk",
    animal: "Black Swan",
    line: "See the black swan before it lands.",
    parts: [
      sphere(0.42, "ink", [0, 0.45, 0]),
      cylinder(0.09, 0.7, "ink", [0.3, 0.95, 0]),
      sphere(0.15, "ink", [0.3, 1.35, 0]),
      cone(0.06, 0.25, "clay", [0.5, 1.35, 0], -Math.PI / 2),
      box(0.3, 0.12, 0.3, "ink", [-0.5, 0.55, 0]),
      cylinder(0.04, 0.2, "clay", [0.05, 0.1, 0.1]),
      cylinder(0.04, 0.2, "clay", [0.05, 0.1, -0.1]),
    ],
  },
  {
    name: "Engineering",
    animal: "Beaver",
    line: "Run projects and technical work without chaos.",
    parts: [
      sphere(0.45, "moss", [0, 0.45, 0]),
      sphere(0.3, "moss", [0.4, 0.8, 0]),
      box(0.08, 0.1, 0.1, "cream", [0.62, 0.7, 0]),
      box(0.5, 0.1, 0.3, "ink", [-0.5, 0.1, 0]),
      ...legs("ink"),
    ],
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
    default:
      throw new Error(`unknown part kind: ${part.kind}`);
  }
}

export function createZoo(THREE) {
  const materials = {};
  for (const [key, color] of Object.entries(COLORS)) {
    materials[key] = new THREE.MeshStandardMaterial({ color, roughness: 0.5, metalness: 0.05 });
  }

  const geometries = [];
  const ring = new THREE.Group();
  ring.rotation.x = -0.3;

  const animals = DEPARTMENTS.map((dept, index) => {
    const group = new THREE.Group();
    for (const part of dept.parts) {
      const geometry = geometryFor(part, THREE);
      geometries.push(geometry);
      const mesh = new THREE.Mesh(geometry, materials[part.color]);
      mesh.position.set(part.pos[0], part.pos[1], part.pos[2]);
      mesh.rotation.z = part.rotZ;
      group.add(mesh);
    }
    group.userData.index = index;
    ring.add(group);
    return group;
  });

  const step = (Math.PI * 2) / DEPARTMENTS.length;

  function update(progress, time) {
    const turn = progress * Math.PI * 2 + time * 0.00005;
    let front = 0;
    let frontDepth = -Infinity;
    for (let i = 0; i < animals.length; i++) {
      const a = i * step + turn;
      const depth = Math.sin(a);
      if (depth > frontDepth) {
        frontDepth = depth;
        front = i;
      }
      animals[i].position.set(Math.cos(a) * RING_RADIUS, 0, Math.sin(a) * RING_RADIUS);
    }
    for (let i = 0; i < animals.length; i++) {
      animals[i].scale.setScalar(i === front ? 1.25 : 0.8);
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
  }

  return { group: ring, update, pick, dispose };
}
