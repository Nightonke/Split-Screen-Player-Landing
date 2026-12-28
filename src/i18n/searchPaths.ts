import publication from "./publication.json" with { type: "json" };

// Use the same allowlist in sitemap generation, robots tags and hreflang links.
// "/" denotes the language homepage. Navigation-only pages are not listed.
const paths = new Set(Object.entries(publication).flatMap(([locale, pages]) => {
  const prefix = locale === "en-US" ? "" : `/${locale}`;
  return pages.map(page => page === "/" ? `${prefix}/` : `${prefix}/${page}/`);
}));

export function isIndexablePath(pathname: string): boolean {
  return paths.has(pathname.endsWith("/") ? pathname : pathname + "/");
}
