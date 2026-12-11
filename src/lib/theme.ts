import * as THREE from "three";

/**
 * The canvas's view of the CSS theme. Every colour the WebGL engine draws
 * comes from the @theme tokens in src/app/globals.css, read once from the
 * document. No hex is repeated here or in a shader: change a token in CSS
 * and the canvas follows.
 *
 * Client-only (it reads the live document). Call it from effects / scene
 * setup, never at module scope of a server component.
 */

export type ThemeToken =
  | "coal" | "soot" | "ink" | "bone" | "paper"
  | "red" | "red-hover" | "char" | "flare"
  | "steel" | "rebar" | "oak";

const cache = new Map<ThemeToken, [number, number, number]>();

/** The token's sRGB channels, 0..1, exactly as CSS paints them. */
function channels(token: ThemeToken): [number, number, number] {
  const hit = cache.get(token);
  if (hit) return hit;
  const raw = getComputedStyle(document.documentElement).getPropertyValue(`--color-${token}`).trim();
  const match = /^#([0-9a-f]{6})$/i.exec(raw);
  if (!match) {
    // A missing token is a build mistake (globals.css must use `@theme static`).
    if (process.env.NODE_ENV !== "production") throw new Error(`theme: --color-${token} is "${raw}", expected #rrggbb`);
    return [0, 0, 0];
  }
  const n = parseInt(match[1], 16);
  const rgb: [number, number, number] = [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
  cache.set(token, rgb);
  return rgb;
}

/** 0xRRGGBB, for APIs that take a hex number (setClearColor, createSheet). */
export function themeHex(token: ThemeToken): number {
  const [r, g, b] = channels(token);
  return (Math.round(r * 255) << 16) | (Math.round(g * 255) << 8) | Math.round(b * 255);
}

/** "#rrggbb", for 2D canvas fillStyle and other CSS-string APIs. */
export function themeCss(token: ThemeToken): string {
  return `#${themeHex(token).toString(16).padStart(6, "0")}`;
}

/**
 * A THREE.Color for materials and lights. Three treats CSS/hex input as sRGB
 * and converts it to its linear working space, so lit materials match.
 */
export function themeColor(token: ThemeToken): THREE.Color {
  return new THREE.Color().setHex(themeHex(token), THREE.SRGBColorSpace);
}

/**
 * Raw sRGB channels as a Vector3, for screen-space shaders that write
 * gl_FragColor straight to the canvas (no tone mapping / colour management),
 * so the pixel matches the same token painted by CSS.
 */
export function themeSrgb(token: ThemeToken): THREE.Vector3 {
  const [r, g, b] = channels(token);
  return new THREE.Vector3(r, g, b);
}

/** Linear-light channels as a Vector3, for shaders that light or blend in linear space. */
export function themeLinear(token: ThemeToken): THREE.Vector3 {
  const c = themeColor(token);
  return new THREE.Vector3(c.r, c.g, c.b);
}
