/** True when an optional string has visible content. */
export function present(value: string | null | undefined): value is string {
  return value !== null && value !== undefined && value !== "";
}

/** True when an optional list has at least one item. */
export function presentList<T>(value: T[] | null | undefined): value is T[] {
  return Array.isArray(value) && value.length > 0;
}

/** True when an optional env var or CLI flag is set to a non-empty value. */
export function presentEnv(value: string | undefined): value is string {
  return value !== undefined && value !== "";
}

const SITE_ORIGIN = "https://heyimfuaad.is-a.dev";

/** True when a href stays on this portfolio, including the production origin. */
export function isInternalHref(href: string): boolean {
  return href.startsWith("/") || href.startsWith(SITE_ORIGIN);
}

/** Prefer a same-origin path so local and production visits stay on this site. */
export function siteHref(href: string): string {
  if (href.startsWith(SITE_ORIGIN)) {
    const path = href.slice(SITE_ORIGIN.length);
    return path === "" ? "/" : path;
  }
  return href;
}
