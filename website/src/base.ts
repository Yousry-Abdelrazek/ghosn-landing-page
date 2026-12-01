/** Optional sub-path prefix for hosts that serve the site below a domain root
 * (e.g. GitHub Pages at /ghosn-landing-page/). Set at build time with
 * NEXT_PUBLIC_BASE_PATH; empty when the site is served from a domain root. */
export const BASE_PATH = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/+$/, "");

/** Prefix an absolute site path with the base path. No-op for #anchors and
 * full URLs, and when no base path is set (local dev, custom domain). */
export function withBase(p: string): string {
  if (!BASE_PATH || !p.startsWith("/")) return p;
  return `${BASE_PATH}${p}`;
}
