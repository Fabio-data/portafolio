export const GRAINS = 14021;
export const TEX_W = 128;
export const TEX_H = Math.ceil(GRAINS / TEX_W);

export type ShapeId =
  | "contratos" | "homicidios" | "observatorio" | "modelo" | "retrato"
  | "conconcreto" | "sodexo" | "saferite" | "sievert" | "bloque";
export const SHAPES: ShapeId[] = [
  "contratos", "homicidios", "observatorio", "modelo", "retrato",
  "conconcreto", "sodexo", "saferite", "sievert", "bloque",
];

type V3 = [number, number, number];
interface Region {
  x: number;
  y: number;
  w: number;
  h: number;
}
export interface Beat {
  shape: ShapeId | "rio";
  yaw: number;
  pitch: number;
  at: V3;
  fit: [number, number];
  region: Region;
  small?: Region;
}

const right: Region = { x: 0.73, y: 0.53, w: 0.48, h: 0.74 };
const left: Region = { x: 0.27, y: 0.53, w: 0.46, h: 0.74 };
const center: V3 = [0, 0, 0];

export const beats: Record<string, Beat> = {
  inicio: { shape: "rio", yaw: 0.8, pitch: 0.16, at: [2, 0, 0], fit: [40, 12], region: { x: 0.5, y: 0.27, w: 1.12, h: 0.3 }, small: { x: 0.5, y: 0.34, w: 1.7, h: 0.4 } },
  extraer: { shape: "rio", yaw: -0.15, pitch: 0.12, at: [-22, 0, 0], fit: [16, 16], region: { ...right, w: 0.62, h: 0.95 } },
  transformar: { shape: "rio", yaw: -0.75, pitch: 0.5, at: [-8, 0, 0], fit: [20, 13], region: { ...right, w: 0.6 } },
  validar: { shape: "rio", yaw: 0.25, pitch: 0.06, at: [7, -4, 0], fit: [17, 17], region: { ...right, w: 0.56, h: 0.9 } },
  cargar: { shape: "rio", yaw: 1.05, pitch: 0.38, at: [24, 0, 0], fit: [13, 11], region: right },
  contratos: { shape: "contratos", yaw: -0.42, pitch: 0.24, at: center, fit: [24, 20], region: right },
  homicidios: { shape: "homicidios", yaw: 0.5, pitch: 0.12, at: center, fit: [21, 23], region: left },
  observatorio: { shape: "observatorio", yaw: -0.42, pitch: 0.34, at: center, fit: [34, 20], region: { x: 0.72, y: 0.55, w: 0.5, h: 0.76 } },
  modelo: { shape: "modelo", yaw: 0.36, pitch: 0.26, at: [0, 0.6, 0], fit: [25, 14], region: left },
  perfil: { shape: "retrato", yaw: -0.2, pitch: 0.03, at: center, fit: [20, 17], region: { x: 0.75, y: 0.54, w: 0.49, h: 0.86 } },
  conconcreto: { shape: "conconcreto", yaw: -0.55, pitch: 0.3, at: center, fit: [25, 18], region: right },
  sodexo: { shape: "sodexo", yaw: 0.72, pitch: 0.52, at: center, fit: [21, 22], region: right },
  saferite: { shape: "saferite", yaw: 0.3, pitch: 0.46, at: center, fit: [16, 18], region: right },
  sievert: { shape: "sievert", yaw: -0.5, pitch: 0.28, at: center, fit: [22, 22], region: right },
  herramientas: { shape: "bloque", yaw: 0.6, pitch: 0.45, at: center, fit: [22, 22], region: { x: 0.83, y: 0.53, w: 0.33, h: 0.8 } },
  contacto: { shape: "rio", yaw: 0.8, pitch: 0.16, at: [2, 0, 0], fit: [40, 14], region: { x: 0.5, y: 0.29, w: 1.12, h: 0.32 }, small: { x: 0.5, y: 0.3, w: 1.7, h: 0.4 } },
};

export const smallRegion: Region = { x: 0.5, y: 0.37, w: 0.9, h: 0.42 };

const contratos = {
  porGrano: 20,
  total: [3925, 5526, 7384, 31672, 35714, 26562, 45748, 52081],
  conDias: [150, 431, 409, 1949, 2441, 1571, 6774, 18848],
};
const homicidios = { fiscalia: 13296, diferencia: 725 };
const modelo = { avisaDesiste: 1758, noAvisaDesiste: 695, avisaSigue: 1854, noAvisaSigue: 2427 };

const barX = (i: number) => (i - 3.5) * 2.95;
const towerX = (i: number) => (i - 1.5) * 6.2;

export const anchors: Record<string, V3[]> = {
  contratos: contratos.total.map((_, i) => [barX(i), -9.6, 1.2]),
  homicidios: [[0, -11, 0], [0, 12.3, 1.6]],
  observatorio: [[-14, -7.6, 8], [14, 8.2, 0]],
  modelo: Object.values(modelo).map((n, i) => [towerX(i), -5 + Math.ceil(n / 121) * 0.42 + 1.7, 0]),
};

const SILUETA = [
  138, 50, 165, 28, 215, 18, 262, 28, 305, 60, 328, 95, 332, 125, 318, 150, 290, 168, 275, 172, 330, 180, 368, 215,
  392, 262, 425, 300, 433, 330, 415, 350, 385, 352, 350, 340, 300, 350, 240, 345, 180, 340, 100, 330, 52, 298, 40, 262,
  62, 235, 110, 190, 150, 170, 190, 168, 192, 150, 172, 135, 150, 120, 138, 95, 134, 70,
];

function inside(x: number, y: number) {
  let hit = false;
  for (let i = 0, j = SILUETA.length - 2; i < SILUETA.length; j = i, i += 2) {
    const [xi, yi, xj, yj] = [SILUETA[i], SILUETA[i + 1], SILUETA[j], SILUETA[j + 1]];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) hit = !hit;
  }
  return hit;
}

function portraitCells() {
  let cells: [number, number][] = [];
  for (let step = 2.05; ; step += 0.02) {
    cells = [];
    for (let y = 18; y < 352; y += step) for (let x = 40; x < 434; x += step) if (inside(x, y)) cells.push([x, y]);
    if (cells.length <= GRAINS) return { cells, step };
  }
}

export function buildShapes(photo: ImageData, days: Uint16Array) {
  const layer = TEX_W * TEX_H * 4;
  const data = new Float32Array(layer * SHAPES.length);

  const draw = (id: ShapeId, floor: number, fill: (put: (x: number, y: number, z: number, size: number, tone?: number) => void) => void) => {
    const base = SHAPES.indexOf(id) * layer;
    let n = 0;
    const put = (x: number, y: number, z: number, size: number, tone = 0) => {
      data.set([x, y, z, size + tone * 16], base + n++ * 4);
    };
    fill(put);
    const side = Math.ceil(Math.sqrt(GRAINS - n));
    for (let k = 0; n < GRAINS; k++) put(((k % side) / side - 0.5) * 90, floor, (Math.floor(k / side) / side - 0.5) * 90, 0.06, 2);
  };

  draw("contratos", -9, (put) => {
    contratos.total.forEach((total, b) => {
      const count = Math.round(total / contratos.porGrano);
      const hot = Math.round(contratos.conDias[b] / contratos.porGrano);
      for (let i = 0; i < count; i++) {
        put(barX(b) + ((i % 7) - 3) * 0.33, -8.8 + Math.floor(i / 49) * 0.33, ((Math.floor(i / 7) % 7) - 3) * 0.33, 0.28, i >= count - hot ? 1 : 0);
      }
    });
  });

  draw("homicidios", -10.2, (put) => {
    for (let i = 0; i < homicidios.fiscalia; i++) put(((i % 112) - 55.5) * 0.165, -9.8 + Math.floor(i / 112) * 0.165, 0, 0.125);
    for (let i = 0; i < homicidios.diferencia; i++) put(((i % 112) - 55.5) * 0.165, 10.3 + Math.floor(i / 112) * 0.165, 1.4, 0.15, 1);
  });

  draw("observatorio", -7, (put) => {
    const max = days[days.length - 1] & 32767;
    days.forEach((v, i) => put((Math.floor(i / 79) - 53.5) * 0.27, -6.4 + ((v & 32767) / max) * 14, ((i % 79) - 39) * 0.2, 0.17, v >> 15));
  });

  draw("modelo", -5.3, (put) => {
    Object.values(modelo).forEach((count, q) => {
      for (let i = 0; i < count; i++) {
        put(towerX(q) + ((i % 11) - 5) * 0.42, -5 + Math.floor(i / 121) * 0.42, ((Math.floor(i / 11) % 11) - 5) * 0.42, 0.35, q < 2 ? 1 : 0);
      }
    });
  });

  draw("retrato", -40, (put) => {
    const { cells, step } = portraitCells();
    const k = 0.05;
    for (const [x, y] of cells) {
      const o = (Math.floor(y) * photo.width + Math.floor(x)) * 4;
      const lum = (photo.data[o] * 0.3 + photo.data[o + 1] * 0.59 + photo.data[o + 2] * 0.11) / 255;
      const dark = Math.min(1, Math.max(0, (0.78 - lum) / 0.6));
      put((x - 236) * k, (185 - y) * k, lum * 1.6, step * k * (0.16 + dark * 0.84));
    }
  });

  draw("conconcreto", -9, (put) => {
    for (let i = 0; i < 160; i++) {
      const [c, r] = [i % 16, Math.floor(i / 16)];
      put((c - 7.5) * 1.5, (r - 4.5) * 1.5, Math.sin(c * 0.55 + r * 0.4) * 1.6, 1.12);
    }
  });

  draw("sodexo", -8, (put) => {
    for (let i = 0; i < 1000; i++) put(((i % 10) - 4.5) * 1.35, (Math.floor(i / 100) - 4.5) * 1.35, ((Math.floor(i / 10) % 10) - 4.5) * 1.35, 0.98);
  });

  draw("saferite", -8, (put) => {
    for (let i = 0; i < 300; i++) {
      const a = ((i % 30) / 30) * Math.PI * 2;
      put(Math.cos(a) * 6, (Math.floor(i / 30) - 4.5) * 1.35, Math.sin(a) * 6, 0.95);
    }
  });

  draw("sievert", -12, (put) => {
    for (let ring = 0, n = 0; n < GRAINS; ring++) {
      const count = Math.max(1, Math.floor(Math.PI * 2 * ring));
      for (let i = 0; i < count && n < GRAINS; i++, n++) {
        const a = (i / count) * Math.PI * 2;
        put(Math.cos(a) * ring * 0.158, Math.sin(a) * ring * 0.158, Math.cos(ring * 0.62) * 0.9, 0.1 + 0.05 * Math.cos(ring * 0.62));
      }
    }
  });

  draw("bloque", -8, (put) => {
    for (let i = 0; i < 13824; i++) put(((i % 24) - 11.5) * 0.5, (Math.floor(i / 576) - 11.5) * 0.5, ((Math.floor(i / 24) % 24) - 11.5) * 0.5, 0.4);
  });

  return data;
}
