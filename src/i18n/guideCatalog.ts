import { editGuide } from "./editorial/guides";
import { guideContent, guideSlugs, type GuidePage, type GuideImage } from "./guides";
import { getGuideEdition } from "./guideEditions";
import { getAdvancedGuides } from "./advancedGuides";
import { getWebGuides } from "./webGuides";
import { getWorkflowGuides } from "./workflowGuides";
import { getOverlayGuides } from "./overlayGuides";
import { getTutorialGuides } from "./tutorialGuides";
import { androidMultiVideoGuides } from "./localizedMultiVideoGuides";
import { getLanguageLinks, isGuideAvailable, isGuideLocale, isGuidePublished, type Locale } from "./locales";
import { getGuideKeywords } from "./guideKeywords";
import { getAuthoredMacGuides, macGuideSlugs } from "./macGuides";

export type CatalogGuide = GuidePage & { keywords: readonly string[]; walkthrough?: "featured" | "related" };

const translatedPages = import.meta.glob<CatalogGuide>("./guideTranslations/*/*.json", { eager: true, import: "default" });
import availability from "./guideAvailability.json";

function englishScreenshot(image: GuideImage | undefined): GuideImage | undefined {
  return image && { ...image, src: image.src.replace("/zh-Hans/", "/en/") };
}

function translatedGuide(locale: Locale, slug: string): CatalogGuide {
  const page = translatedPages[`./guideTranslations/${locale}/${slug}.json`];
  if (!page || page.slug !== slug || !page.keywords?.length) throw new Error(`Incomplete published guide: ${locale}/${slug}`);
  return page;
}

// Translation checks and exports still need to see paused English originals.
export function getGuideSources(locale: Locale): CatalogGuide[] {
  if (!isGuideLocale(locale)) {
    const slugs = (availability as Partial<Record<Locale, string | string[]>>)[locale];
    if (!slugs) return [];
    if (!Array.isArray(slugs)) throw new Error(`List completed guide slugs explicitly for ${locale}`);
    return slugs.map(slug => translatedGuide(locale, slug));
  }
  const pages = guideSlugs.map(slug => guideContent[locale].pages[slug]);
  pages.splice(1, 0, androidMultiVideoGuides[locale]);
  const allPages = [...pages, ...getWebGuides(locale), ...getWorkflowGuides(locale), ...getOverlayGuides(locale), ...getTutorialGuides(locale)];
  const catalog: CatalogGuide[] = [...new Map(allPages.map(page => [page.slug, page])).values()].filter(page => isGuideAvailable(locale, page.slug)).map(page => ({
    ...page,
    keywords: getGuideKeywords(page.slug, locale),
    heroImage: englishScreenshot(page.heroImage),
    steps: page.steps.map(step => ({ ...step, image: englishScreenshot(step.image) })),
  }));
  const mac = getAuthoredMacGuides(locale) ?? macGuideSlugs.map(slug => translatedGuide(locale, slug));
  catalog.splice(2, 0, ...mac);
  // Put introductions before detailed walkthroughs.
  catalog.splice(4, 0, ...getAdvancedGuides(locale));
  return catalog;
}

export function getGuides(locale: Locale): CatalogGuide[] {
  return getGuideSources(locale)
    .filter(page => isGuidePublished(locale, page.slug))
    .map(page => ({ ...page, ...editGuide(getGuideEdition(page, locale), locale) }));
}

export function getGuide(locale: Locale, slug: GuidePage["slug"]): GuidePage {
  const guide = getGuides(locale).find(page => page.slug === slug);
  if (!guide) throw new Error(`Guide not available: ${locale}/${slug}`);
  return guide;
}
export function getGuideLanguageLinks(locale: Locale, slug: GuidePage["slug"]) {
  return getLanguageLinks(locale, `guides/${slug}`);
}
