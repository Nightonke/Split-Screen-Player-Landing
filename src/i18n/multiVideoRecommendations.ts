import translations from "./multiVideoRecommendationsCopy.json";
import type { CatalogGuide } from "./guideCatalog";
import type { GuidePage } from "./guides";
import type { GuideLocale as Locale } from "./locales";

type RecommendationId = keyof typeof translations["en-US"]["descriptions"];
type RecommendationCopy = {
  title: string;
  toc: string;
  descriptions: Record<RecommendationId, string>;
};
const copy: Record<Locale, RecommendationCopy> = translations;
const topics = {
  audio: "listen-to-one-video-at-a-time-iphone-ipad",
  sync: "sync-videos-different-start-times",
  export: "export-split-screen-video",
  resize: "resize-rearrange-split-screen-videos-iphone-ipad",
  web: "watch-video-and-browse-web-iphone-ipad",
} as const satisfies Partial<Record<RecommendationId, GuidePage["slug"]>>;

export function getMultiVideoRecommendations(locale: Locale, pages: CatalogGuide[], platform: "ios" | "android") {
  const localized = copy[locale];
  // An Android page can remain live after its iOS counterpart is withdrawn.
  const find = (id: keyof typeof topics) => pages.find(candidate =>
    (candidate.platform ?? "ios") === platform &&
    (platform === "ios" ? candidate.slug : candidate.otherPlatformSlug) === topics[id]);
  const items = (["audio", "sync", "export"] as const).flatMap(id => {
    const page = find(id);
    return page ? [{ page, description: localized.descriptions[id] }] : [];
  });
  if (!items.length) return null;
  const featureTopics = { 1: "resize", 2: "web", 4: "sync" } as const;
  const featureLinks = Object.fromEntries(Object.entries(featureTopics).flatMap(([index, id]) => {
    const page = find(id);
    return page ? [[index, { label: page.title, path: `guides/${page.slug}` }] as const] : [];
  }));
  return { title: localized.title, toc: localized.toc, items, featureLinks };
}
