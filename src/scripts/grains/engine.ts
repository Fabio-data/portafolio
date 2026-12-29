import { GRAINS, SHAPES, TEX_H, TEX_W } from "./shapes";

const VERT = `#version 300 es
precision highp float;
precision highp sampler2DArray;
layout(location=0) in vec3 aPos;
layout(location=1) in vec3 aNor;
uniform sampler2DArray uShapes;
uniform int uA, uB;
uniform float uT, uTime, uFlow, uJam, uAspect, uForce;
uniform vec2 uShift, uPointer;
uniform mat4 uVP;
out vec3 vNor;
flat out int vTone;

struct Grain { vec3 pos; float size; float chaos; int tone; };

float hash(float n) { return fract(sin(n * 12.9898) * 43758.5453); }

Grain river(float id) {
  float h1 = hash(id + 0.13), h2 = hash(id + 0.37), h3 = hash(id + 0.71), h4 = hash(id + 0.93);
  float u = fract(floor(id / 130.0) / 108.0 + uFlow);
  float order = smoothstep(0.26, 0.52, u + (h4 - 0.5) * 0.12) * (1.0 - uJam);
  float mess = 1.0 - order;
  float lane = mod(id, 130.0);
  vec3 neat = vec3(0.0, (floor(lane / 13.0) - 4.5) * 0.593, (mod(lane, 13.0) - 6.0) * 0.593);
  float a = h1 * 6.2832 + uTime * 0.12 * (h3 - 0.5);
  float r = 1.0 + 6.0 * h2 * (1.0 - u * 0.7);
  vec3 wild = vec3((h3 - 0.5) * 9.0, sin(a) * r + sin(u * 9.0) * 1.5, cos(a) * r);
  vec3 pos = vec3((u - 0.5) * 64.0, 0.0, 0.0) + mix(neat, wild, mess);
  float size = mix(0.5, 0.12 + 1.15 * h4 * h4 * h4 + 0.2 * h1, mess);
  bool reject = h2 < 0.06;
  float fall = max(0.0, u - 0.56) * 64.0;
  if (reject) {
    pos.y -= fall * fall * 0.16 * (1.0 - uJam);
    pos.z += fall * (h1 - 0.3) * 0.8 * (1.0 - uJam);
    mess = max(mess, clamp(fall * 0.12, 0.0, 1.0));
  }
  size *= smoothstep(0.0, 0.03, u) * (1.0 - smoothstep(0.97, 1.0, u));
  return Grain(pos, size, mess, reject && u > 0.54 && uJam < 0.5 ? 1 : 0);
}

Grain load(int layer, float id) {
  if (layer < 0) return river(id);
  vec4 d = texelFetch(uShapes, ivec3(gl_InstanceID % ${TEX_W}, gl_InstanceID / ${TEX_W}, layer), 0);
  int tone = int(floor(d.w / 16.0));
  return Grain(d.xyz, d.w - float(tone) * 16.0, 0.0, tone);
}

void main() {
  float id = float(gl_InstanceID);
  Grain a = load(uA, id);
  Grain b = load(uB, id);
  float t = smoothstep(0.0, 1.0, clamp(uT * 1.6 - hash(id + 0.5) * 0.6, 0.0, 1.0));
  float arc = sin(3.14159 * t);
  vec3 drift = vec3(hash(id + 1.1), hash(id + 2.2), hash(id + 3.3)) - 0.5;
  vec3 pos = mix(a.pos, b.pos, t) + drift * arc * 7.0;
  float size = mix(a.size, b.size, t);
  float chaos = mix(a.chaos, b.chaos, t) + arc * 0.5;
  vTone = t < 0.5 ? a.tone : b.tone;

  vec4 c = uVP * vec4(pos, 1.0);
  vec2 d = (c.xy / c.w + uShift - uPointer) * vec2(uAspect, 1.0);
  float push = uForce * exp(-dot(d, d) * 26.0);
  chaos += push;

  vec3 axis = normalize(drift + 0.001);
  float angle = chaos * (drift.x * 9.0 + uTime * (0.2 + drift.y));
  float s = sin(angle), k = cos(angle);
  vec3 q = aPos * size;
  q = q * k + cross(axis, q) * s + axis * dot(axis, q) * (1.0 - k);
  vNor = aNor * k + cross(axis, aNor) * s + axis * dot(axis, aNor) * (1.0 - k);

  gl_Position = uVP * vec4(pos + q, 1.0);
  vec2 away = d / (length(d) + 0.02) / vec2(uAspect, 1.0);
  gl_Position.xy += (uShift + away * push * 0.2) * gl_Position.w;
}`;

const FRAG = `#version 300 es
precision highp float;
in vec3 vNor;
flat in int vTone;
uniform float uCut;
uniform vec3 uPal[12];
out vec4 color;
void main() {
  float l = smoothstep(0.2, 1.0, 0.5 + 0.5 * dot(normalize(vNor), normalize(vec3(0.3, 0.8, 0.52))));
  int i = (gl_FragCoord.y > uCut ? 0 : 6) + vTone * 2;
  color = vec4(mix(uPal[i + 1], uPal[i], l), 1.0);
}`;

function cube() {
  const out: number[] = [];
  for (let axis = 0; axis < 3; axis++)
    for (const sign of [1, -1]) {
      const corner = (u: number, v: number) => {
        const p = [0, 0, 0];
        p[axis] = sign / 2;
        p[(axis + 1) % 3] = u * sign;
        p[(axis + 2) % 3] = v;
        const n = [0, 0, 0];
        n[axis] = sign;
        out.push(...p, ...n);
      };
      for (const [u, v] of [[-0.5, -0.5], [0.5, -0.5], [0.5, 0.5], [-0.5, -0.5], [0.5, 0.5], [-0.5, 0.5]]) corner(u, v);
    }
  return new Float32Array(out);
}

export interface Frame {
  a: number;
  b: number;
  t: number;
  time: number;
  flow: number;
  jam: number;
  force: number;
  pointer: [number, number];
  shift: [number, number];
  vp: Float32Array;
  cut: number;
  palette: Float32Array;
}

export function createEngine(canvas: HTMLCanvasElement, shapes: Float32Array) {
  const gl = canvas.getContext("webgl2", { antialias: true, alpha: true, powerPreference: "high-performance" });
  if (!gl) return null;

  const program = gl.createProgram()!;
  for (const [type, source] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, cube(), gl.STATIC_DRAW);
  for (const i of [0, 1]) {
    gl.enableVertexAttribArray(i);
    gl.vertexAttribPointer(i, 3, gl.FLOAT, false, 24, i * 12);
  }

  gl.bindTexture(gl.TEXTURE_2D_ARRAY, gl.createTexture());
  gl.texImage3D(gl.TEXTURE_2D_ARRAY, 0, gl.RGBA32F, TEX_W, TEX_H, SHAPES.length, 0, gl.RGBA, gl.FLOAT, shapes);
  gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MAG_FILTER, gl.NEAREST);

  gl.enable(gl.DEPTH_TEST);
  gl.enable(gl.CULL_FACE);

  const at = (name: string) => gl.getUniformLocation(program, name);
  const u = {
    a: at("uA"), b: at("uB"), t: at("uT"), time: at("uTime"), flow: at("uFlow"), jam: at("uJam"), aspect: at("uAspect"),
    force: at("uForce"), pointer: at("uPointer"), shift: at("uShift"), vp: at("uVP"), cut: at("uCut"), pal: at("uPal"),
  };

  return {
    resize(width: number, height: number, ratio: number) {
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform1f(u.aspect, width / height);
    },
    draw(f: Frame) {
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniform1i(u.a, f.a);
      gl.uniform1i(u.b, f.b);
      gl.uniform1f(u.t, f.t);
      gl.uniform1f(u.time, f.time);
      gl.uniform1f(u.flow, f.flow);
      gl.uniform1f(u.jam, f.jam);
      gl.uniform1f(u.force, f.force);
      gl.uniform2fv(u.pointer, f.pointer);
      gl.uniform2fv(u.shift, f.shift);
      gl.uniformMatrix4fv(u.vp, false, f.vp);
      gl.uniform1f(u.cut, f.cut * canvas.height);
      gl.uniform3fv(u.pal, f.palette);
      gl.drawArraysInstanced(gl.TRIANGLES, 0, 36, GRAINS);
    },
  };
}
