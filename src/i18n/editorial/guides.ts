import { getEdition } from "../featureDemos";
import type { GuidePage } from "../guides";
import type { Locale } from "../locales";
import { mobile } from "./mobile";
import { mobileDetails } from "./mobileDetails";
import { tasks } from "./tasks";

// Apply reviewed copy after the release-specific additions. Keep the source
// snapshots intact for translation checks and retain image credits and anchors.
export function editGuide(guide: GuidePage, locale: Locale): GuidePage {
  const article = guide.article;
  if (!article) return guide;
  const ios = guide.slug === "play-multiple-videos-iphone-ipad";
  const android = guide.slug === "play-multiple-videos-android";
  const platform = android ? "android" : "ios";
  const intro = ios || android ? mobile[locale]?.[platform] : undefined;
  const help = intro && mobileDetails[locale];
  const task = tasks[locale]?.[guide.slug];
  const copy = intro ?? task;
  if (!copy) return guide;
  const instructions = intro
    ? [intro.layout, intro.open, intro.controls, intro.grid, intro.save]
    : task!.steps;
  if (instructions.length !== guide.steps.length) throw new Error("Check screenshots for " + locale + "/" + guide.slug);
  const steps = guide.steps.map((step, i) => {
    let detail = task?.details?.[i+1] ?? step.detail;
    if (intro) {
      detail = i === 1 ? help?.replace : i === 4 ? getEdition(locale).bookmarks[platform] : undefined;
    } else if (guide.slug.startsWith("browse-two-websites-")) {
      const device = guide.platform === "android" ? "android" : "ios";
      detail = i === 3 ? [detail, getEdition(locale).bookmarks[device]].filter(Boolean).join(" ") : undefined;
    }
    const image = step.image && task?.captions ? { ...step.image, caption: task.captions[i] } : step.image;
    return { ...step, image, title: task?.titles?.[i] ?? step.title, description: instructions[i], detail };
  });
  const faq = task?.faq?.map(([question, answer]) => ({ question, answer })) ?? [...article.faq];
  if (intro && locale === "ja") {
    faq[0] = { ...faq[0], answer: ios
      ? "はい。上下または左右の2分割を選びます。枠ごとに動画を1本ずつ開くと、音量や再生位置を個別に調整できます。"
      : "はい。2段の配置で、上と下に1本ずつ動画を追加します。片方を止めても、もう片方は再生を続けられます。" };
  }
  const features = task?.features?.map(([title, description]) => ({ title, description })) ?? [...article.features];
  if (help) {
    const pip = help[platform];
    if (!pip || features.length !== 5) throw new Error("Check mobile topics for " + locale + "/" + guide.slug);
    // Keep the topic order used by multiVideoRecommendations.
    features[1] = { title: help.layout[0], description: help.layout[1] };
    features[2] = { title: help.reference[0], description: help.reference[1] };
    features[4] = { title: pip[0], description: pip[1] };
    if (locale === "zh-Hant") {
      features[0] = { title: "需要幾格就開幾格", description: "144 種預設版面最多能放 36 段影片。先放兩段，再逐一加入其他角度。播放不順時，請減少同時播放的影片數量或改用解析度較低的檔案。" };
      features[3] = { title: "有些影片打不開怎麼辦？", description: "先用一段手機拍攝的影片試播，再開啟要看的 MP4、MOV、MKV 或 WebM 檔案。即使副檔名相同，錄影使用的影音編碼也可能不同。" };
      const titles = ["選擇兩格版面", "每格開啟一段影片", "分開調整聲音和進度", "橫拿裝置，換成四宮格", "加入第四段影片並儲存版面"];
      const captions = ["圖中框出的是上下三格的版面。看兩段影片時，選上下兩格即可。", "可從「相冊影片」或「檔案」選取影片。", "每格都有自己的音量、速度和播放控制。", "四宮格縮圖右側的細條表示工具列的位置。", "四段影片分別在四個格子裡播放。"];
      steps.forEach((step, i) => {
        step.title = titles[i];
        if (step.image) step.image = { ...step.image, caption: captions[i] };
      });
      if (ios) {
        faq[0] = { question: "可以在 iPhone 上同時看兩段影片嗎？", answer: "可以。選上下或左右兩格的版面，各開啟一段影片。點其中一格的畫面就能單獨暫停。" };
        faq[1] = { question: "在 iPad 上怎麼看四個角度？", answer: "橫拿 iPad，選兩列兩欄的版面。把每段錄影放進不同的格子，就能一次看到四個角度。" };
        faq[2] = { question: "這樣會把兩段影片合成一個檔案嗎？", answer: "原始檔會分開保留。如果要分享兩個畫面一起播放的影片，請使用分割畫面匯出功能。" };
      } else {
        faq.splice(0, faq.length,
          { question: "需要開啟 Android 系統的分割畫面嗎？", answer: "不用。在播放器裡選兩格，分別開啟一段影片即可。" },
          { question: "Android 平板也能用嗎？", answer: "可以。用平板橫向播放時，選四宮格就能同時看四個角度。" },
          { question: "為什麼兩段影片會輪流播放？", answer: "兩段影片可能都加進了同一格的播放清單。點空格裡的「＋」，再開啟第二段。" },
          { question: "「收藏」和「保存當前分屏」有什麼差別？", answer: "「收藏」會記住版面和內容，方便下次開啟。「保存當前分屏」會擷取當下的畫面，讓你從 Android 分享選單傳送 PNG 圖片。" },
          { question: "哪些功能需要會員資格？", answer: "基本播放和部分版面可以免費使用。套用自訂或標有 VIP 的版面需要會員資格。儲存和還原收藏都需要 Premium。" });
      }
    }
  }
  return {
    ...guide, note: task?.note ?? guide.note, answer: copy.answer, summary: copy.summary, metaDescription: copy.summary, steps,
    article: {
      ...article, featuresHeading: copy.more, featuresIntro: copy.tip, faq,
      features,
    },
  };
}
