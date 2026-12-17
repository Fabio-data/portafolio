// Controlador de la refinería: carga la escena 3D después del primer pintado, enciende
// la planta, mueve la cámara por capítulos y conecta cursor, etiquetas, menú y clics.
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { StationId, ViewId } from "./scene";

gsap.registerPlugin(ScrollTrigger);

const root = document.documentElement;
const motion = root.classList.contains("motion");

// ---- Partes que no dependen del 3D: menú, revelados y copiar correo ----
function initPage() {
  const navLinks = [...document.querySelectorAll<HTMLAnchorElement>("[data-nav]")];
  document.querySelectorAll<HTMLElement>("[data-nav-id]").forEach((section) => {
    ScrollTrigger.create({
      trigger: section,
      start: "top 55%",
      end: "bottom 55%",
      onToggle: (self) => {
        if (!self.isActive) return;
        const id = section.dataset.navId;
        navLinks.forEach((a) => {
          if (id && a.dataset.nav === id) a.setAttribute("aria-current", "location");
          else a.removeAttribute("aria-current");
        });
      },
    });
  });

  gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
    ScrollTrigger.create({
      trigger: el,
      start: "top 82%",
      once: true,
      onEnter: () => el.classList.add("is-in"),
    });
    if (motion) {
      gsap.from(el, {
        y: 28,
        autoAlpha: 0,
        duration: 0.9,
        ease: "expo.out",
        clearProps: "transform,opacity,visibility",
        scrollTrigger: { trigger: el, start: "top 82%", once: true },
      });
    }
  });

  if (motion) {
    gsap.utils.toArray<HTMLElement>(".panel").forEach((panel) => {
      gsap.from(panel, {
        y: 28,
        autoAlpha: 0,
        duration: 0.9,
        ease: "expo.out",
        scrollTrigger: { trigger: panel, start: "top 80%", toggleActions: "play none none reverse" },
      });
    });
  }

  const live = document.querySelector<HTMLElement>("[data-copy-status]");
  document.querySelectorAll<HTMLButtonElement>("[data-copy]").forEach((button) => {
    const label = button.textContent;
    button.addEventListener("click", async () => {
      const value = button.dataset.copy ?? "";
      try {
        await navigator.clipboard.writeText(value);
        button.textContent = button.dataset.copied ?? label;
        if (live) live.textContent = `${button.dataset.copied}: ${value}`;
        window.setTimeout(() => (button.textContent = label), 2000);
      } catch {
        window.location.href = `mailto:${value}`;
      }
    });
  });
}

// ---- La planta 3D ----
async function initPlant() {
  const canvas = document.querySelector<HTMLCanvasElement>("[data-refinery]");
  const tagLayer = document.querySelector<HTMLElement>("[data-tags]");
  const powerOut = document.querySelector<HTMLElement>("[data-power]");
  if (!canvas) return;

  const { createRefinery } = await import("./scene");
  const lowPower = matchMedia("(max-width: 899px)").matches || (navigator.hardwareConcurrency ?? 8) <= 4;
  let plant: ReturnType<typeof createRefinery>;
  try {
    plant = createRefinery(canvas, { animate: motion, lowPower });
  } catch {
    root.classList.add("no-webgl"); // sin WebGL: queda el fondo y el texto
    return;
  }

  const resize = () => plant.resize(window.innerWidth, window.innerHeight);
  resize();
  window.addEventListener("resize", resize);

  // Etiquetas que siguen a cada máquina, traducidas al idioma de la página.
  let dict: Record<string, string> = {};
  try {
    dict = JSON.parse(canvas.dataset.labels ?? "{}");
  } catch {}
  const tags = plant.labels.map((l) => {
    const el = document.createElement("span");
    el.className = "tag";
    el.textContent = dict[l.text] ?? l.text;
    if (l.station) el.dataset.station = l.station;
    tagLayer?.append(el);
    return el;
  });
  const p = { x: 0, y: 0, visible: false };
  const placeTags = () => {
    plant.labels.forEach((l, i) => {
      plant.project(l.anchor, p);
      tags[i].style.transform = `translate3d(${(p.x * window.innerWidth).toFixed(1)}px, ${(p.y * window.innerHeight).toFixed(1)}px, 0)`;
      tags[i].style.visibility = p.visible ? "visible" : "hidden";
    });
  };

  // Mientras experiencia y proyectos tapan la pantalla, la escena no se dibuja.
  let covered = false;
  const solids = document.querySelectorAll<HTMLElement>("[data-solid]");
  if (solids.length) {
    ScrollTrigger.create({
      trigger: solids[0],
      start: "top top",
      endTrigger: solids[solids.length - 1],
      end: "bottom bottom",
      onToggle: (self) => {
        covered = self.isActive;
        tagLayer?.classList.toggle("is-hidden", covered);
      },
    });
  }

  // Si el navegador pierde el contexto WebGL (se reinicia la GPU o hay demasiadas
  // pestañas con 3D), se para el bucle y se ocultan la escena y sus etiquetas.
  // Three.js vuelve a montar la escena si el navegador devuelve el contexto.
  let lost = false;
  const setLost = (value: boolean) => {
    lost = value;
    canvas.classList.toggle("is-ready", !value);
    if (tagLayer) tagLayer.style.display = value ? "none" : "";
  };
  canvas.addEventListener("webglcontextlost", () => setLost(true));
  canvas.addEventListener("webglcontextrestored", () => setLost(false));

  // Un solo bucle: el ticker de GSAP.
  gsap.ticker.add((_time, deltaMs) => {
    if (covered || lost) return;
    plant.frame(Math.min(deltaMs, 50) / 1000);
    placeTags();
  });

  canvas.classList.add("is-ready");

  // Encendido de la planta.
  if (motion) {
    const power = { v: 0 };
    gsap.to(power, {
      v: 1,
      duration: 1.8,
      delay: 0.2,
      ease: "power2.inOut",
      onUpdate: () => {
        plant.setPower(power.v);
        if (powerOut) powerOut.textContent = `${Math.round(power.v * 100)}%`;
      },
      onComplete: () => root.classList.add("plant-on"),
    });
  } else {
    plant.setPower(1);
    if (powerOut) powerOut.textContent = "100%";
    root.classList.add("plant-on");
  }

  // Cursor: paralaje, máquina bajo el puntero y clic para ir a su capítulo.
  const ndc = (e: PointerEvent | MouseEvent) => ({
    x: (e.clientX / window.innerWidth) * 2 - 1,
    y: -(e.clientY / window.innerHeight) * 2 + 1,
  });
  const overUi = (e: Event) =>
    covered || !!(e.target as Element | null)?.closest("a, button, .panel, .hero-copy, .contact-copy, .solid, header");
  let hovered: StationId | null = null;
  window.addEventListener("pointermove", (e) => {
    const n = ndc(e);
    if (motion) plant.setPointer(n.x, n.y);
    const id = e.pointerType === "mouse" && !overUi(e) ? plant.pick(n.x, n.y) : null;
    if (id === hovered) return;
    hovered = id;
    plant.setHover(id);
    document.body.classList.toggle("is-picking", !!id);
    tags.forEach((t) => t.classList.toggle("is-hot", !!id && t.dataset.station === id));
  });
  window.addEventListener("click", (e) => {
    if (overUi(e)) return;
    const n = ndc(e);
    const id = plant.pick(n.x, n.y);
    const target = id && document.querySelector<HTMLElement>(`[data-view="${id}"]`);
    if (target) target.scrollIntoView({ behavior: motion ? "smooth" : "auto", block: "start" });
  });

  // Capítulos: la cámara viaja a la estación de cada sección.
  document.querySelectorAll<HTMLElement>("[data-view]").forEach((section) => {
    const view = section.dataset.view as ViewId;
    ScrollTrigger.create({
      trigger: section,
      start: "top 55%",
      end: "bottom 55%",
      onToggle: (self) => {
        if (!self.isActive) return;
        plant.goTo(view, motion ? 1.5 : 0);
        if (tagLayer) tagLayer.dataset.view = view;
      },
    });
  });
}

initPage();
// Después del primer pintado: el texto no espera a WebGL.
if ("requestIdleCallback" in window) requestIdleCallback(() => initPlant(), { timeout: 600 });
else setTimeout(initPlant, 60);
