import type { GuidePage } from "./guides";
import { getGuideRelease } from "./guideReleases";
import { isGuideLocale, isGuidePublished, type Locale } from "./locales";
import { getGuideAddition } from "./guideAdditions";
import { getEdition } from "./featureDemos";
import { platformCopy } from "./platform";

// Edition-specific guidance accompanies the existing illustrated walkthroughs.
// Keep platform access rules out of shared iOS/Android screenshot captions.
const updates = {
  "en-US": {
    pricingQuestion: "Is Split Screen Player free?",
    basic: "Basic playback and some layouts are free. Using custom layouts or layouts marked VIP requires a membership.",
    layout: "Move videos without a grid",
    layoutText: "To place a video anywhere, open Free Split from the layout picker. Resize it with the corner handle or use Auto Arrange. For a continuous stream of clips, choose Magazine Split. Both modes require VIP.",
    export: "Export every item in a playlist",
    exportText: "With multiple local clips in a window, choose Full playlist in Export Range. Each window plays its items in order. To save only the sound, open the top-right menu and choose Audio Mix.",
    replay: "Compare joint angles",
    replayText: "In Pose Compare, align two local videos and follow each joint on the graph. Basic drawing is free. Measuring angles and exporting annotations require VIP.",
    link: "Read the related guide",
  },
  "zh-Hans": {
    pricingQuestion: "这些功能需要会员吗？",
    basic: "基础播放和部分预设布局免费。使用自定义布局或标有 VIP 的布局需要会员。",
    layout: "不受网格限制，自由摆放视频",
    layoutText: "在布局选择器打开「自由分屏」，拖动把手移动视频、调整大小，或选择「自动排列」。想让下一条自动补位，可以选「杂志分屏」。两种模式均需 VIP。",
    export: "导出完整播放列表",
    exportText: "当一个窗口有多个本地视频时，在「导出范围」选择「完整播放列表」，每个窗口就会按顺序续播。只想保存声音时，在右上角菜单选择「混合音频」。",
    replay: "对比关节角度",
    replayText: "用「动作对比」对齐两段本地视频，跟着曲线查看关节角度变化。基础绘制免费，测量角度和导出标注需要 VIP。",
    link: "查看相关教程",
  },
};

export type GuideUpdates = typeof updates["en-US"];

export function getGuideEdition(guide: GuidePage, locale: Locale): GuidePage {
  const iosIntro = guide.slug === "play-multiple-videos-iphone-ipad";
  if (!isGuideLocale(locale)) {
    if (!iosIntro || !guide.article) return guide;
    // In the translated introductory template, the final FAQ covers the free tier.
    const { faq } = guide.article;
    const answer = `${platformCopy[locale].paid} ${getEdition(locale).bookmarks.ios}`;
    return { ...guide, article: { ...guide.article, faq: [...faq.slice(0, -1), { ...faq[faq.length - 1], answer }] } };
  }
  const extra = getGuideAddition(locale, guide.slug);
  if (guide.slug === "multi-camera-review-ipad" && extra) {
    return {
      ...guide,
      tips: [...guide.tips, ...extra.sections.map(([title, description]) => ({ title, description }))],
      relatedSlugs: ["maximize-one-video-and-return-iphone-ipad", "loop-video-clips-iphone-ipad", "live-camera-and-video-iphone-ipad"],
    };
  }
  if (!guide.article || guide.platform !== "ios") return guide;
  const copy = locale === "en-US" || locale === "zh-Hans" ? updates[locale] : getGuideRelease(locale).updates;
  const article = { ...guide.article };
  const page = { ...guide, article, demo: extra?.demo ?? guide.demo };
  const addGuide = (title: string, description: string, slug: GuidePage["slug"]) => {
    const link = isGuidePublished(locale, slug) ? { label: copy.link, path: `guides/${slug}` } : undefined;
    article.features = [...article.features, { title, description, link }];
  };
  if (extra?.heading) [article.featuresHeading, article.featuresIntro] = extra.heading;
  for (const [title, description, slug] of extra?.sections ?? []) {
    if (slug) addGuide(title, description, slug);
    else article.features = [...article.features, { title, description }];
  }
  switch (guide.slug) {
    case "play-multiple-videos-iphone-ipad":
      article.faq = article.faq.map(item => item.question === copy.pricingQuestion
        ? { ...item, answer: `${copy.basic} ${getEdition(locale).bookmarks.ios}` } : item);
      break;
    case "auto-arrange-portrait-landscape-videos-iphone-ipad":
      page.relatedSlugs = ["magazine-split-iphone-ipad", ...(page.relatedSlugs ?? [])];
      break;
    case "switch-multiple-video-playlists-iphone-ipad":
      page.relatedSlugs = ["export-full-playlists-iphone-ipad", ...(page.relatedSlugs ?? [])];
      break;
    case "video-pdf-web-multitasking":
      page.relatedSlugs = ["bilingual-subtitles-iphone-ipad", "picture-in-picture-iphone-ipad", ...(page.relatedSlugs ?? [])];
      break;
    case "save-video-checkpoints-iphone-ipad":
      page.relatedSlugs = ["loop-video-clips-iphone-ipad", "export-smart-segments-iphone-ipad", ...(page.relatedSlugs ?? [])];
      break;
    case "listen-to-one-video-at-a-time-iphone-ipad":
      page.relatedSlugs = ["export-audio-mix-iphone-ipad", ...(page.relatedSlugs ?? [])];
      break;
    case "resize-rearrange-split-screen-videos-iphone-ipad":
      addGuide(copy.layout, copy.layoutText, "free-split-iphone-ipad");
      break;
    case "export-split-screen-video":
      addGuide(copy.export, copy.exportText, "export-full-playlists-iphone-ipad");
      break;
    case "compare-sports-videos-frame-by-frame":
      page.relatedSlugs = ["annotate-measure-video-iphone-ipad", ...(page.relatedSlugs ?? [])];
      addGuide(copy.replay, copy.replayText, "compare-body-poses-iphone-ipad");
      break;
  }
  return page;
}
