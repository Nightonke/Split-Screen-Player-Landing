import type { Locale } from "./locales";

const authoredPages = {
  "en-US": {
    spaceKey: "Spacebar",
    title: "Play multiple videos on your Mac",
    intro: "Open different camera angles, takes, or lessons in one window. Control each video separately or play them all together.",
    requirements: "macOS 12 or later · Free with in-app purchases",
    heroAlt: "Four videos in a two-by-two Mac window with the playback toolbar above them.",
    setup: "Open your first two videos",
    syncTitle: "Compare the same moment in two recordings",
    syncBody: "Pause each clip where the club meets the ball. Set a Sync Point in each video, then play the pair together. The impact stays aligned even when the recordings start at different times. Sync Point requires VIP.",
    syncGuide: "Follow the frame-by-frame guide",
    syncCaption: "Two golf swings aligned at impact in the Mac player.",
    keysTitle: "Control the selected video or the whole window",
    keys: ["Select a pane", "Play or pause the selected video", "Step back or forward one frame", "Play or pause all videos"],
    layoutTitle: "Choose the layout for your footage",
    layoutBody: "Start with two clips side by side. For more angles, choose from 67 desktop layouts or make your own. A window can hold up to 36 videos. Smooth playback depends on your Mac and the files you open.",
    mixedTitle: "Keep a reference beside the video",
    mixedBody: "Leave a lesson playing while you scroll its notes in the next pane. Videos, images, PDFs, and web pages can share a window.",
    mixedAlt: "A web page open beside two playing videos in Split Screen Player on Mac.",
    saveTitle: "Pick up where you left off",
    saveBody: "Save a layout, its sources, and playback positions as a bookmark. Give it a name so you can reopen the same comparison later.",
    saveAlt: "The bookmarks panel lists saved video, web, and comparison workspaces.",
    hubTitle: "Guides for Mac, iPhone, iPad, and Android",
    faq: [
      { question: "Does my iPhone or iPad VIP purchase work on Mac?", answer: "Yes. Sign in to the Mac App Store with the same Apple Account you used to buy VIP. Open the membership screen in the Mac app and choose Restore Purchases." },
      { question: "Can I save my workspace for free?", answer: "Saving a bookmark is free. Reopening the saved workspace with one click requires VIP." },
      { question: "Can the Mac app export the split screen as one video?", answer: "The Mac edition supports live playback and comparison. Split-screen video export is available on iPhone, iPad, and Android." },
    ],
  },
  "zh-Hans": {
    spaceKey: "空格",
    title: "在 Mac 上同时播放多个视频",
    intro: "把不同机位、不同版本或教学视频放进同一个窗口。每路可以单独控制，也可以一起播放和暂停。",
    requirements: "macOS 12 或更高版本 · 免费下载，含 App 内购买",
    heroAlt: "Mac 播放窗口以四宫格显示四个视频，顶部是播放工具栏。",
    setup: "跟着教程打开两个视频",
    syncTitle: "把两个机位对齐到击球的一瞬间",
    syncBody: "分别把两段视频停在球杆碰到球的一帧，设好同步点，再一起播放。即使两个机位开拍时间不同，也能从同一个动作开始比较。同步点需要 VIP。",
    syncGuide: "查看同步与逐帧对比教程",
    syncCaption: "Mac 播放器中，两段挥杆视频按击球时刻对齐。",
    keysTitle: "用键盘控制当前视频，或让全部视频一起暂停",
    keys: ["选中一个分屏", "播放或暂停当前视频", "后退或前进一帧", "一起播放或暂停全部视频"],
    layoutTitle: "按机位数量选择布局",
    layoutBody: "两个机位可以左右并排。需要看更多角度时，可以从 67 种桌面预设中选择，也可以自定义布局。一个窗口最多可放 36 个视频，流畅度取决于 Mac 性能和视频规格。",
    mixedTitle: "一边看课程，一边翻讲义",
    mixedBody: "让视频在一格继续播放，在另一格滚动网页或 PDF。图片、参考片和课程资料都可以放进同一个窗口。",
    mixedAlt: "Mac 工作区左边是网页，右边并排显示两段视频。",
    saveTitle: "下次打开，继续上次的对比",
    saveBody: "把布局、素材和播放位置一起加入收藏，再给这组素材起个名字。下次复盘时，就能从收藏中找到同一个工作区。",
    saveAlt: "收藏面板中列出了已保存的视频、网页和动作对比工作区。",
    hubTitle: "Mac、iPhone、iPad 和安卓使用教程",
    faq: [
      { question: "iPhone 或 iPad 上购买的 VIP，可以在 Mac 上用吗？", answer: "可以。在 Mac App Store 登录购买 VIP 时使用的同一 Apple 账户，打开 Mac 版会员页面，选择「恢复购买」。" },
      { question: "保存和恢复工作区，哪些需要 VIP？", answer: "添加收藏可以免费使用。一键恢复收藏中的工作区需要 VIP。" },
      { question: "Mac 版能把分屏画面导出成一个视频吗？", answer: "Mac 版支持实时播放和对比。将多路画面合成为一个视频的导出功能目前适用于 iPhone、iPad 和安卓。" },
    ],
  },
  "zh-Hant": {
    spaceKey: "空白鍵",
    title: "在 Mac 上同時播放多部影片",
    intro: "把不同機位、剪輯版本或教學影片放進同一個視窗。每部影片都能單獨控制，也能一起播放和暫停。",
    requirements: "需要 macOS 12 或以上版本 · 免費下載，提供 App 內購買",
    heroAlt: "Mac 視窗以四宮格顯示四部影片，上方是播放工具列。",
    setup: "跟著教學開啟兩部影片",
    syncTitle: "把兩個機位對齊到擊球的瞬間",
    syncBody: "分別將兩部影片停在球桿碰到球的那一格，設好同步點，再一起播放。即使兩個機位開始錄影的時間不同，也能從同一個動作開始比較。同步點需要 VIP。",
    syncGuide: "查看同步與逐格比較教學",
    syncCaption: "兩段揮桿影片在 Mac 播放器中以擊球瞬間對齊。",
    keysTitle: "用鍵盤控制目前的影片，或讓全部影片一起暫停",
    keys: ["選取分割畫面", "播放或暫停目前的影片", "往前或往後移動一格", "一起播放或暫停所有影片"],
    layoutTitle: "依機位數量挑選版面",
    layoutBody: "兩個機位可以左右並排。需要看更多角度時，可以選用 67 種桌面預設版面，也可以自行編排。一個視窗最多可放 36 部影片，播放流暢度取決於 Mac 效能與影片規格。",
    mixedTitle: "一邊看課程，一邊翻講義",
    mixedBody: "讓影片在一格繼續播放，在另一格捲動網頁或 PDF。圖片、參考影片和課程資料都能放進同一個視窗。",
    mixedAlt: "Mac 工作區左側是網頁，右側同時顯示兩部影片。",
    saveTitle: "下次開啟，繼續上次的比較",
    saveBody: "將版面、素材和播放位置一起加入收藏，再為這組素材命名。下次檢視時，就能從收藏中找到同一個工作區。",
    saveAlt: "收藏面板列出已儲存的影片、網頁和動作比較工作區。",
    hubTitle: "Mac、iPhone、iPad 與 Android 使用教學",
    faq: [
      { question: "在 iPhone 或 iPad 購買的 VIP，也能在 Mac 上使用嗎？", answer: "可以。在 Mac App Store 登入購買 VIP 時使用的同一個 Apple 帳號，開啟 Mac 版的會員頁面，選擇「恢復購買」。" },
      { question: "儲存和還原工作區，哪些操作需要 VIP？", answer: "加入收藏可免費使用。一鍵還原收藏中的工作區需要 VIP。" },
      { question: "Mac 版能將分割畫面匯出成一部影片嗎？", answer: "Mac 版支援即時播放與比較。將多個畫面合成一部影片的匯出功能目前適用於 iPhone、iPad 和 Android。" },
    ],
  },
};

type MacPageCopy = (typeof authoredPages)["en-US"];
const pages: Partial<Record<Locale, MacPageCopy>> = authoredPages;
const translations = import.meta.glob<MacPageCopy>("./macTranslations/*.json", { eager: true, import: "default" });

export function getMacPageCopy(locale: Locale): MacPageCopy {
  const page = pages[locale] ?? translations[`./macTranslations/${locale}.json`];
  if (!page) throw new Error(`Missing Mac overview: ${locale}`);
  return page;
}
