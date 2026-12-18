import type { GuidePage } from "./guides";
import { getGuideRelease } from "./guideReleases";
import { isGuideLocale, type Locale } from "./locales";

type Section = [title: string, description: string, related?: GuidePage["slug"]];
export type Addition = {
  searchTerms: string;
  heading?: [title: string, intro: string];
  sections: Section[];
  demo?: GuidePage["demo"];
};

const focus: Record<"en-US" | "zh-Hans", Section> = {
  "zh-Hans": ["保留小画面，随时切换主机位", "从工具栏打开「主次播放」（Focus Playback），滑动小画面列表，点一个机位把它换到主画面。再点工具栏的主次播放按钮，打开「声音跟随主画面」，切换机位时声音也会跟着换。两段视频可免费体验，更多路需要 VIP。"],
  "en-US": ["Switch the main angle while keeping the others visible", "Open Focus Playback on the toolbar. Scroll the strip and tap a smaller video to make it the main view. Tap Focus Playback again and enable Audio follows main video to switch sound with the picture. Try two videos free. More than two requires VIP."],
};

const additions = {
  "zh-Hans": {
    "export-split-screen-video": {
      searchTerms: "图片转视频 单张照片 图片网格 幻灯片导出",
      sections: [
        ["用一张照片或图片网格做视频", "在一个窗口打开照片。保留一张可做静态参考图，也可以在「每页图片数量」（Images per Page）中选网格，让多张照片同页出现。停在要导出的页面，打开「导出分屏视频」，检查画布预览和导出时长。"],
        ["让照片在成片里轮播", "在图片窗口启动幻灯片，先设置每张停留多久、按什么顺序播放。保持轮播运行再打开导出，预览至少一次换图。其他窗口可以同时播放本地视频。", "independent-photo-slideshows-iphone-ipad"],
      ],
    },
    "independent-photo-slideshows-iphone-ipad": {
      searchTerms: "图片转视频 图片网格 幻灯片导出 照片转视频",
      sections: [
        ["让一边固定，另一边轮播", "左侧只放一张照片，或选好图片网格后暂停在这一页。右侧放一组照片，打开「播放幻灯片」（Start Slideshow）。先检查两边的构图，再等右侧换一张图。"],
        ["把轮播保存成视频", "从设置打开「导出分屏视频」，检查导出时长能否覆盖换图，再预览和保存。收藏用于下次恢复工作区。想把效果发给别人，分享导出的视频文件。", "export-split-screen-video"],
      ],
    },
    "switch-multiple-video-playlists-iphone-ipad": {
      searchTerms: "快速多选 批量移动 跨窗口复制 定时切换视频 按视频横竖匹配 按横竖播放 随机起播 自动播放",
      heading: ["批量整理和自动播放", "列表排好后，可以按观看时间切换，也可以让横屏和竖屏视频各自轮播。"],
      demo: { file: "playlist-select", label: "观看快速多选演示", description: "沿勾选框连续选择视频，按住勾选框滚动长列表，再继续选择。" },
      sections: [
        ["滑动勾选一组视频", "打开某个窗口的播放列表，进入多选。沿左侧勾选框上下滑动，可连续选择。列表太长时，一根手指按住勾选框，另一根手指滚动列表，再用第一根手指继续滑选。"],
        ["把选中的视频移到另一个窗口", "点「移动到…」或「复制到…」，再选目标窗口。想在原列表保留一份就选复制。看到「追加」会接在目标列表末尾，如果提示替换，先确认目标窗口里的内容可以关闭。原文件仍在相册或文件中。"],
        ["按观看时间自动切换", "在「视频设置」打开「定时切换视频」，设「每次播放时长」，再选「继续上次进度」或「从头播放」。各窗口独立计时，暂停、缓冲和后台时间不计入。进度保留在当前列表或共享视频池中。"],
        ["判断为什么没有自动切换", "单曲循环、片段播放和同步对比期间，定时切换会暂停。多段抽样播放和定时切换只能选一个。没有其他可用视频时，会继续播放当前视频。", "loop-video-clips-iphone-ipad"],
        ["横屏和竖屏素材分开轮播", "准备同时有横向和竖向窗口的布局，点底部加号选视频，选「按横竖播放」（Match & play）。同方向窗口共享一个列表，两组独立循环。想包含方形或方向未知的视频，选「普通播放」。没看到选项时，把「按视频横竖匹配」设为「始终显示选项」。"],
        ["从随机位置开始", "打开「视频设置」中的「随机起播」，每次打开或切换视频时会从随机时间开始。手动选定的时间或自动跳转的存档点优先。"],
      ],
    },
    "save-restore-video-workspace-iphone-ipad": {
      searchTerms: "搜索收藏 书签搜索 筛选 分类 置顶 批量管理 更新书签",
      sections: [
        ["按内容找回收藏", "保存时给书签取名，例如「周三挥杆·侧面」。在收藏列表中搜书签名或媒体名，再按「组合类型」和「包含的媒体」筛选。想找刚用过的一组，可按「最近观看」排序。结果为空时先清除筛选。"],
        ["置顶、更新和批量整理", "多选常用组合一起置顶，下次打开「仅显示置顶」。调整后选「更新此书签」可保留名称和置顶状态。要保留旧布局就复制或另存为新书签。多选清理时核对数量，删除书签会保留原媒体。保存和管理免费，恢复需要 VIP。"],
      ],
    },
    "resize-rearrange-split-screen-videos-iphone-ipad": {
      searchTerms: "单指换位 双指拖动视频换位 视频拖动方式",
      sections: [
        ["双指换位，单指控制播放", "在「视频设置」的「视频拖动方式」中选「双指拖动视频换位」。两根手指都从同一个视频窗口的空白处开始，保持间距一起拖向目标窗口。捏合仍可缩放，放大后可单指平移画面。"],
        ["需要单指换位时", "选「直接拖动视频换位」，从视频拖向另一个窗口即可交换。这会停用视频的横滑进度、竖滑亮度或音量和长按倍速。要恢复这些手势，改回「控制播放」或双指换位。从网页或 PDF 发起换位时仍用底栏的「调整内容位置」。"],
      ],
    },
    "maximize-one-video-and-return-iphone-ipad": {
      searchTerms: "主次播放 声音跟随主画面",
      sections: [focus["zh-Hans"]],
      demo: { file: "focus-playback", label: "观看主次播放演示", description: "保留候选视频，切换主画面，打开主次播放设置查看声音选项。" },
    },
    "multi-camera-review-ipad": {
      searchTerms: "主次播放 声音跟随主画面 片段队列 摄像头",
      sections: [
        focus["zh-Hans"],
        ["把同一动作的几个机位排进队列", "完成同步检查后，退出同步模式。在同一窗口依次打开不同机位的录像，选好每段范围并加入片段队列。给需要细看的片段设置更多播放次数。"],
        ["把录像和当前取景放在一起", "先选两格布局，一格打开参考录像，再从另一格的加号选择「摄像头」。只用一路实时画面，就能把当前机位和上次拍摄的构图对照。"],
      ],
    },
    "filter-album-videos-iphone-ipad": {
      searchTerms: "相册原片 播放原片 播放编辑版 相册视频播放版本",
      sections: [
        ["选原片还是编辑版", "打开在「照片」中剪过的视频时，选「播放原片」看剪辑前的素材，或选「播放编辑版」查看修改后的效果。选择只影响已编辑的视频。勾选「记住我的选择」后，可在「视频设置 → 相册视频播放版本」改回「每次询问」。已有书签保留保存时选的版本。"],
      ],
    },
    "customize-bottom-toolbar-iphone-ipad": {
      searchTerms: "搜索设置 设置搜索 查找按钮",
      sections: [
        ["用设置搜索找按钮", "点底部省略号，再点设置页右上角的放大镜。输入「主次播放」等工具名，点结果会跳到对应位置并高亮。工具栏功能需要添加到已选列表，视频窗口内的按钮则需要打开对应开关。", "maximize-one-video-and-return-iphone-ipad"],
      ],
    },
  },
  "en-US": {
    "export-split-screen-video": {
      searchTerms: "photo to video photo grid export slideshow",
      sections: [
        ["Make a video from one photo or a grid", "Open a photo in one pane for a still reference. To show several photos at once, choose a grid under Images per Page. Pause on the page you want, open Export Split-Screen Video and check the canvas preview and duration."],
        ["Keep a slideshow moving in the export", "Set the order and display time for your photos and start the slideshow. Open export while it is running. Preview at least one change of photo. Local videos can play in other panes at the same time.", "independent-photo-slideshows-iphone-ipad"],
      ],
    },
    "independent-photo-slideshows-iphone-ipad": {
      searchTerms: "photos to video photo grid export slideshow",
      sections: [
        ["Hold one side still", "Put one reference photo on the left or pause a grid on the page you want. Open a group on the right and choose Start Slideshow. Check the framing and wait for the first change on the right."],
        ["Save the slideshow as a video", "Open Export Split-Screen Video from Settings. Set a duration long enough to include a photo change, preview the result and save. Bookmark the workspace to resume editing later. Share the exported file to show the finished sequence.", "export-split-screen-video"],
      ],
    },
    "switch-multiple-video-playlists-iphone-ipad": {
      searchTerms: "quick selection move or copy between panes timed video switching match video orientation match & play random start autoplay",
      heading: ["Organize a batch and automate playback", "Switch by viewing time or let landscape and portrait videos rotate in separate groups."],
      demo: { file: "playlist-select", label: "Watch quick selection", description: "Slide down the checkbox column, hold a checkbox while scrolling a long list and continue selecting." },
      sections: [
        ["Select several videos in one swipe", "Open one pane’s playlist and enter selection mode. Slide up or down the checkboxes on the left. For a long list, hold one checkbox, scroll with another finger and continue sliding the first finger along the checkboxes."],
        ["Move or copy the selection", "Tap Move to… or Copy to… and choose the destination pane. Copy keeps the items in the original list. Append adds them at the end. If a replacement prompt appears, check that you can close the destination’s current content. Original files stay in Photos or Files."],
        ["Switch after a set viewing time", "Enable Timed Video Switching in Video Settings. Set Time per Video and choose Resume Where You Left Off or Play from the Beginning. Each pane counts viewing time independently, excluding pauses, buffering and background time. Positions last for the current playlist or shared pool."],
        ["Check what pauses the timer", "Single-video looping, clip playback and synchronized comparison pause the timer. Choose either timed switching or multi-segment sampling. With no other video available, the current one keeps playing.", "loop-video-clips-iphone-ipad"],
        ["Group landscape and portrait recordings", "Use a layout with wide and tall panes. Tap the bottom plus, select videos and choose Match & play. Panes with the same orientation share a playlist. The groups loop independently. Choose Play normally to include square videos or unknown dimensions. If the option is missing, set Match video orientation to Always Show Options."],
        ["Start at a random point", "Enable Start Videos at a Random Point in Video Settings to vary the starting time when opening or switching videos. An explicit time or automatic checkpoint jump takes priority."],
      ],
    },
    "save-restore-video-workspace-iphone-ipad": {
      searchTerms: "search bookmarks filter pinned only batch management update bookmark",
      sections: [
        ["Find a setup by content", "Name a bookmark something specific, such as “Wednesday swing, side view”. Search for the bookmark or a media filename, then filter by Group Type and Contains Media. Sort by Recently Viewed to find a recent session. Clear the filters if the list is empty."],
        ["Pin, update and organize in batches", "Select your regular setups, pin them together and use Pinned only. Update This Bookmark keeps the name and pin. Duplicate it or save a new bookmark to keep both layouts. Check the selection count before deleting a batch. Original media stays in place. Saving and organizing are free. Restoring requires VIP."],
      ],
    },
    "resize-rearrange-split-screen-videos-iphone-ipad": {
      searchTerms: "single-finger drag two-finger drag to rearrange video drag mode",
      sections: [
        ["Move with two fingers and keep playback gestures", "In Video Settings, set Video Drag Mode to Two-Finger Drag to Rearrange. Start both fingers in a clear area of the same video. Keep them the same distance apart and slide to the destination pane. Pinching still zooms, and one finger pans a zoomed picture."],
        ["Swap with one finger", "Choose Drag Videos to Rearrange and drag from a video to another pane. This disables swipe seeking, vertical brightness or volume control and long-press speed changes. Restore them with Playback Controls or two-finger rearranging. To start a swap from a webpage or PDF, use Rearrange Content on the toolbar."],
      ],
    },
    "maximize-one-video-and-return-iphone-ipad": {
      searchTerms: "focus playback audio follows main video",
      sections: [focus["en-US"]],
      demo: { file: "focus-playback", label: "Watch Focus Playback", description: "Switch the main view while keeping the other videos visible, then open Focus Playback Settings to find the audio option." },
    },
    "multi-camera-review-ipad": {
      searchTerms: "focus playback audio follows main video clip queue live camera",
      sections: [
        focus["en-US"],
        ["Queue the same action from different angles", "After checking synchronization, leave sync mode. Open the angles in turn in one pane and add each range to the clip queue. Give the difficult part a higher play count."],
        ["Check a live angle against a recording", "Open a reference in one of two panes. Use the plus in the other pane and choose Camera. One live view is enough to match today’s framing to an earlier take."],
      ],
    },
    "filter-album-videos-iphone-ipad": {
      searchTerms: "play original play edited video version in Photos",
      sections: [
        ["Choose the original or the edited version", "For a video edited in Photos, choose Play Original to see the untrimmed footage or Play Edited to see the changes. Only edited videos are affected. If you used Remember my choice, reset Video Version in Photos to Ask Every Time under Video Settings. Existing bookmarks keep the version selected when saved."],
      ],
    },
    "customize-bottom-toolbar-iphone-ipad": {
      searchTerms: "settings search search settings find buttons",
      sections: [
        ["Find a control with Settings search", "Tap the bottom ellipsis and the magnifying glass at the top right of Settings. Search for a tool such as Focus Playback. Tap a result to jump to the highlighted setting. Add toolbar actions to the selected list. For controls inside a video, enable the corresponding switch.", "maximize-one-video-and-return-iphone-ipad"],
      ],
    },
  },
} satisfies Record<"en-US" | "zh-Hans", Partial<Record<GuidePage["slug"], Addition>>>;

export function getGuideAddition(locale: Locale, slug: GuidePage["slug"]): Addition | undefined {
  if (!isGuideLocale(locale)) return;
  if (locale !== "zh-Hans" && locale !== "en-US") return getGuideRelease(locale).additions[slug];
  const pages: Partial<Record<GuidePage["slug"], Addition>> = additions[locale];
  return pages[slug];
}
