// Refinería de datos: escena 3D isométrica.
// Cajas ámbar de tamaños y giros desordenados (datos crudos) salen de las fuentes,
// la máquina de transformación las normaliza en bloques blancos iguales, la compuerta
// láser las valida, el almacén las carga (y crecen las torres) y la sala de control
// las sirve en una pantalla. Todo se dibuja con primitivas: no hay modelos externos.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

export type StationId = "extract" | "transform" | "validate" | "load" | "serve";
export type ViewId = "overview" | StationId;

const PAL = {
  bg: 0x0d1317,
  slab: 0x1b2731,
  body: 0x354a5a,
  body2: 0x42596b,
  trim: 0x627a8c,
  dark: 0x0b1014,
  amber: 0xf3a640,
  amberDeep: 0xb8681f,
  cream: 0xeef1e8,
  skin: 0xd9a786,
  ink: 0x15181b,
};

// Vistas de cámara: objetivo (x, z), zoom y desplazamiento horizontal del sujeto en pantalla.
// `y`: altura del objetivo (más alto = la escena baja en pantalla).
const VIEWS: Record<ViewId, { x: number; y: number; z: number; zoom: number; shift: number }> = {
  overview: { x: -1.5, y: 3.6, z: -2.5, zoom: 0.78, shift: 0.2 },
  extract: { x: -23, y: 1.8, z: -4.5, zoom: 1.75, shift: 0.32 },
  transform: { x: -10, y: 1.6, z: 0, zoom: 2, shift: 0.32 },
  validate: { x: 2, y: 1.4, z: 0, zoom: 2.4, shift: 0.32 },
  load: { x: 16.5, y: 1.8, z: -2.5, zoom: 1.9, shift: 0.32 },
  serve: { x: 22.5, y: 1.4, z: 1.2, zoom: 2.3, shift: 0.32 },
};

const DIR = new THREE.Vector3(1, 0.86, 1).normalize(); // dirección isométrica de la cámara
const RIGHT = new THREE.Vector3(1, 0, -1).normalize(); // "derecha" de la pantalla en el suelo

// Recorrido de la cinta (eje X).
const BELT_START = -19.2;
const BELT_END = 12.6;
const MACHINE_IN = -12.4;
const MACHINE_OUT = -7.6;
const GATE_X = 2;
const BELT_TOP = 0.78;

const mat = (color: number, extra: THREE.MeshStandardMaterialParameters = {}) =>
  new THREE.MeshStandardMaterial({ color, roughness: 0.78, metalness: 0.06, ...extra });

const glowMat = (color: number, intensity = 1.4) =>
  new THREE.MeshStandardMaterial({ color: 0x000000, emissive: color, emissiveIntensity: intensity, roughness: 1 });

function rbox(w: number, h: number, d: number, m: THREE.Material, r = 0.14) {
  const mesh = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2.2, h / 2.2, d / 2.2)), m);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

function place<T extends THREE.Object3D>(o: T, x: number, y: number, z: number): T {
  o.position.set(x, y, z);
  return o;
}

function gearGeometry(r: number, teeth: number, depth: number) {
  const shape = new THREE.Shape();
  const inner = r * 0.8;
  const step = (Math.PI * 2) / teeth;
  for (let i = 0; i < teeth; i++) {
    const a = i * step;
    const pts: [number, number][] = [
      [inner, a],
      [r, a + step * 0.12],
      [r, a + step * 0.42],
      [inner, a + step * 0.56],
    ];
    pts.forEach(([rad, ang], j) => {
      const x = Math.cos(ang) * rad;
      const y = Math.sin(ang) * rad;
      if (i === 0 && j === 0) shape.moveTo(x, y);
      else shape.lineTo(x, y);
    });
  }
  shape.closePath();
  const hole = new THREE.Path();
  hole.absarc(0, 0, r * 0.3, 0, Math.PI * 2, true);
  shape.holes.push(hole);
  return new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelSize: 0.03,
    bevelThickness: 0.03,
    bevelSegments: 1,
    curveSegments: 6,
  });
}

/** Pantalla de la sala de control: un tablero dibujado en canvas (barras + línea). */
function dashboardTexture() {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 320;
  const g = c.getContext("2d")!;
  g.fillStyle = "#0b1115";
  g.fillRect(0, 0, c.width, c.height);
  g.strokeStyle = "rgba(243,166,64,0.18)";
  g.lineWidth = 1;
  for (let y = 40; y < c.height; y += 40) {
    g.beginPath();
    g.moveTo(24, y);
    g.lineTo(c.width - 24, y);
    g.stroke();
  }
  const bars = [0.35, 0.52, 0.44, 0.68, 0.61, 0.82, 0.74, 0.93];
  bars.forEach((v, i) => {
    const x = 40 + i * 56;
    const h = v * 200;
    g.fillStyle = i === bars.length - 1 ? "#f3a640" : "rgba(238,241,232,0.78)";
    g.fillRect(x, 280 - h, 34, h);
  });
  g.strokeStyle = "#f3a640";
  g.lineWidth = 5;
  g.beginPath();
  bars.forEach((v, i) => {
    const x = 57 + i * 56;
    const y = 250 - v * 190;
    if (i === 0) g.moveTo(x, y);
    else g.lineTo(x, y);
  });
  g.stroke();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Textura de la banda de la cinta: franjas que se desplazan. */
function beltTexture() {
  const c = document.createElement("canvas");
  c.width = 64;
  c.height = 16;
  const g = c.getContext("2d")!;
  g.fillStyle = "#11181d";
  g.fillRect(0, 0, 64, 16);
  g.fillStyle = "#1f2a32";
  g.fillRect(0, 0, 10, 16);
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.repeat.set((BELT_END - BELT_START) / 1.1, 1);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export interface Label {
  text: string;
  anchor: THREE.Vector3;
  station?: StationId;
}

export interface Refinery {
  labels: Label[];
  /** Mueve la cámara a una vista; duración 0 = salto (movimiento reducido). */
  goTo(view: ViewId, duration: number): void;
  /** Avanza la simulación `dt` segundos y dibuja. */
  frame(dt: number): void;
  resize(w: number, h: number): void;
  setPointer(nx: number, ny: number): void;
  /** Estación bajo el puntero (coordenadas normalizadas -1..1), o null. */
  pick(nx: number, ny: number): StationId | null;
  setHover(id: StationId | null): void;
  /** Encendido de la planta, 0 → 1. */
  setPower(v: number): void;
  project(v: THREE.Vector3, out: { x: number; y: number; visible: boolean }): void;
  dispose(): void;
}

export function createRefinery(canvas: HTMLCanvasElement, opts: { animate: boolean; lowPower: boolean }): Refinery {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, opts.lowPower ? 1.5 : 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.3;
  renderer.shadowMap.enabled = !opts.lowPower;
  renderer.shadowMap.type = THREE.PCFShadowMap;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(PAL.bg);

  // ---- Cámara ortográfica isométrica ----
  const HALF_H = 15;
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 400);
  const rig = { ...VIEWS.overview };
  const pointer = { x: 0, y: 0, sx: 0, sy: 0 };
  let aspect = 1;

  const placeCamera = () => {
    // En vertical (móvil) el encuadre se abre y el sujeto se centra arriba: el texto va abajo.
    const portrait = aspect < 1;
    const fit = portrait ? Math.max(0.38, aspect * 0.86) : 1;
    const zoom = rig.zoom * fit;
    const target = new THREE.Vector3(rig.x, rig.y - (portrait ? 5 / zoom : 0), rig.z);
    const halfW = HALF_H * aspect;
    // En vertical, la planta se corre un poco a la derecha: las fuentes de la izquierda no se cortan.
    target.addScaledVector(RIGHT, ((portrait ? -0.1 : -rig.shift) * halfW) / zoom);
    // Paralaje del puntero: la planta se inclina levemente hacia el cursor.
    target.addScaledVector(RIGHT, pointer.sx * 0.9);
    target.y += pointer.sy * 0.5;
    camera.position.copy(target).addScaledVector(DIR, 90);
    camera.lookAt(target);
    camera.zoom = zoom;
    camera.updateProjectionMatrix();
  };

  // ---- Luz ----
  scene.add(new THREE.HemisphereLight(0xcfdde8, 0x1a242c, 1.5));
  const sun = new THREE.DirectionalLight(0xffdcae, 2.6);
  sun.position.set(18, 30, 14);
  sun.castShadow = !opts.lowPower;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.left = -40;
  sun.shadow.camera.right = 40;
  sun.shadow.camera.top = 26;
  sun.shadow.camera.bottom = -26;
  sun.shadow.camera.far = 90;
  sun.shadow.bias = -0.0006;
  scene.add(sun);
  scene.add(sun.target);
  const rim = new THREE.DirectionalLight(0x6f8fb0, 0.55);
  rim.position.set(-20, 12, -18);
  scene.add(rim);

  // ---- Materiales compartidos ----
  const M = {
    slab: mat(PAL.slab, { roughness: 0.95 }),
    body: mat(PAL.body),
    body2: mat(PAL.body2),
    trim: mat(PAL.trim, { metalness: 0.3, roughness: 0.5 }),
    dark: mat(PAL.dark),
    pipe: mat(0x3a4d5a, { metalness: 0.45, roughness: 0.4 }),
    ink: mat(PAL.ink, { roughness: 0.9 }),
    skin: mat(PAL.skin, { roughness: 0.85 }),
    cream: mat(PAL.cream, { roughness: 0.6 }),
  };
  // Luces de cada estación: se encienden en el arranque y brillan al pasar el cursor.
  const stationGlows: Record<StationId, THREE.MeshStandardMaterial> = {
    extract: glowMat(PAL.amber),
    transform: glowMat(PAL.amber),
    validate: glowMat(PAL.amber),
    load: glowMat(PAL.amber),
    serve: glowMat(PAL.amber),
  };
  const STATIONS = Object.keys(stationGlows) as StationId[];

  // ---- Suelo ----
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), mat(PAL.bg, { roughness: 1 }));
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.31;
  ground.receiveShadow = true;
  scene.add(ground);
  scene.add(place(rbox(66, 0.6, 22, M.slab, 0.3), 2, 0, -1.5));
  const grid = new THREE.GridHelper(64, 32, 0x24323d, 0x1c2731);
  grid.position.set(2, 0.31, -1.5);
  (grid.material as THREE.Material).transparent = true;
  (grid.material as THREE.Material).opacity = 0.55;
  scene.add(grid);

  const labels: Label[] = [];
  const hit: { mesh: THREE.Mesh; id: StationId }[] = [];
  const hitMat = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false });
  const addHit = (id: StationId, w: number, h: number, d: number, x: number, y: number, z: number) => {
    const m = place(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), hitMat), x, y, z);
    scene.add(m);
    hit.push({ mesh: m, id });
  };

  // ---- 1 · Extract: fuentes de todo tipo, cada una con su forma ----
  // Genéricas a propósito: el mensaje es "cualquier fuente", no una tecnología concreta.
  const pipeCurves: THREE.CatmullRomCurve3[] = [];
  const addPipe = (points: THREE.Vector3[]) => {
    const curve = new THREE.CatmullRomCurve3([
      ...points,
      new THREE.Vector3(-20.6, 1.1, -1.6),
      new THREE.Vector3(BELT_START - 0.4, 1.0, 0),
    ]);
    pipeCurves.push(curve);
    const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 56, 0.18, 10), M.pipe);
    tube.castShadow = true;
    scene.add(tube);
  };
  const shadowed = (group: THREE.Group) =>
    group.traverse((o) => {
      o.castShadow = true;
      o.receiveShadow = true;
    });

  // Bases de datos: el clásico cilindro apilado.
  const db = new THREE.Group();
  for (let k = 0; k < 3; k++) {
    db.add(place(new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.5, 1.25, 28), M.body2), 0, 0.95 + k * 1.45, 0));
    const ring = place(new THREE.Mesh(new THREE.TorusGeometry(1.5, 0.06, 8, 32), stationGlows.extract), 0, 1.65 + k * 1.45, 0);
    ring.rotation.x = Math.PI / 2;
    db.add(ring);
  }
  shadowed(db);
  scene.add(place(db, -25, 0, -8));
  labels.push({ text: "Bases de datos", anchor: new THREE.Vector3(-25, 6, -8), station: "extract" });
  addPipe([new THREE.Vector3(-24.4, 0.9, -6.6), new THREE.Vector3(-23.6, 0.9, -3.8)]);

  // APIs: rack de servidores con luces.
  const rack = new THREE.Group();
  rack.add(place(rbox(2.2, 4, 1.7, M.body, 0.12), 0, 2.3, 0));
  for (let k = 0; k < 5; k++) {
    rack.add(place(new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.1, 0.05), stationGlows.extract), 0, 0.9 + k * 0.7, 0.87));
  }
  shadowed(rack);
  scene.add(place(rack, -20.6, 0, -9));
  labels.push({ text: "APIs", anchor: new THREE.Vector3(-20.6, 5.4, -9), station: "extract" });
  addPipe([new THREE.Vector3(-20.2, 0.9, -7.9), new THREE.Vector3(-20.6, 0.9, -4.2)]);

  // Archivos: pila de hojas desordenada.
  const files = new THREE.Group();
  for (let k = 0; k < 7; k++) {
    const sheet = place(rbox(2.2, 0.18, 1.6, k % 2 ? M.cream : M.trim, 0.04), 0, 0.42 + k * 0.2, 0);
    sheet.rotation.y = (k % 3) * 0.12 - 0.12;
    files.add(sheet);
  }
  shadowed(files);
  scene.add(place(files, -17.2, 0, -11.2));
  labels.push({ text: "Archivos", anchor: new THREE.Vector3(-17.2, 3, -11.2), station: "extract" });
  addPipe([new THREE.Vector3(-17.4, 0.9, -10), new THREE.Vector3(-18.6, 0.9, -4.2)]);

  // Nube: flota y deja caer datos por su tubería.
  const cloud = new THREE.Group();
  [
    [0, 0, 0, 1.1],
    [1.1, -0.15, 0.1, 0.85],
    [-1.05, -0.2, 0, 0.8],
    [0.4, 0.55, -0.1, 0.75],
  ].forEach(([x, y, z, r]) => cloud.add(place(new THREE.Mesh(new THREE.SphereGeometry(r, 20, 14), M.cream), x, y, z)));
  shadowed(cloud);
  scene.add(place(cloud, -29.6, 6.2, -6.5));
  labels.push({ text: "Nube", anchor: new THREE.Vector3(-29.6, 8, -6.5), station: "extract" });
  addPipe([new THREE.Vector3(-29.6, 5.4, -6.5), new THREE.Vector3(-29.2, 1, -5.2), new THREE.Vector3(-25.5, 0.9, -3.4)]);

  // Web: antena con baliza.
  const mast = new THREE.Group();
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.2, 7, 8), M.trim);
  pole.position.y = 3.8;
  const dish = new THREE.Mesh(new THREE.SphereGeometry(0.9, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2.4), M.cream);
  dish.rotation.x = Math.PI * 0.62;
  dish.position.set(0.3, 5.6, 0.3);
  const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.2, 12, 8), stationGlows.extract);
  beacon.position.y = 7.4;
  [pole, dish, beacon].forEach((m) => {
    m.castShadow = true;
    mast.add(m);
  });
  scene.add(place(mast, -29.5, 0.3, -1.2));
  labels.push({ text: "Web", anchor: new THREE.Vector3(-29.5, 8.4, -1.2), station: "extract" });
  addPipe([new THREE.Vector3(-28.8, 0.9, -1.1), new THREE.Vector3(-24.5, 0.9, -1.4)]);
  addHit("extract", 17, 9, 11, -23.5, 3.5, -5.5);

  // Pulsos de datos viajando por las tuberías.
  const pulseGeo = new THREE.SphereGeometry(0.17, 10, 8);
  const pulses = pipeCurves.flatMap((curve, i) =>
    [0, 0.33, 0.66].map((o) => {
      const m = new THREE.Mesh(pulseGeo, stationGlows.extract);
      scene.add(m);
      return { m, curve, o: o + i * 0.11 };
    }),
  );

  // ---- Cinta transportadora ----
  const beltLen = BELT_END - BELT_START + 1.2;
  const beltMid = (BELT_START + BELT_END) / 2;
  scene.add(place(rbox(beltLen, 0.42, 2.6, M.body, 0.1), beltMid, 0.55, 0));
  const beltTex = beltTexture();
  const beltTop = new THREE.Mesh(
    new THREE.PlaneGeometry(beltLen - 0.2, 2.2),
    new THREE.MeshStandardMaterial({ map: beltTex, roughness: 0.9 }),
  );
  beltTop.rotation.x = -Math.PI / 2;
  beltTop.position.set(beltMid, 0.77, 0);
  beltTop.receiveShadow = true;
  scene.add(beltTop);
  for (let x = BELT_START; x <= BELT_END; x += 4) {
    scene.add(place(rbox(0.3, 0.5, 2.4, M.dark, 0.05), x, 0.3, 0));
  }

  // ---- 2 · Transform: máquina con tolva, engranajes y rejilla iluminada ----
  const machine = new THREE.Group();
  machine.add(place(rbox(5.2, 3.6, 4.6, M.body2, 0.25), 0, 2.3, 0));
  machine.add(place(rbox(5.6, 0.35, 5, M.trim, 0.1), 0, 4.2, 0));
  machine.add(place(rbox(2.2, 1.6, 2.2, M.body, 0.15), -0.9, 5.15, -0.6));
  const slit = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.16, 0.05), stationGlows.transform);
  for (let i = 0; i < 4; i++) machine.add(place(slit.clone(), 0, 1.3 + i * 0.42, 2.32));
  const gearA = place(new THREE.Mesh(gearGeometry(1.25, 14, 0.38), M.cream), 1.1, 5.6, 0.6);
  const gearB = place(new THREE.Mesh(gearGeometry(0.8, 10, 0.38), M.trim), 2.55, 5.05, 0.6);
  [gearA, gearB].forEach((g) => {
    g.castShadow = true;
    machine.add(g);
  });
  scene.add(place(machine, -10, 0, 0));
  labels.push({ text: "Transformación", anchor: new THREE.Vector3(-10, 7.4, 0), station: "transform" });
  addHit("transform", 6, 7, 5.5, -10, 3.5, 0);

  // ---- 3 · Validate: compuerta con lámina láser ----
  const gate = new THREE.Group();
  gate.add(place(rbox(0.5, 3.4, 0.5, M.trim, 0.08), 0, 1.7, -1.7));
  gate.add(place(rbox(0.5, 3.4, 0.5, M.trim, 0.08), 0, 1.7, 1.7));
  gate.add(place(rbox(0.8, 0.5, 4.2, M.body2, 0.1), 0, 3.5, 0));
  gate.add(place(new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.12, 3.2), stationGlows.validate), 0, 3.2, 0));
  const laserMat = new THREE.MeshBasicMaterial({
    color: PAL.amber,
    transparent: true,
    opacity: 0.12,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const laser = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 2.3), laserMat);
  laser.rotation.y = Math.PI / 2;
  laser.position.y = 2.05;
  gate.add(laser);
  scene.add(place(gate, GATE_X, 0.3, 0));
  labels.push({ text: "Validación", anchor: new THREE.Vector3(GATE_X, 4.9, 0), station: "validate" });
  addHit("validate", 2, 4.5, 4.5, GATE_X, 2, 0);

  // ---- 4 · Load: almacén y torres de datos que crecen con cada caja ----
  const warehouse = new THREE.Group();
  warehouse.add(place(rbox(5, 3.4, 5.4, M.body2, 0.22), 0, 2, 0));
  warehouse.add(place(rbox(5.4, 0.4, 5.8, M.trim, 0.1), 0, 3.85, 0));
  warehouse.add(place(new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.6, 2.4), M.dark), -2.52, 1.2, 0));
  warehouse.add(place(new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.22, 0.06), stationGlows.load), 0, 3.2, 2.72));
  scene.add(place(warehouse, 15.2, 0, 0));
  const towerHeights = [3, 5, 4, 7, 6];
  const towerTotal = towerHeights.reduce((a, b) => a + b, 0);
  const towers = new THREE.InstancedMesh(new RoundedBoxGeometry(0.86, 0.86, 0.86, 2, 0.1), M.cream, towerTotal);
  towers.castShadow = true;
  towers.receiveShadow = true;
  const towerSlots: THREE.Vector3[] = [];
  towerHeights.forEach((h, col) => {
    for (let k = 0; k < h; k++) towerSlots.push(new THREE.Vector3(13.6 + col * 1.05, 0.78 + k * 0.92, -5.6));
  });
  scene.add(towers);
  labels.push({ text: "Almacén", anchor: new THREE.Vector3(15.7, 7.9, -5.6), station: "load" });
  addHit("load", 8, 7, 10, 16, 3, -2.5);
  let loaded = Math.floor(towerTotal * 0.55);

  // ---- 5 · Serve: sala de control con pantalla y Fabio ----
  const control = new THREE.Group();
  control.add(place(rbox(4.2, 2.4, 3.6, M.body2, 0.2), 0, 1.5, 0));
  control.add(place(rbox(3.2, 3.2, 3, M.body, 0.2), -0.2, 4.2, -0.2));
  control.add(place(rbox(3.6, 0.3, 3.4, M.trim, 0.1), -0.2, 5.95, -0.2));
  const dash = dashboardTexture();
  const screen = new THREE.Mesh(
    new THREE.PlaneGeometry(2.6, 1.62),
    new THREE.MeshStandardMaterial({ map: dash, emissive: 0xffffff, emissiveMap: dash, emissiveIntensity: 0.9 }),
  );
  screen.position.set(-0.2, 4.3, 1.32);
  control.add(screen);
  control.add(place(new THREE.Mesh(new THREE.SphereGeometry(0.22, 12, 8), stationGlows.serve), -0.2, 6.4, -0.2));
  scene.add(place(control, 24.5, 0, -1));
  addHit("serve", 6, 8, 6, 23.5, 3, 0);
  labels.push({ text: "Fabio", anchor: new THREE.Vector3(20.6, 5.2, 3.4), station: "serve" });

  // Fabio: sombrero negro, gafas, camiseta negra (como en su foto).
  const fabio = new THREE.Group();
  const head = place(new THREE.Mesh(new THREE.SphereGeometry(0.3, 18, 14), M.skin), 0, 1.86, 0);
  const armR = place(rbox(0.2, 0.7, 0.22, M.ink, 0.08), 0.5, 1.12, 0);
  const lensGeo = new THREE.TorusGeometry(0.085, 0.022, 6, 16);
  [
    place(rbox(0.5, 0.7, 0.3, M.ink, 0.1), 0, 0.35, 0),
    place(rbox(0.78, 0.86, 0.46, M.ink, 0.16), 0, 1.13, 0),
    place(rbox(0.2, 0.7, 0.22, M.ink, 0.08), -0.5, 1.12, 0),
    armR,
    head,
    place(new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.56, 0.04, 24), M.ink), 0, 2.08, 0),
    place(new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.31, 0.34, 20), M.ink), 0, 2.27, 0),
    place(new THREE.Mesh(lensGeo, M.ink), -0.11, 1.88, 0.27),
    place(new THREE.Mesh(lensGeo, M.ink), 0.11, 1.88, 0.27),
  ].forEach((m) => {
    m.castShadow = true;
    fabio.add(m);
  });
  fabio.rotation.y = Math.PI * 0.25;
  fabio.scale.setScalar(1.8);
  scene.add(place(fabio, 20.6, 0.3, 3.4));
  // Círculo de luz a sus pies: el personaje se lee aunque la escena sea oscura.
  const spot = new THREE.Mesh(
    new THREE.RingGeometry(1.1, 1.35, 40),
    new THREE.MeshBasicMaterial({ color: PAL.amber, transparent: true, opacity: 0.6 }),
  );
  spot.rotation.x = -Math.PI / 2;
  scene.add(place(spot, 20.6, 0.32, 3.4));
  scene.add(place(rbox(1.8, 0.9, 0.8, M.body, 0.08), 22.4, 0.75, 1.4));
  scene.add(place(new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.7, 0.06), stationGlows.serve), 22.4, 1.65, 1.2));

  // ---- Cajas de datos en la cinta ----
  const CRATES = 30;
  const crates = new THREE.InstancedMesh(
    new RoundedBoxGeometry(1, 1, 1, 2, 0.12),
    new THREE.MeshStandardMaterial({ roughness: 0.55 }),
    CRATES,
  );
  crates.castShadow = true;
  crates.receiveShadow = true;
  scene.add(crates);
  const rng = (seed: number) => {
    const s = Math.sin(seed * 9301 + 49297) * 233280;
    return s - Math.floor(s);
  };
  const crateData = Array.from({ length: CRATES }, (_, i) => ({
    u: i / CRATES,
    sx: 0.55 + rng(i + 1) * 0.6,
    sy: 0.45 + rng(i + 7) * 0.65,
    sz: 0.5 + rng(i + 13) * 0.6,
    rot: (rng(i + 21) - 0.5) * 0.9,
    tilt: (rng(i + 31) - 0.5) * 0.35,
    dz: (rng(i + 51) - 0.5) * 0.6,
    raw: new THREE.Color(PAL.amber).lerp(new THREE.Color(PAL.amberDeep), rng(i + 41) * 0.7),
    prevX: -Infinity,
  }));
  const clean = new THREE.Color(PAL.cream);
  const dummy = new THREE.Object3D();
  const beltL = BELT_END - BELT_START;

  // ---- Estado ----
  let time = 0;
  let speed = opts.animate ? 0 : 1;
  let power = opts.animate ? 0 : 1;
  let hover: StationId | null = null;
  const glowLevel: Record<StationId, number> = { extract: 0, transform: 0, validate: 0, load: 0, serve: 0 };

  const updateTowers = () => {
    towerSlots.forEach((p, i) => {
      dummy.position.copy(p);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.setScalar(i < loaded ? 1 : 0.0001);
      dummy.updateMatrix();
      towers.setMatrixAt(i, dummy.matrix);
    });
    towers.instanceMatrix.needsUpdate = true;
  };

  const updateCrates = () => {
    let gateHeat = 0;
    crateData.forEach((c, i) => {
      const x = BELT_START + ((time * 2.1 * speed + c.u * beltL) % beltL);
      // Una caja que cruza la puerta del almacén suma un bloque a las torres.
      if (opts.animate && c.prevX < BELT_END - 0.4 && x >= BELT_END - 0.4) {
        loaded = loaded >= towerTotal ? Math.floor(towerTotal * 0.35) : loaded + 1;
        updateTowers();
      }
      c.prevX = x;
      const raw = x < MACHINE_IN;
      let s = raw ? 1 : x < MACHINE_OUT ? 0.0001 : 0.78;
      if (x > BELT_END - 0.3) s = 0.0001; // dentro del almacén ya no se ven
      const sx = raw ? c.sx : s;
      const sy = raw ? c.sy : s;
      const sz = raw ? c.sz : s;
      crates.setColorAt(i, raw ? c.raw : clean);
      gateHeat = Math.max(gateHeat, 1 - Math.min(1, Math.abs(x - GATE_X) / 0.9));
      dummy.position.set(x, BELT_TOP + sy / 2, raw ? c.dz : 0);
      dummy.rotation.set(raw ? c.tilt : 0, raw ? c.rot : 0, 0);
      dummy.scale.set(sx, sy, sz);
      dummy.updateMatrix();
      crates.setMatrixAt(i, dummy.matrix);
    });
    crates.instanceMatrix.needsUpdate = true;
    if (crates.instanceColor) crates.instanceColor.needsUpdate = true;
    laserMat.opacity = (0.08 + gateHeat * 0.32) * power;
  };

  const updateGlows = () => {
    STATIONS.forEach((id, i) => {
      // El encendido recorre la planta de izquierda a derecha.
      const on = Math.min(1, Math.max(0, power * 5 - i));
      const target = on * (hover === id ? 3.2 : 1.4);
      glowLevel[id] += (target - glowLevel[id]) * 0.18;
      stationGlows[id].emissiveIntensity = glowLevel[id];
    });
  };

  const tmp = new THREE.Vector3();
  const ray = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  let travel = 0; // solo el último viaje de cámara mueve el rig
  const api: Refinery = {
    labels,
    goTo(view, duration) {
      const v = VIEWS[view];
      const id = ++travel;
      if (duration <= 0) {
        Object.assign(rig, v);
        return;
      }
      const from = { ...rig };
      const start = performance.now();
      const step = () => {
        if (id !== travel) return;
        const k = Math.min(1, (performance.now() - start) / (duration * 1000));
        const e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
        rig.x = from.x + (v.x - from.x) * e;
        rig.y = from.y + (v.y - from.y) * e;
        rig.z = from.z + (v.z - from.z) * e;
        rig.zoom = from.zoom + (v.zoom - from.zoom) * e;
        rig.shift = from.shift + (v.shift - from.shift) * e;
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    },
    frame(dt) {
      if (opts.animate) {
        time += dt;
        gearA.rotation.z -= dt * 1.1 * speed;
        gearB.rotation.z += dt * 1.72 * speed;
        beltTex.offset.x -= (dt * 2.1 * speed) / 1.1;
        pulses.forEach((p) => {
          p.m.position.copy(p.curve.getPointAt((time * 0.32 * speed + p.o) % 1));
          p.m.visible = speed > 0.05;
        });
        dish.rotation.z = Math.sin(time * 0.6) * 0.25;
        cloud.position.y = 6.2 + Math.sin(time * 0.8) * 0.18;
        fabio.rotation.y = Math.PI * 0.25 + Math.sin(time * 0.7) * 0.12;
        head.position.y = 1.86 + Math.sin(time * 2.2) * 0.012;
        armR.rotation.x = hover === "serve" ? -2.4 + Math.sin(time * 9) * 0.35 : 0;
      } else {
        pulses.forEach((p) => {
          p.m.position.copy(p.curve.getPointAt(p.o % 1));
        });
      }
      pointer.sx += (pointer.x - pointer.sx) * 0.06;
      pointer.sy += (pointer.y - pointer.sy) * 0.06;
      updateCrates();
      updateGlows();
      placeCamera();
      renderer.render(scene, camera);
    },
    resize(w, h) {
      aspect = w / h;
      camera.left = -HALF_H * aspect;
      camera.right = HALF_H * aspect;
      camera.top = HALF_H;
      camera.bottom = -HALF_H;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    },
    setPointer(nx, ny) {
      pointer.x = nx;
      pointer.y = ny;
    },
    pick(nx, ny) {
      ndc.set(nx, ny);
      ray.setFromCamera(ndc, camera);
      const hits = ray.intersectObjects(
        hit.map((h) => h.mesh),
        false,
      );
      return hits.length ? (hit.find((h) => h.mesh === hits[0].object)?.id ?? null) : null;
    },
    setHover(id) {
      hover = id;
    },
    setPower(v) {
      power = v;
      speed = v;
    },
    project(v, out) {
      tmp.copy(v).project(camera);
      out.x = (tmp.x + 1) / 2;
      out.y = (1 - tmp.y) / 2;
      out.visible = tmp.z < 1 && out.x > -0.05 && out.x < 1.05 && out.y > -0.05 && out.y < 1.05;
    },
    dispose() {
      renderer.dispose();
      scene.traverse((o) => (o as THREE.Mesh).geometry?.dispose?.());
    },
  };

  updateTowers();
  return api;
}
