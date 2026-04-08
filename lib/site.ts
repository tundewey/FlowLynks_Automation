/**
 * Canonical site origin for metadata, sitemap, and robots.
 * Set NEXT_PUBLIC_SITE_URL in .env.local (e.g. http://localhost:3000) for local checks.
 * Set on the host (Vercel) to your real domain when live.
 */
export function getSiteUrl(): string {
  const env = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  const fallback = "https://www.flowlynks.com";
  return (env || fallback).replace(/\/+$/, "");
}

export function absoluteUrl(path: string): string {
  const origin = getSiteUrl();
  if (!path || path === "/") return `${origin}/`;
  const p = path.startsWith("/") ? path : `/${path}`;
  return `${origin}${p}`;
}
