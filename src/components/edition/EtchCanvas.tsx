"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Shopify Editions' etching effect, rebuilt for A2Z: the job photo turns into
 * an engraved line drawing (Sobel edges + crosshatch) with twinkling sparks as
 * `progress` runs 0 → 1, through a noisy wipe. Around the pointer a lens shows
 * the real photo again. One full-screen quad, one texture.
 *
 * Without WebGL 2 (or before the texture loads) the plain <img> fallback the
 * parent renders stays visible.
 */
const vertex = /* glsl */ `
varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`;

const fragment = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform sampler2D uTex;
uniform vec2 uRes;
uniform vec2 uImg;
uniform float uProgress;
uniform float uTime;
uniform vec3 uMouse;      // xy in uv, z = strength
uniform vec3 uTrail[10];  // the water blob: a chain of points trailing the pointer (xy uv, z radius)
uniform vec3 uInk;
uniform vec3 uCream;
uniform vec3 uRed;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
}
float lum(vec3 c) { return dot(c, vec3(0.299, 0.587, 0.114)); }

void main() {
  // cover-fit the photo
  float ra = uRes.x / uRes.y, ia = uImg.x / uImg.y;
  vec2 uv = vUv;
  if (ra > ia) uv.y = (uv.y - 0.5) * ia / ra + 0.5; else uv.x = (uv.x - 0.5) * ra / ia + 0.5;
  // a slow drift, like the painting breathing
  uv += vec2(sin(uTime * 0.07), cos(uTime * 0.05)) * 0.004;

  vec3 photo = texture2D(uTex, uv).rgb;

  // Sobel edges on luminance
  vec2 px = 1.4 / uRes;
  float tl = lum(texture2D(uTex, uv + px * vec2(-1, 1)).rgb), t = lum(texture2D(uTex, uv + px * vec2(0, 1)).rgb), tr = lum(texture2D(uTex, uv + px * vec2(1, 1)).rgb);
  float l = lum(texture2D(uTex, uv + px * vec2(-1, 0)).rgb), r = lum(texture2D(uTex, uv + px * vec2(1, 0)).rgb);
  float bl = lum(texture2D(uTex, uv + px * vec2(-1, -1)).rgb), b = lum(texture2D(uTex, uv + px * vec2(0, -1)).rgb), br = lum(texture2D(uTex, uv + px * vec2(1, -1)).rgb);
  float gx = -tl - 2.0 * l - bl + tr + 2.0 * r + br;
  float gy = -bl - 2.0 * b - br + tl + 2.0 * t + tr;
  float edge = smoothstep(0.12, 0.55, length(vec2(gx, gy)));

  // engraving: crosshatch that thickens in the shadows
  float shade = 1.0 - lum(photo);
  vec2 fc = gl_FragCoord.xy;
  float h1 = step(0.82 - shade * 0.55, fract((fc.x + fc.y) / 5.0));
  float h2 = step(0.9 - shade * 0.45, fract((fc.x - fc.y) / 7.0)) * step(0.55, shade);
  float hatch = max(h1, h2) * 0.22;

  vec3 etched = uInk * (0.55 + 0.45 * (1.0 - shade));
  etched = mix(etched, uCream * 0.85, hatch);
  etched = mix(etched, uCream, edge);

  // sparks: one candidate per cell, twinkling, a soft cross
  vec2 g = fc / 42.0;
  vec2 cell = floor(g);
  float seed = hash(cell);
  vec2 star = cell + vec2(hash(cell + 3.1), hash(cell + 7.7));
  vec2 d = (g - star) * 42.0;
  float tw = 0.5 + 0.5 * sin(uTime * (1.2 + seed * 2.5) + seed * 40.0);
  float cross = (exp(-abs(d.x) * 0.9) * exp(-abs(d.y) * 0.08) + exp(-abs(d.y) * 0.9) * exp(-abs(d.x) * 0.08)) * 0.5;
  float core = exp(-dot(d, d) * 0.35);
  float spark = step(0.86, seed) * tw * (core + cross * 0.6);
  etched += mix(uCream, uRed, step(0.975, seed)) * spark * 0.9;

  // the noisy wipe from photo to etching
  float n = noise(vUv * 3.0 + uTime * 0.02) * 0.6 + noise(vUv * 11.0) * 0.4;
  float p = smoothstep(n - 0.12, n + 0.12, uProgress * 1.3 - 0.15);

  // The water blob: the trail points melt into one liquid shape (metaballs)
  // with a noisy, wobbling edge. Inside it the real photo comes back; along
  // its edge the photo bends, like looking through water.
  vec2 asp = vec2(ra, 1.0);
  vec2 warp = vec2(noise(vUv * 7.0 + uTime * 0.6), noise(vUv * 7.0 - uTime * 0.5 + 4.0)) - 0.5;
  vec2 q = (vUv + warp * 0.035) * asp;
  float field = 0.0;
  vec2 grad = vec2(0.0);
  for (int i = 0; i < 10; i++) {
    vec2 d = q - uTrail[i].xy * asp;
    float r2 = uTrail[i].z * uTrail[i].z;
    float k = r2 / (dot(d, d) + 0.00015);
    field += k;
    grad += d * k;
  }
  field *= uMouse.z;
  float blob = smoothstep(0.85, 1.15, field);
  float rim = smoothstep(0.35, 0.85, field) * (1.0 - blob);
  // refraction: push the photo outward along the field's gradient at the rim
  vec2 bend = normalize(grad + 1e-5) * rim * 0.025 / asp;
  vec3 wet = texture2D(uTex, uv + bend).rgb;
  // a soft caustic sheen on the inside edge, no hard ring
  float sheen = smoothstep(0.9, 1.6, field) * (1.0 - smoothstep(1.6, 3.5, field));
  wet += vec3(0.08) * sheen;
  p *= 1.0 - blob;

  vec3 color = mix(photo, etched, p);
  color = mix(color, wet, max(blob, rim * 0.85) * step(0.001, uMouse.z));
  gl_FragColor = vec4(color, 1.0);
  #include <colorspace_fragment>
}
`;

export default function EtchCanvas({ src, progress }: { src: string; progress: { current: number } }) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let probe: WebGL2RenderingContext | null = null;
    try { probe = document.createElement("canvas").getContext("webgl2"); } catch { probe = null; }
    if (!probe) return;
    probe.getExtension("WEBGL_lose_context")?.loseContext();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.className = "absolute inset-0 h-full w-full opacity-0 transition-opacity duration-700";
    renderer.domElement.setAttribute("aria-hidden", "true");
    el.appendChild(renderer.domElement);

    const css = getComputedStyle(document.documentElement);
    const color = (v: string, fallback: string) => new THREE.Color((css.getPropertyValue(v).trim() || fallback));
    const uniforms = {
      uTex: { value: null as THREE.Texture | null },
      uRes: { value: new THREE.Vector2(1, 1) },
      uImg: { value: new THREE.Vector2(1, 1) },
      uProgress: { value: 0 },
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector3(0.5, 0.5, 0) },
      uTrail: { value: Array.from({ length: 10 }, () => new THREE.Vector3(0.5, 0.5, 0)) },
      uInk: { value: new THREE.Vector3(...color("--color-coal", "#141011").toArray()) },
      uCream: { value: new THREE.Vector3(0.969, 0.965, 0.933) },
      uRed: { value: new THREE.Vector3(...color("--color-red", "#c20913").toArray()) },
    };
    const material = new THREE.ShaderMaterial({ vertexShader: vertex, fragmentShader: fragment, uniforms });
    const geometry = new THREE.PlaneGeometry(2, 2);
    const scene = new THREE.Scene();
    scene.add(new THREE.Mesh(geometry, material));
    const camera = new THREE.Camera();

    let ready = false;
    const loader = new THREE.TextureLoader();
    const texture = loader.load(src, (tex) => {
      const img = tex.image as HTMLImageElement;
      uniforms.uImg.value.set(img.width, img.height);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.minFilter = THREE.LinearFilter;
      tex.generateMipmaps = false;
      uniforms.uTex.value = tex;
      ready = true;
      renderer.domElement.classList.remove("opacity-0");
      kick();
    });

    const resize = () => {
      const { width, height } = el.getBoundingClientRect();
      renderer.setSize(Math.max(1, width), Math.max(1, height), false);
      uniforms.uRes.value.set(Math.max(1, width) * renderer.getPixelRatio(), Math.max(1, height) * renderer.getPixelRatio());
    };
    resize();

    const mouse = { x: 0.5, y: 0.5, s: 0, tx: 0.5, ty: 0.5, ts: 0 };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = el.getBoundingClientRect();
      mouse.tx = (e.clientX - r.left) / r.width;
      mouse.ty = 1 - (e.clientY - r.top) / r.height;
      mouse.ts = e.clientY > r.top && e.clientY < r.bottom ? 1 : 0;
      kick();
    };
    const onLeave = () => { mouse.ts = 0; kick(); };

    let visible = true;
    let raf = 0;
    const start = performance.now();
    const frame = () => {
      raf = 0;
      if (!visible || !ready) return;
      mouse.x += (mouse.tx - mouse.x) * 0.12;
      mouse.y += (mouse.ty - mouse.y) * 0.12;
      mouse.s += (mouse.ts - mouse.s) * 0.08;
      uniforms.uMouse.value.set(mouse.x, mouse.y, mouse.s);
      // the head chases the pointer, every point chases the one ahead of it:
      // a short liquid tail that thins out behind the head
      const trail = uniforms.uTrail.value;
      for (let i = 0; i < trail.length; i++) {
        const lead = i === 0 ? { x: mouse.x, y: mouse.y } : trail[i - 1];
        const follow = i === 0 ? 0.35 : 0.42;
        trail[i].x += (lead.x - trail[i].x) * follow;
        trail[i].y += (lead.y - trail[i].y) * follow;
        trail[i].z = 0.115 * Math.pow(0.87, i);
      }
      uniforms.uProgress.value += (progress.current - uniforms.uProgress.value) * 0.1;
      uniforms.uTime.value = reduced ? 0 : (performance.now() - start) / 1000;
      renderer.render(scene, camera);
      if (!reduced) raf = requestAnimationFrame(frame);
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(frame); };

    const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) kick(); });
    io.observe(el);
    const ro = new ResizeObserver(() => { resize(); kick(); });
    ro.observe(el);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    const onScroll = () => kick();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", onScroll);
      texture.dispose();
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [src, progress]);

  return <div ref={host} className="absolute inset-0" />;
}
