import { localizeCore } from "./coreTranslation";
import { getGuideRelease } from "./guideReleases";
import { isGuideLocale, type Locale } from "./locales";

export interface FeatureDemo {
  summary: string;
  detailTitle: string;
  detailIntro: string;
  bullets: Array<[string, string]>;
  clips: Array<{ file: string; label: string; description: string }>;
  note: string;
  features: string[];
}

type DemoKey = "multi-video-player" | "video-sync-comparison" | "split-screen-export";
export type Edition = {
  demos: Record<DemoKey, FeatureDemo>;
  sports: string;
  bookmarks: { ios: string; android: string };
  pip: { question: string; answer: string };
  exportAnswer: string;
  pipColumn: string;
  pipCapacity: string;
  controls: { title: string; note: string; bookmark: string; save: string; export: string };
};

const en: Edition = {
  demos: {
    "multi-video-player": {
      summary: "Play up to 36 videos together. On iPhone and iPad, arrange clips by hand with Free Split or let Magazine Split fill each space automatically.",
      detailTitle: "Arrange clips by hand or let them flow.",
      detailIntro: "Open the layout picker and choose how you want to watch. Keep a reference clip in one spot, or let a whole collection play through without interrupting the other videos.",
      bullets: [
        ["Free Split", "Drag and resize each video, or tap Auto Arrange. Save the result as a bookmark."],
        ["Magazine Split", "When one clip ends, the next takes its place. Change the layout or lock it in place."],
      ],
      clips: [
        { file: "free-split", label: "Free Split", description: "Drag and resize videos on the same canvas." },
        { file: "magazine-split", label: "Magazine Split", description: "Watch new clips fill the spaces as videos finish." },
      ],
      note: "Free Split and Magazine Split require VIP on iPhone and iPad.",
      features: ["Free Split", "Magazine Split"],
    },
    "video-sync-comparison": {
      summary: "Sync recordings frame by frame. On iPhone and iPad, use Pose Compare to track joint angles and draw on the replay with Video Annotations.",
      detailTitle: "See where two swings diverge.",
      detailIntro: "Choose two local videos and line them up by motion or by hand. Follow a joint through the swing and export a review video or the joint data.",
      bullets: [
        ["Pose Compare", "Overlay a skeleton on each recording and compare joint angles on a graph as you play."],
        ["Video Annotations", "Draw arrows and lines, measure angles or distances, and include annotations in the exported video."],
      ],
      clips: [
        { file: "pose-compare", label: "Pose Compare", description: "Two golfers move beside live joint-angle graphs." },
        { file: "annotations", label: "Annotations", description: "Mark two angles on a basketball shot." },
      ],
      note: "Try Pose Compare free with three different video pairs. Reusing a pair costs no extra credit. Basic drawing is free. Measuring and exporting annotations require VIP.",
      features: ["Body pose tracking", "Joint-angle comparison", "Video annotations"],
    },
    "split-screen-export": {
      summary: "Export a split-screen video on iPhone, iPad or Android. On iPhone and iPad, you can also export entire playlists, mix audio or turn photos into video.",
      detailTitle: "One timeline for every window.",
      detailIntro: "Open two or more local clips as a playlist in a window. In Export Range, choose Full playlist. Use the menu at the top right to switch between Split-Screen Video and Audio Mix.",
      bullets: [
        ["Full playlist", "Windows play together. Inside each one, clips play in order from the first item."],
        ["Audio Mix", "Preview music and video soundtracks together, balance the levels and save a single audio file."],
        ["Photos to video", "Turn a single photo, a photo grid or a slideshow into a video."],
      ],
      clips: [
        { file: "export-en", label: "Video & audio", description: "Select Full playlist, then switch to Export Audio Mix." },
      ],
      note: "Use local media that supports export. Split-screen export is unavailable on Mac.",
      features: ["Full playlist export", "Audio mix export", "Photo grid and slideshow video export"],
    },
  },
  sports: "Sync two swings. On iPhone and iPad, compare joint angles and mark up the replay.",
  bookmarks: {
    ios: "On iPhone and iPad, saving and managing bookmarks is free. Restoring a workspace requires VIP.",
    android: "On Android, both saving and restoring bookmarks require Premium.",
  },
  pip: {
    question: "Can I keep watching in Picture in Picture?",
    answer: "On iPhone and iPad, the floating window shows one compatible video from Photos or Files and can continue through its playlist. Web videos, live streams and clip playback are excluded. On a supported device running Android 8.0 or later, grant PiP permission to watch a single video. You can also float the whole standard layout when it contains only videos and empty panes.",
  },
  exportAnswer: "iPhone, iPad and Android can export a split-screen video. On iPhone and iPad, you can also export full playlists, mix tracks into one audio file or turn a photo grid or slideshow into a video. Split-screen export is unavailable on Mac.",
  pipColumn: "System PiP alone",
  pipCapacity: "Depends on the app",
  controls: {
    title: "Common bottom toolbar buttons",
    note: "The access column describes iPhone and iPad controls. Available buttons and membership requirements vary by platform.",
    save: "Save the current layout, media and playback positions.",
    bookmark: "Browse and organize saved layouts. Restoring one requires VIP.",
    export: "Open export settings for split-screen video or an audio mix. Some options require VIP.",
  },
};

const zh: Edition = {
  demos: {
    "multi-video-player": {
      summary: "最多同时播放 36 个视频。用 iPhone 或 iPad 时，可以在「自由分屏」中拖动、缩放画面，也可以让「杂志分屏」自动补位。",
      detailTitle: "自己摆放，或让视频自动补位",
      detailIntro: "打开布局选择器，选一种适合你的观看方式。想把参考视频留在固定位置，可以手动摆放。想连续看完整组视频，可以让画面自动排列。",
      bullets: [
        ["自由分屏", "拖动把手移动、缩放视频，也可以一键自动排列，再把排好的画面存为收藏。"],
        ["杂志分屏", "一路播完，下一条视频自动补位，其他画面继续播放。你可以随时切换或锁定布局。"],
      ],
      clips: [
        { file: "free-split", label: "自由分屏", description: "在同一块画布上移动视频，拖动边角调整大小。" },
        { file: "magazine-split", label: "杂志分屏", description: "视频播完后，下一条自动补位。" },
      ],
      note: "iPhone 和 iPad 上的自由分屏、杂志分屏均需 VIP。",
      features: ["自由分屏", "杂志分屏"],
    },
    "video-sync-comparison": {
      summary: "用同步点对齐两段录像，逐帧对比同一个动作。iPhone 和 iPad 还可显示人物骨架、对比关节角度，并把标注一起导出。",
      detailTitle: "两次挥杆，差别从哪一帧开始？",
      detailIntro: "选两个本地视频，按动作同步或手动对齐。跟着曲线看肘部角度如何变化，再导出复盘视频或关节数据。",
      bullets: [
        ["动作对比", "在两段视频上分别显示人物骨架，边播放边对比关节角度和变化曲线。"],
        ["视频标注", "画箭头、画线，测量角度和距离，还能把标注一起导出到视频里。"],
      ],
      clips: [
        { file: "pose-compare", label: "动作对比", description: "两次挥杆的骨架与关节角度曲线同步变化。" },
        { file: "annotations", label: "视频标注", description: "在投篮画面上标出两个角度。" },
      ],
      note: "动作对比可免费分析 3 组不同的视频，重复对比同一组不扣额度。基础绘制免费，测量和导出标注需要 VIP。",
      features: ["人物骨架", "关节角度对比", "视频标注"],
    },
    "split-screen-export": {
      summary: "在 iPhone、iPad 或安卓上把分屏画面合成一个视频。iPhone 和 iPad 还支持导出完整播放列表、混合音频，以及把图片做成视频。",
      detailTitle: "同时导出，每个窗口按自己的顺序续播",
      detailIntro: "在一个窗口里把多个本地视频加入播放列表。打开导出页，在「导出范围」选择「完整播放列表」，再用右上角菜单切换「分屏视频」和「混合音频」。",
      bullets: [
        ["完整播放列表", "各窗口同时播放，每个窗口内的视频从第一条开始，按列表顺序接续。"],
        ["混合音频", "一起试听多个窗口的音乐和视频原声，调整音量，混合成一个音频文件。"],
        ["图片转视频", "把单张图片、图片网格或幻灯片导出成视频。"],
      ],
      clips: [
        { file: "export-zh", label: "视频与音频", description: "选择完整播放列表，再切换到导出混合音频。" },
      ],
      note: "请使用支持导出的本地素材。Mac 版暂不支持分屏导出。",
      features: ["完整播放列表导出", "混合音频导出", "图片网格和幻灯片转视频"],
    },
  },
  sports: "同步回看两次挥杆。用 iPhone 或 iPad 对比关节角度，在回放中标出动作细节。",
  bookmarks: {
    ios: "iPhone 和 iPad 可以免费保存和管理收藏，一键恢复工作区需要 VIP。",
    android: "安卓保存和恢复书签均需高级会员。",
  },
  pip: {
    question: "切到其他 App 后，画中画能继续看几路视频？",
    answer: "iPhone 和 iPad 一次显示一路支持画中画的相册或本地文件视频，可按播放列表续播。网页视频、直播和片段播放不适用。支持画中画的安卓 8.0 及以上设备开启系统权限后，可以单独看一路视频。如果普通分屏里只有视频和空格，还可以把整个分屏放进小窗。",
  },
  exportAnswer: "iPhone、iPad 和安卓都能导出分屏视频。iPhone 和 iPad 还支持导出完整播放列表、单独保存混合音频，以及把图片网格或幻灯片导出为视频。Mac 版暂不支持分屏导出。",
  pipColumn: "仅用系统画中画",
  pipCapacity: "视应用而定",
  controls: {
    title: "常用底部按键",
    note: "表中权限适用于 iPhone 和 iPad。不同平台提供的按键和会员权益有所不同。",
    save: "保存当前布局、素材和播放位置。",
    bookmark: "免费查看和管理收藏，一键恢复工作区需 VIP。",
    export: "打开分屏视频或混合音频的导出设置，部分选项需 VIP。",
  },
};

export function getEdition(locale: Locale): Edition {
  if (!isGuideLocale(locale)) return localizeCore(en, locale);
  return locale === "en-US" ? en : locale === "zh-Hans" ? zh : getGuideRelease(locale).edition;
}

export function getDemo(edition: Edition, slug: string) {
  const key = slug === "sports-motion-analysis" ? "video-sync-comparison" : slug;
  if (key === "multi-video-player" || key === "video-sync-comparison" || key === "split-screen-export") {
    return edition.demos[key];
  }
}
