import photoUrl from "../../assets/fabio.jpg?url";
import daysUrl from "../../assets/observatorio.bin?url";
import { createEngine } from "./engine";
import { beats, buildShapes, SHAPES, smallRegion, type Beat } from "./shapes";

const root = document.documentElement;
const canvas = document.querySelector<HTMLCanvasElement>("[data-grains]");
const sections = [...document.querySelectorAll<HTMLElement>("[data-beat]")];

const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
const palettes: Record<string, number[]> = Object.fromEntries(
  Object.entries({
    amber: ["#3b3024", "#0c0a07", "#fff4dc", "#c98b2a", "#c27a0a", "#a86705"],
    ink: ["#f7a51c", "#8a4d05", "#ffffff", "#a9adab", "#4a4d4b", "#2b2d2c"],
    grave: ["#a7adaa", "#3a3f3d", "#ffb02e", "#a85f08", "#3a3d3c", "#222423"],
    pale: ["#3a4442", "#0d1211", "#ff6a1f", "#b53c02", "#aebab7", "#94a19e"],
    blue: ["#ffffff", "#8f9df5", "#ffb02e", "#c06a08", "#4152ee", "#1a28b8"],
  }).map(([tone, colors]) => [tone, colors.flatMap(rgb)]),
);

const TAN = Math.tan((28 * Math.PI) / 360);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (t: number) => t * t * (3 - 2 * t);
const layerOf = (b: Beat) => (b.shape === "rio" ? -1 : SHAPES.indexOf(b.shape));

function pose(b: Beat, aspect: number) {
  const r = innerWidth < 900 ? (b.small ?? smallRegion) : b.region;
  const dist = Math.max(b.fit[1] / (2 * TAN * r.h), b.fit[0] / (2 * TAN * aspect * r.w));
  return [b.yaw, b.pitch, ...b.at, dist, r.x * 2 - 1, 1 - r.y * 2];
}

function viewProjection([yaw, pitch, x, y, z, dist]: number[], aspect: number, out: Float32Array) {
  const [sy, cy, sp, cp] = [Math.sin(yaw), Math.cos(yaw), Math.sin(pitch), Math.cos(pitch)];
  const f = 1 / TAN;
  const [near, far] = [1, 400];
  const rows = [
    [cy, 0, -sy],
    [-sy * sp, cp, -cy * sp],
    [sy * cp, sp, cy * cp],
  ];
  const move = rows.map((r) => -(r[0] * x + r[1] * y + r[2] * z));
  const depth = (near + far) / (near - far);
  for (let c = 0; c < 4; c++) {
    const [vx, vy, vz] = c < 3 ? [rows[0][c], rows[1][c], rows[2][c]] : [move[0], move[1], move[2] - dist];
    out[c * 4] = (f / aspect) * vx;
    out[c * 4 + 1] = f * vy;
    out[c * 4 + 2] = depth * vz + (c === 3 ? (2 * near * far) / (near - far) : 0);
    out[c * 4 + 3] = -vz;
  }
}

async function start(canvas: HTMLCanvasElement) {
  const photo = new Image();
  photo.src = photoUrl;
  const [buffer] = await Promise.all([fetch(daysUrl).then((r) => r.arrayBuffer()), photo.decode()]);
  const pad = new OffscreenCanvas(photo.width, photo.height).getContext("2d")!;
  pad.drawImage(photo, 0, 0);
  const shapes = buildShapes(pad.getImageData(0, 0, photo.width, photo.height), new Uint16Array(buffer));
  const engine = createEngine(canvas, shapes);
  if (!engine) return;

  const list = sections.map((el) => ({
    el,
    beat: beats[el.dataset.beat!],
    tone: palettes[el.dataset.tone!],
    labels: [...el.querySelectorAll<HTMLElement>("[data-at]")].map((label) => ({ label, at: label.dataset.at!.split(",").map(Number) })),
    top: 0,
    bottom: 0,
  }));

  const vp = new Float32Array(16);
  const palette = new Float32Array(36);
  const pointer = { x: 9, y: 9, force: 0, yaw: 0, pitch: 0, tx: 0, ty: 0 };
  const release = { on: false, jam: 0, speed: 0 };
  let [aspect, position, time, flow, last, dirty] = [1, -1, 40, 0.004, 0, true];
  const moving = () => root.classList.contains("motion");

  const measure = () => {
    aspect = innerWidth / innerHeight;
    engine.resize(innerWidth, innerHeight, Math.min(devicePixelRatio, innerWidth < 900 ? 1.75 : 2));
    for (const s of list) {
      const box = s.el.getBoundingClientRect();
      s.top = box.top + scrollY;
      s.bottom = box.bottom + scrollY;
    }
    dirty = true;
  };

  const frame = (now: number) => {
    requestAnimationFrame(frame);
    const dt = Math.min(now - last, 50) / 1000;
    last = now;
    const motion = moving();
    if (scrollY > list[list.length - 1].bottom || (!motion && !dirty)) return;
    dirty = false;

    let below = list.findIndex((s) => s.top > scrollY);
    if (below < 0) below = list.length;
    const above = Math.max(0, below - 1);
    const next = Math.min(below, list.length - 1);
    const edge = next === above ? innerHeight : clamp(list[next].top - scrollY, 0, innerHeight);
    const goal = above + (next === above ? 0 : clamp((1 - edge / innerHeight) / 0.8));

    if (!motion) position = Math.round(goal);
    else if (position < 0) position = goal;
    else {
      if (Math.abs(goal - position) > 1.4) position = goal - Math.sign(goal - position);
      position = lerp(position, goal, 1 - Math.exp(-dt * 7));
    }
    const ia = clamp(Math.floor(position), 0, list.length - 1);
    const ib = Math.min(ia + 1, list.length - 1);
    const t = position - ia;
    const near = list[Math.round(position)];

    if (motion) {
      time += dt;
      const stuck = near.el.dataset.beat === "contacto" && !release.on;
      release.jam = lerp(release.jam, stuck ? 1 : 0, 1 - Math.exp(-dt * 2.2));
      release.speed = lerp(release.speed, stuck ? 0 : 1, 1 - Math.exp(-dt * 3));
      flow = (flow + dt * 0.022 * release.speed) % 1;
      pointer.force = lerp(pointer.force, pointer.x < 5 ? 1 : 0, 1 - Math.exp(-dt * 6));
      pointer.yaw = lerp(pointer.yaw, pointer.tx * 0.16, 1 - Math.exp(-dt * 3));
      pointer.pitch = lerp(pointer.pitch, pointer.ty * 0.08, 1 - Math.exp(-dt * 3));
    } else {
      release.jam = near.el.dataset.beat === "contacto" && !release.on ? 1 : 0;
      pointer.force = pointer.yaw = pointer.pitch = 0;
    }

    const from = pose(list[ia].beat, aspect);
    const to = pose(list[ib].beat, aspect);
    const cam = from.map((v, i) => lerp(v, to[i], ease(t)));
    cam[0] += pointer.yaw;
    cam[1] += pointer.pitch;
    viewProjection(cam, aspect, vp);
    palette.set(list[above].tone, 0);
    palette.set(list[next].tone, 18);

    engine.draw({
      a: layerOf(list[ia].beat), b: layerOf(list[ib].beat), t, time, flow, jam: release.jam,
      force: pointer.force, pointer: [pointer.x, pointer.y], shift: [cam[6], cam[7]], vp, cut: 1 - edge / innerHeight, palette,
    });

    for (const s of list) {
      const shown = s === near && Math.abs(position - list.indexOf(s)) < 0.12;
      for (const { label, at: [x, y, z] } of s.labels) {
        label.classList.toggle("is-on", shown);
        if (!shown) continue;
        const [cx, cy, , w] = [0, 1, 2, 3].map((r) => vp[r] * x + vp[4 + r] * y + vp[8 + r] * z + vp[12 + r]);
        label.style.transform = `translate(${(((cx / w + cam[6] + 1) / 2) * innerWidth).toFixed(1)}px, ${(((1 - cy / w - cam[7]) / 2) * innerHeight).toFixed(1)}px)`;
      }
    }
  };

  addEventListener("pointermove", (e) => {
    pointer.x = (e.clientX / innerWidth) * 2 - 1;
    pointer.y = 1 - (e.clientY / innerHeight) * 2;
    if (e.pointerType === "mouse") [pointer.tx, pointer.ty] = [pointer.x, -pointer.y];
  });
  const leave = () => (pointer.x = 9);
  root.addEventListener("pointerleave", leave);
  addEventListener("pointerup", (e) => e.pointerType !== "mouse" && leave());
  addEventListener("pointercancel", leave);
  addEventListener("scroll", () => (dirty = true), { passive: true });
  root.addEventListener("motionchange", () => (dirty = true));
  new ResizeObserver(measure).observe(document.body);
  addEventListener("resize", measure);

  const unjam = document.querySelector<HTMLElement>("[data-release]");
  for (const type of ["pointerenter", "focusin"]) unjam?.addEventListener(type, () => (release.on = dirty = true));
  for (const type of ["pointerleave", "focusout"]) unjam?.addEventListener(type, () => ((release.on = false), (dirty = true)));

  canvas.addEventListener("webglcontextlost", () => root.classList.remove("has-grains"));
  measure();
  root.classList.add("has-grains");
  requestAnimationFrame(frame);
}

if (canvas && sections.length) start(canvas);
