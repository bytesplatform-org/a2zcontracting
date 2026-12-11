"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { themeColor } from "@/lib/theme";
import { prefersReducedMotion } from "@/lib/animation/prefs";
import { framing } from "@/data/content";

gsap.registerPlugin(ScrollTrigger);

/**
 * The one WebGL showpiece outside the engine, after Santal's 3D word grid:
 * a black void of wireframe framing bays (studs, plates, rafters in steel)
 * with the trades floating on the bays at different depths. Scrolling the
 * pinned section drives the camera down the frame; the nearest word turns red.
 * Procedural geometry only, one draw call for the frame, one mesh per word.
 */
/**
 * `className` replaces the section's size/spacing (the home page pins it longer,
 * under the line-art house, so the camera can fly in through its window).
 * The last fifth of the scroll tilts the camera down onto the floor plates and
 * fades to coal, handing over to the next section.
 */
export default function FramingGrid({ className = "relative mt-[clamp(6rem,14vh,10rem)] h-[260svh]" }: { className?: string }) {
  const section = useRef<HTMLElement>(null);
  const holder = useRef<HTMLDivElement>(null);
  const fade = useRef<HTMLDivElement>(null);
  const copy = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = section.current;
    const host = holder.current;
    if (!root || !host) return;
    let probe: WebGL2RenderingContext | null = null;
    try { probe = document.createElement("canvas").getContext("webgl2"); } catch { probe = null; }
    if (!probe) return;
    probe.getExtension("WEBGL_lose_context")?.loseContext();

    const reduced = prefersReducedMotion();
    const compact = window.matchMedia("(max-width: 767px)").matches;
    const coal = themeColor("coal");
    const steel = themeColor("steel");
    const bone = themeColor("bone");
    const red = themeColor("red");

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setClearColor(coal, 1);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.setAttribute("aria-hidden", "true");
    renderer.domElement.className = "block h-full w-full";
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(coal, 6, compact ? 26 : 34);
    const camera = new THREE.PerspectiveCamera(compact ? 62 : 52, 1, 0.1, 80);

    // ------------------------------------------------------------ the frame
    // Bays 3 wide × 3 tall, running down -z. Each bay: four studs, top and
    // bottom plates, and a rafter pair on the top row.
    const BAY = 3.2, ROWS = 3, COLS = 5, DEPTH = 14;
    const pts: number[] = [];
    const seg = (a: number[], b: number[]) => pts.push(...a, ...b);
    for (let c = 0; c <= COLS; c++) {
      for (let r = 0; r <= ROWS; r++) {
        for (let d = 0; d <= DEPTH; d++) {
          const x = (c - COLS / 2) * BAY, y = (r - ROWS / 2) * BAY, z = -d * BAY;
          if (r < ROWS) seg([x, y, z], [x, y + BAY, z]);           // stud
          if (c < COLS) seg([x, y, z], [x + BAY, y, z]);           // plate
          if (d < DEPTH) seg([x, y, z], [x, y, z - BAY]);          // run
          // an inner stud in every other bay reads as framing, not a lattice
          if (r < ROWS && c < COLS && (c + r + d) % 2 === 0) seg([x + BAY / 2, y, z], [x + BAY / 2, y + BAY, z]);
          // rafters over the top row
          if (r === ROWS && c < COLS && d % 2 === 0) {
            seg([x, y, z], [x + BAY / 2, y + BAY * 0.45, z]);
            seg([x + BAY / 2, y + BAY * 0.45, z], [x + BAY, y, z]);
          }
        }
      }
    }
    const frameGeometry = new THREE.BufferGeometry();
    frameGeometry.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
    const frameMaterial = new THREE.LineBasicMaterial({ color: steel, transparent: true, opacity: 0.34, fog: true });
    scene.add(new THREE.LineSegments(frameGeometry, frameMaterial));

    // ------------------------------------------------------------ the words
    const probeEl = document.createElement("span");
    probeEl.className = "display";
    document.body.appendChild(probeEl);
    const family = getComputedStyle(probeEl).fontFamily;
    probeEl.remove();

    const words: { mesh: THREE.Mesh; material: THREE.MeshBasicMaterial; texture: THREE.CanvasTexture; geometry: THREE.PlaneGeometry }[] = [];
    const makeWord = (text: string) => {
      const size = 160;
      const ctx = document.createElement("canvas").getContext("2d")!;
      ctx.font = `640 ${size}px ${family}`;
      const w = Math.ceil(ctx.measureText(text).width) + 40;
      ctx.canvas.width = w;
      ctx.canvas.height = size * 1.3;
      ctx.font = `640 ${size}px ${family}`;
      ctx.fillStyle = "#fff";
      ctx.textBaseline = "middle";
      // the canvas can't take font-variation-settings; tighten by hand
      if ("letterSpacing" in ctx) (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = `${-size * 0.04}px`;
      ctx.fillText(text, 20, ctx.canvas.height / 2);
      const texture = new THREE.CanvasTexture(ctx.canvas);
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.anisotropy = 4;
      const material = new THREE.MeshBasicMaterial({ map: texture, transparent: true, color: bone.clone(), fog: true, depthWrite: false });
      const height = 1.05;
      const geometry = new THREE.PlaneGeometry((ctx.canvas.width / ctx.canvas.height) * height, height);
      const mesh = new THREE.Mesh(geometry, material);
      mesh.userData.text = text;
      words.push({ mesh, material, texture, geometry });
      return mesh;
    };

    const list = compact ? framing.words.slice(0, 10) : framing.words;
    const rand = (seed: number) => { const x = Math.sin(seed * 91.17) * 43758.5453; return x - Math.floor(x); };
    const count = compact ? 22 : 40;
    for (let i = 0; i < count; i++) {
      const mesh = makeWord(list[i % list.length]);
      const c = Math.floor(rand(i + 1) * COLS), r = Math.floor(rand(i + 7) * ROWS);
      const x = (c - COLS / 2) * BAY + BAY * (0.15 + rand(i + 3) * 0.3);
      const y = (r - ROWS / 2) * BAY + BAY * (0.2 + rand(i + 5) * 0.6);
      const z = -1.5 - (i / count) * (DEPTH - 2) * BAY;
      mesh.position.set(x, y, z);
      // words lie on the bay's faces: front-facing, or turned onto a side wall
      const turn = rand(i + 11);
      if (turn > 0.72) mesh.rotation.y = Math.PI / 2 * (x > 0 ? -1 : 1);
      mesh.rotation.z = (rand(i + 13) - 0.5) * 0.08;
      scene.add(mesh);
    }

    // ------------------------------------------------------------ camera path
    const state = { t: 0 };
    const travel = (DEPTH - 3) * BAY;
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const ease = (v: number) => v * v * (3 - 2 * v);
    const place = () => {
      const run = Math.min(1, state.t / 0.8);
      const tilt = ease(Math.min(1, Math.max(0, (state.t - 0.8) / 0.2)));
      const z = 4 - run * travel;
      // at the end of the run the camera tips forward and looks down at the floor plates
      const pitch = tilt * Math.PI * 0.47;
      const y = 0.4 + pointer.y * 0.5 * (1 - tilt) - tilt * 1.2;
      camera.position.set(pointer.x * 0.9 * (1 - tilt), y, z);
      camera.lookAt(pointer.x * 0.4 * (1 - tilt), y - Math.sin(pitch) * 10 + Math.cos(pitch) * -0.2, z - Math.cos(pitch) * 10);
      if (fade.current) fade.current.style.opacity = String(Math.max(0, (tilt - 0.45) / 0.55));
      if (copy.current) copy.current.style.opacity = String(1 - Math.min(1, tilt * 2.5));
      // the nearest word in front of the camera turns red
      let best: (typeof words)[number] | null = null;
      let bestD = Infinity;
      for (const word of words) {
        const d = camera.position.z - word.mesh.position.z;
        if (d > 2.2 && d < bestD) { bestD = d; best = word; }
      }
      for (const word of words) word.material.color.copy(word === best ? red : bone);
    };

    const resize = () => {
      const { width, height } = host.getBoundingClientRect();
      renderer.setSize(Math.max(1, width), Math.max(1, height), false);
      camera.aspect = Math.max(1, width) / Math.max(1, height);
      camera.updateProjectionMatrix();
    };
    resize();

    let visible = false;
    let raf = 0;
    const frame = () => {
      raf = 0;
      if (!visible) return;
      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;
      place();
      renderer.render(scene, camera);
      if (!reduced) raf = requestAnimationFrame(frame);
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(frame); };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && !document.hidden;
      if (visible) kick();
    });
    io.observe(host);
    const onVisibility = () => { visible = !document.hidden && root.getBoundingClientRect().bottom > 0; if (visible) kick(); };
    document.addEventListener("visibilitychange", onVisibility);
    const onPointer = (e: PointerEvent) => {
      pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.ty = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    if (!reduced) window.addEventListener("pointermove", onPointer, { passive: true });
    const ro = new ResizeObserver(() => { resize(); kick(); });
    ro.observe(host);

    const trigger = ScrollTrigger.create({
      trigger: root,
      start: "top top",
      end: "bottom bottom",
      refreshPriority: -1,
      onUpdate: (self) => {
        if (reduced) { state.t = self.progress; kick(); return; }
        gsap.to(state, { t: self.progress, duration: 0.8, ease: "power3.out", overwrite: true, onUpdate: kick });
      },
    });

    let fontsDone = false;
    void document.fonts?.ready.then(() => {
      if (fontsDone) return;
      fontsDone = true;
      // redraw the word textures now the webfont is in
      for (const word of words) {
        const img = word.texture.image as HTMLCanvasElement;
        const ctx = img.getContext("2d")!;
        const text = (word.mesh.userData.text as string) || "";
        if (!text) continue;
        ctx.clearRect(0, 0, img.width, img.height);
        ctx.font = `640 160px ${family}`;
        ctx.fillStyle = "#fff";
        ctx.textBaseline = "middle";
        ctx.fillText(text, 20, img.height / 2);
        word.texture.needsUpdate = true;
      }
      kick();
    });

    return () => {
      fontsDone = true;
      cancelAnimationFrame(raf);
      trigger.kill();
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onPointer);
      document.removeEventListener("visibilitychange", onVisibility);
      frameGeometry.dispose();
      frameMaterial.dispose();
      for (const word of words) { word.geometry.dispose(); word.material.dispose(); word.texture.dispose(); }
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <section ref={section} data-framing aria-labelledby="framing-heading" className={className}>
      <div className="sticky top-0 h-[100svh] overflow-hidden px-[clamp(6px,0.7vw,10px)] py-[clamp(6px,0.7vw,10px)]">
        <div className="relative h-full overflow-hidden rounded-[var(--bp-panel)] bg-coal">
          <div ref={holder} className="absolute inset-0" />
          <div ref={fade} aria-hidden className="pointer-events-none absolute inset-0 bg-coal opacity-0" />
          <div ref={copy} className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col gap-4 p-[var(--bp-gut)] sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow-pill">{framing.eyebrow}</p>
              <h2 id="framing-heading" className="display mt-4 max-w-[16ch] text-[clamp(2.2rem,4.4vw,4.5rem)] text-bone">
                {framing.heading}
              </h2>
            </div>
            <p className="max-w-[34ch] text-[0.95rem] leading-[1.5] text-bone/70">{framing.text}</p>
          </div>
          <ul className="sr-only">{framing.words.map((w) => <li key={w}>{w}</li>)}</ul>
        </div>
      </div>
    </section>
  );
}
