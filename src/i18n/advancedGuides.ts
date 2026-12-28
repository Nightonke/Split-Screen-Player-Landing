import type { CatalogGuide } from "./guideCatalog";
import type { GuidePage, GuideImage } from "./guides";
import type rollout from "./guideRollout.json";
import { getGuideRelease, guideLabels } from "./guideReleases";
import { isGuideLocale, isGuideAvailable, type Locale } from "./locales";
import { layoutGuides } from "./advanced/layout";
import { comparisonGuides } from "./advanced/comparison";
import { exportGuides } from "./advanced/export";
import { studyGuides } from "./advanced/study";
import { pipGuides } from "./advanced/pip";
import { reviewGuides } from "./advanced/review";

type Slug = keyof typeof rollout;
type Copy = {
  title: string;
  keywords: [string, string, string];
  summary: string;
  answer: string;
  note: string;
  demo: string;
  demoLabel?: string;
  steps: [title: string, instruction: string, caption: string][];
  more: [heading: string, intro: string];
  tips: [title: string, description: string][];
  faq: [question: string, answer: string][];
  closing: [title: string, description: string];
};

export interface Walkthrough {
  slug: Slug;
  platform?: "ios" | "android";
  otherPlatformSlug?: Slug;
  topic: NonNullable<GuidePage["topic"]>;
  feature: GuidePage["relatedFeature"];
  useCase?: GuidePage["relatedUseCase"];
  related: GuidePage["slug"][];
  shots: string[];
  clip: string | Record<"en-US" | "zh-Hans", string>;
  "en-US": Copy;
  "zh-Hans": Copy;
}

const featured = [...layoutGuides, ...exportGuides, ...comparisonGuides];
const walkthroughs = [...featured, ...studyGuides, ...reviewGuides, ...pipGuides];

function screenshot(platform: "ios" | "android", file: string, caption: string): GuideImage {
  const src = `/images/guides/advanced/${platform}/en/` + file + ".webp";
  return { src, caption, alt: caption, width: platform === "android" ? 540 : 590, height: platform === "android" ? 1200 : 1280 };
}

export function getAdvancedGuides(locale: Locale): CatalogGuide[] {
  if (!isGuideLocale(locale)) return [];
  const labels = guideLabels[locale];
  const recording = locale === "zh-Hans" ? "zh-Hans" : "en-US";
  return walkthroughs.filter(item => isGuideAvailable(locale, item.slug)).map(item => {
    const copy = locale === "en-US" || locale === "zh-Hans"
      ? item[locale] : getGuideRelease(locale).walkthroughs[item.slug];
    const platform = item.platform ?? "ios";
    if (copy.steps.length !== item.shots.length) throw new Error("Guide screenshot mismatch: " + item.slug);
    const steps = copy.steps.map(([title, description, caption], index) => ({
      title, description, image: screenshot(platform, item.shots[index], caption),
    }));
    return {
      slug: item.slug, platform, eyebrow: platform === "android" ? "Android" : "iPhone / iPad", topic: item.topic,
      otherPlatformSlug: item.otherPlatformSlug, walkthrough: featured.includes(item) ? "featured" : "related",
      relatedFeature: item.feature, relatedUseCase: item.useCase, relatedSlugs: item.related,
      title: copy.title, seoTitle: copy.title + " | Split Screen Player",
      summary: copy.summary, metaDescription: copy.summary, keywords: copy.keywords,
      answer: copy.answer, heroImage: steps.at(-1)!.image, steps, tips: [],
      note: [copy.note, labels.note].filter(Boolean).join(" "),
      demo: {
        file: typeof item.clip === "string" ? item.clip : item.clip[recording],
        label: copy.demoLabel ?? labels.watch,
        description: copy.demo,
      },
      article: {
        featuresHeading: copy.more[0], featuresIntro: copy.more[1],
        features: copy.tips.map(([title, description]) => ({ title, description })),
        faq: copy.faq.map(([question, answer]) => ({ question, answer })),
        closingTitle: copy.closing[0], closingDescription: copy.closing[1],
      },
    };
  });
}
