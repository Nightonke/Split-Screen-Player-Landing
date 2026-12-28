import { readFile } from "node:fs/promises";
import assert from "node:assert/strict";

const readJSON = async name => JSON.parse(await readFile(`src/i18n/${name}.json`, "utf8"));
export const plan = await readJSON("publication");
export const registry = await readJSON("localeRegistry");
export const availability = await readJSON("guideAvailability");
export const rollout = await readJSON("guideRollout");
export const locales = Object.keys(registry).filter(locale => Object.hasOwn(plan, locale));
const shared = ["", "privacy", "terms"];
export const pages = locale => [...shared, ...plan[locale].filter(page => page !== "/")];
export const indexable = (locale, page) => plan[locale].includes(page || "/");
export const translations = page => locales.filter(locale => indexable(locale, page));
export const published = (locale, slug) => plan[locale].includes(`guides/${slug}`);
export const route = (locale, page = "") => `${locale === "en-US" ? "/" : `/${locale}/`}${page ? `${page}/` : ""}`;

assert(indexable("en-US", ""), "The site root must be available");
for (const locale of Object.keys(plan)) {
  assert(Object.hasOwn(registry, locale), `Unknown locale: ${locale}`);
  assert.equal(new Set(plan[locale]).size, plan[locale].length, `Duplicate search entry: ${locale}`);
  assert.equal(new Set(pages(locale)).size, pages(locale).length, `Duplicate page: ${locale}`);
  for (const page of plan[locale]) {
    assert(page === "/" || !page.startsWith("/") && !page.endsWith("/"), `Invalid relative path: ${page}`);
    if (!page.startsWith("guides/")) continue;
    const slug = page.slice(7);
    const ready = rollout[slug]?.includes(locale) ??
      (availability[locale] === "all" || availability[locale]?.includes(slug));
    assert(ready, `Missing translation: ${locale}/${page}`);
  }
}
