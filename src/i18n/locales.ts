import publication from "./publication.json";
import guideRollout from "./guideRollout.json";
import type { generatedTranslations } from "./generatedTranslations";
import registry from "./localeRegistry.json";
import guideAvailability from "./guideAvailability.json";

export const defaultLocale = "en-US" as const;
export type Locale = keyof typeof registry;
export type GuideLocale = "en-US" | "zh-Hans" | "zh-Hant" | keyof typeof generatedTranslations;

// Translation sources may be retained even when an edition or route is offline.
const sourceLocales = Object.keys(registry) as Locale[];
export const locales = sourceLocales.filter(locale => Object.hasOwn(publication, locale));
const selected: Partial<Record<Locale, readonly string[]>> = publication;
const sharedPages = new Set(["", "privacy", "terms"]);

export function isPagePublished(locale: Locale, page = ""): boolean {
  const paths = selected[locale];
  if (!paths) return false;
  const key = page.split("#")[0].replace(/^\/+|\/+$/g, "");
  if (key.startsWith("guides/")) return isGuidePublished(locale, key.slice(7));
  return sharedPages.has(key) || paths.includes(key);
}

export const guideLocales = sourceLocales.filter(isGuideLocale);
export const localeMeta = registry;

export function isGuideLocale(locale: Locale): locale is GuideLocale {
  return registry[locale].legacyGuideSource;
}

export function isGuidePublished(locale: Locale, slug: string): boolean {
  return Boolean(selected[locale]?.includes(`guides/${slug}`)) && isGuideAvailable(locale, slug);
}

/** Check translation inventory independently from the current publication plan. */
export function isGuideAvailable(locale: Locale, slug: string): boolean {
  // New articles can launch in a subset of the full catalog languages.
  if (Object.hasOwn(guideRollout, slug)) return guideRollout[slug as keyof typeof guideRollout].includes(locale);
  const availability = (guideAvailability as Partial<Record<Locale, "all" | string[]>>)[locale];
  return availability === "all" || (Array.isArray(availability) && availability.includes(slug));
}

export const localeDetectionEntries = locales.flatMap((locale) =>
  localeMeta[locale].languagePrefixes.map((prefix) => [prefix, locale] as const),
).sort(([left], [right]) => right.length - left.length);

export const localizedPath = (locale: Locale, page = "") => {
  const [path, fragment] = page.split("#", 2);
  const cleanPage = path.replace(/^\/|\/$/g, "");
  const suffix = (cleanPage ? `${cleanPage}/` : "") + (fragment ? `#${fragment}` : "");
  return locale === defaultLocale ? `/${suffix}` : `/${locale}/${suffix}`;
};

export const getLanguageLinks = (activeLocale: Locale, page = "") =>
  locales
    .filter(locale => isPagePublished(locale, page))
    .map((locale) => ({
      locale,
      label: localeMeta[locale].label,
      href: localizedPath(locale, page),
      hrefLang: localeMeta[locale].hrefLang,
      isActive: locale === activeLocale,
    }));
