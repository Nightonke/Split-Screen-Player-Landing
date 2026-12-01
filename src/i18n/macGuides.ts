import type { CatalogGuide } from "./guideCatalog";
import type { GuideImage } from "./guides";
import type { Locale } from "./locales";

export const macGuideSlugs = ["play-multiple-videos-mac", "sync-videos-frame-by-frame-mac"] as const;
const [playSlug, syncSlug] = macGuideSlugs;

const imageSizes = {
  "layout-picker": [1080, 545],
  "file-picker": [1056, 672],
  "four-videos": [1440, 760],
  "synced-swings": [1440, 760],
  "sync-points": [1060, 680],
} as const;

function screenshot(name: keyof typeof imageSizes, alt: string, caption: string, suffix = ""): GuideImage {
  const [width, height] = imageSizes[name];
  return { src: `/images/mac/${name}${suffix}.webp`, width, height, alt, caption };
}

const playback = {
  slug: playSlug, platform: "mac", topic: "playback",
  relatedFeature: "multi-video-player", relatedSlugs: [syncSlug], tips: [],
} satisfies Partial<CatalogGuide>;

const synchronization = {
  slug: syncSlug, platform: "mac", topic: "comparison",
  relatedFeature: "video-sync-comparison", relatedSlugs: [playSlug], tips: [],
} satisfies Partial<CatalogGuide>;

const en: CatalogGuide[] = [
  {
    ...playback,
    eyebrow: "Mac · Multi-video playback",
    title: "How to play two or more videos at once on Mac",
    seoTitle: "How to Play Multiple Videos Side by Side on Mac",
    metaDescription: "Open two local videos side by side on Mac, control each one from the keyboard, and switch to a four-video grid. Learn when a selection becomes a playlist.",
    keywords: ["play multiple videos on Mac", "watch two videos side by side", "four-video grid"],
    summary: "Put two camera angles in one Mac window. You can pause the reference shot while the other keeps playing, mute one soundtrack, or start and stop every pane together.",
    answer: "Press ⇧⌘L to choose a two-column layout. Press ⌘O, Command-click two video files, then click Open. Each gets its own pane. Use Space for the selected video and ⌘Return for all videos.",
    steps: [
      {
        title: "Choose two panes side by side",
        description: "Open Split Screen Player and press Shift-Command-L (⇧⌘L). In the layout picker, press 2 to filter by pane count. Choose the second thumbnail in the first row, the one with two equal columns.",
        image: screenshot("layout-picker", "The Mac layout picker with a two-column arrangement available", "The vertical divider in the thumbnail gives each video its own column."),
      },
      {
        title: "Open both files for the workspace",
        description: "Press ⌘O. In the macOS file picker, hold Command while clicking the two recordings, then click Open. With two clips and two panes, one recording appears on each side.",
        detail: "To replace just one angle, move the pointer over that pane, press ⇧⌘O, and select one file. Selecting several videos through this pane-specific command makes a playlist for that pane.",
        image: screenshot("file-picker", "Swing A.mov and Swing B.mov selected together in the macOS file picker", "Open the picker with ⌘O when you want to fill several panes."),
      },
      {
        title: "Control one angle or both",
        description: "Move the pointer over a video or press 1 or 2 to select its pane. With linked controls off, Space pauses or resumes that video. Press M over the angle you want to mute so you hear only the other soundtrack.",
        detail: "Press ⌘Return to pause all videos if any are playing. Press it again once all are paused to start them together.",
      },
      {
        title: "Add two more angles in a grid",
        description: "Open the layout picker again with ⇧⌘L, press 4, and choose the two-by-two grid. Move the pointer into each empty pane and use ⇧⌘O to add one new clip at a time.",
        image: screenshot("four-videos", "Four videos arranged in a two-by-two grid in one Mac window", "Each pane in the grid has its own video and controls."),
      },
    ],
    article: {
      featuresHeading: "Keep a setup you use often",
      featuresIntro: "A four-angle review and a queue of takes use different parts of the same workspace.",
      features: [
        { title: "Keep a queue in one pane", description: "Keep a reference on the left. On the right, open several takes with ⇧⌘O. Use ⌘← or ⌘→ in that pane to switch between takes while the reference stays in place." },
        { title: "Save the workspace", description: "Click the Favorite star in the toolbar to save the videos and their layout. Saving a favorite is free. Restoring it from Favorites List requires VIP." },
      ],
      faq: [
        { question: "Why do my two videos play one after the other?", answer: "They share one pane’s playlist. Select a two-pane layout and reopen both files with ⌘O from the workspace. You can also open a single file in each empty pane." },
        { question: "How do I get back to the same action across two angles?", answer: "If the recordings started at different times, pick a visible event in both clips and set a Sync Point in each. The Mac synchronization guide shows the steps." },
        { question: "How can I see all the Mac keyboard shortcuts?", answer: "Press ⌘/ to open Keyboard Shortcuts. Search for the action you need, such as volume, layout, or play/pause all." },
      ],
      closingTitle: "Try it with two clips from your Mac",
      closingDescription: "Start with a reference and one other angle. Add more panes when you need them.",
    },
  },
  {
    ...synchronization,
    eyebrow: "Mac · Video comparison",
    title: "How to sync two videos and compare them frame by frame on Mac",
    seoTitle: "Sync Two Videos with Different Start Times on Mac",
    metaDescription: "Align two Mac video recordings at the same visible event, preview the timing, then step through the synchronized angles one frame at a time.",
    keywords: ["sync two videos Mac", "compare videos frame by frame", "sync points"],
    summary: "Two recordings can show the same golf swing even if the cameras started seconds apart. Use the instant of ball contact as a reference in each clip, then inspect the frames on either side.",
    answer: "Open two local videos side by side, set their Sync Points at the same event and apply Synchronized playback. In the workspace, ⌥← and ⌥→ step backward or forward with the group aligned.",
    note: "Sync Point requires VIP. Use two local clips that the system player can play, such as H.264 MP4 or MOV recordings.",
    steps: [
      {
        title: "Find an event you can see in both clips",
        description: "Choose a two-column layout with ⇧⌘L and open your two recordings with ⌘O. Look for a short, unmistakable event in both views. For a swing, try the first frame in which the ball moves.",
      },
      {
        title: "Mark each recording’s reference frame",
        description: "Click Sync Point in the top toolbar to open Sync groups. If the control is missing, open More, choose Customize Toolbar, and add Sync Point. Each recording has its own row and slider.",
        detail: "Drag the first slider near contact, then click −1 Frame or +1 Frame until you find the exact image. Repeat for the second recording. Its time can be different even when the picture shows the same event.",
        image: screenshot("sync-points", "The Mac Sync groups panel with a separate preview and sync point for each golf recording", "Set the reference for each recording on its own timeline."),
      },
      {
        title: "Preview the approach and follow-through",
        description: "Click Preview alignment to play the clips around their sync points. Watch the club approach the ball. If one side is already past impact when the other reaches it, stop the preview and adjust that row by a frame.",
        detail: "When the event lines up, turn on Synchronized playback and click Apply to return to the workspace.",
      },
      {
        title: "Inspect neighboring frames",
        description: "Pause the videos at the action and select one pane. Press Option–Left Arrow (⌥←) to step back a frame or Option–Right Arrow (⌥→) to step forward. The selected video sets the step and its synchronized partner follows at the saved offset.",
        detail: "Read the picture on each side. For a golf swing, check the club position just before contact and the ball’s movement on the next frame.",
        image: screenshot("synced-swings", "Two golf swing recordings side by side at corresponding stages of the motion", "The videos keep their original timestamps while their sync points align the action."),
      },
    ],
    article: {
      featuresHeading: "Revisit the moment that matters",
      featuresIntro: "Keep a reference you can identify in both angles. A timestamp alone is rarely enough to recognize the action again.",
      features: [
        { title: "Choose a second reference for another movement", description: "In Sync groups, add another group and set points for a different event, such as the top of the backswing. Switch groups to return to the earlier alignment." },
        { title: "Review independent takes", description: "When comparing two different performances, align the event you are studying. A faster second swing may reach its finish sooner even after both impacts line up." },
      ],
      faq: [
        { question: "Do the two timestamps have to match?", answer: "They can differ. If the ball moves at 2.4 seconds in one recording and 5.1 seconds in the other, use those respective times. The group keeps the 2.7-second offset." },
        { question: "Why does the arrow key skip several seconds?", answer: "Left and Right Arrow use your skip interval. Hold Option while pressing the arrow for a single frame. In the Sync groups panel, use its −1 Frame and +1 Frame buttons." },
        { question: "Why is Sync Point unavailable for one of my files?", answer: "Wait for both videos to load into separate panes. Precision sync needs two videos handled by the system player. Files that need the alternate decoder and videos embedded in a webpage are outside this workflow." },
      ],
      closingTitle: "Compare a movement from two angles",
      closingDescription: "Open a pair of local recordings and choose a moment that is visible in both.",
    },
  },
];

const zhHans: CatalogGuide[] = [
  {
    ...playback,
    eyebrow: "Mac · 多视频播放",
    title: "如何在 Mac 上同时播放两个或多个视频",
    seoTitle: "Mac 如何同时播放多个视频？从左右分屏到四宫格",
    metaDescription: "在 Mac 的同一窗口并排播放两个本地视频，分别控制声音和进度，再切换到四宫格。了解怎样把文件分到不同格，以及如何在单格内建立播放列表。",
    keywords: ["Mac 同时播放多个视频", "Mac 左右分屏看视频", "四宫格播放器"],
    summary: "把两个机位的录像放到同一个 Mac 窗口。你可以暂停其中一路检查细节，让另一路继续播放，也可以只听参考视频的声音。",
    answer: "按 ⇧⌘L 选择左右双栏，按 ⌘O 打开文件选择器，按住 Command 选中两段视频并点击「打开」。现在左右各有一段视频。空格控制当前分屏，⌘Return 统一控制全部。",
    steps: [
      {
        title: "选一个左右双栏布局",
        description: "打开分屏播放器，按 Shift-Command-L（⇧⌘L）打开布局选择器。按数字 2，只看有两个区域的布局，选择第一行第二张缩略图，里面是左右等宽的两个长方形。",
        image: screenshot("layout-picker", "Mac 布局选择器中的双栏分屏布局", "选择中间有一条竖线的布局，让两段视频各占一侧。", "-zh"),
      },
      {
        title: "一次打开两段本地视频",
        description: "按 ⌘O，在系统文件选择器中按住 Command，依次点选两个视频文件，再点击「打开」。两个分屏各自出现一段视频。",
        detail: "以后只想替换其中一路，把指针移到那一格，按 ⇧⌘O 选择一个新文件。如果用这个单格入口选择多个视频，它们会组成这一格的播放列表。",
        image: screenshot("file-picker", "Mac 系统文件选择器中已同时选中 Swing A.mov 和 Swing B.mov", "按 ⌘O 打开全局文件选择器，可以把视频分配到多个分屏。", "-zh"),
      },
      {
        title: "单独暂停一路，或一起播放",
        description: "把指针移到某段视频上，或按数字 1、2 选中对应分屏。保持独立播放时，空格键只暂停或继续当前视频。只想听其中一路时，选中另一路按 M 静音。",
        detail: "按 ⌘Return 时，只要有一路正在播放，所有视频都会暂停。全部暂停后再按一次，就会一起开始播放。",
      },
      {
        title: "换成四宫格，再加入两个机位",
        description: "按 ⇧⌘L 重新打开布局，按 4 筛选，选择两行两列的四宫格。将指针依次移入新出现的空格，每格按一次 ⇧⌘O，分别选入第三和第四段视频。",
        image: screenshot("four-videos", "Mac 窗口以两行两列显示四段视频", "四宫格中的每一格都有自己的视频和播放控件。"),
      },
    ],
    article: {
      featuresHeading: "保留常用组合，下次接着看",
      featuresIntro: "多机位回看适合一格一路。要把同一参考视频与几次练习依次对照，可以把其中一格留作播放列表。",
      features: [
        { title: "固定参考画面，在另一格换片", description: "把参考视频放在左边，在右边按 ⇧⌘O 选中多段练习录像。指针停在右边时，按 ⌘← 或 ⌘→ 切换上一段或下一段，左侧参考画面仍然保留。" },
        { title: "收藏整个工作区", description: "点顶部操作栏的星形「收藏」，保存这组视频及布局。保存收藏免费，通过「收藏列表」一键恢复需要 VIP。" },
      ],
      faq: [
        { question: "为什么两段视频在同一格里轮流播？", answer: "它们被加入了同一格的播放列表。选好双栏布局，再用 ⌘O 从工作区重新打开两个文件；也可以点击两个空格，各自打开一段视频。" },
        { question: "两个机位开拍时间不同，怎样看到同一瞬间？", answer: "在两段视频里找一个都能看清的动作，分别设为同步点。文末的 Mac 同步教程以高尔夫击球为例，演示怎样预览和逐帧检查。" },
        { question: "在哪里查其他键盘快捷键？", answer: "按 ⌘/ 打开「键盘快捷键」，可以搜索音量、布局或全部播放等操作。" },
      ],
      closingTitle: "从 Mac 上的两段视频开始",
      closingDescription: "先放入一段参考视频和一段对照视频，需要更多机位时，再增加分屏。",
    },
  },
  {
    ...synchronization,
    eyebrow: "Mac · 同步与逐帧对比",
    title: "如何在 Mac 上同步两个不同起点的视频，逐帧对比动作",
    seoTitle: "Mac 双视频同步教程｜对齐不同起点并逐帧对比",
    metaDescription: "以两段高尔夫录像为例，在 Mac 上分别标记同一动作，预览同步点并开启联动，再用 Option 和方向键逐帧查看击球前后。",
    keywords: ["Mac 同步两个视频", "视频逐帧对比", "视频同步点"],
    summary: "两个机位没有同时开拍，也可以一起回看同一杆。找出两个画面里球刚开始移动的那一帧，就有了共同的参照，接着就能比较击球前后的动作。",
    answer: "把两段本地录像并排打开，分别将同一动作标为「同步点」。预览确认后开启「同步播放」并应用。回到工作区，按 ⌥← 或 ⌥→ 逐帧回看，两个机位会保持刚才设置的时间差。",
    note: "「同步点」需要 VIP。准备两段能由系统播放器解码的本地录像，例如采用 H.264 编码的 MP4 或 MOV 文件。",
    steps: [
      {
        title: "选定两个画面里都能认出的瞬间",
        description: "按 ⇧⌘L 选择左右双栏，用 ⌘O 打开两段录像。找一个边界清楚的动作作为参照。以挥杆为例，先看两侧能否清楚看到球，再以球刚离开原位的第一帧为准。",
      },
      {
        title: "分别标记每段录像的同步点",
        description: "点击顶部操作栏的「同步点」，打开「同步组」（Sync groups）。如果没有看到按钮，在「更多」中打开「自定义操作栏」并添加「同步点」。每段视频都有单独的预览和进度条。",
        detail: "先拖动第一段的进度条到击球附近，用「-1 帧」或「+1 帧」找到球刚动的画面。再用相同方法调整第二段，两个时间读数可以不同。",
        image: screenshot("sync-points", "Mac 的同步组面板分别显示两段高尔夫录像的预览及同步点", "每段视频使用自己的时间轴，分别标出同一动作。"),
      },
      {
        title: "预览击球前后，再应用",
        description: "点击「预览对齐」（Preview alignment），连着看球杆靠近球、触球和挥出的过程。如果一边已经挥过，另一边刚接触球，就停止预览，微调其中一路的同步点。",
        detail: "确认两个画面里的击球时刻对齐后，开启「同步播放」（Synchronized playback），点击「应用」（Apply）回到工作区。",
      },
      {
        title: "用键盘逐帧检查",
        description: "在动作附近暂停，选中一个分屏。按住 Option，按左方向键（⌥←）退一帧，按右方向键（⌥→）进一帧。选中的视频决定步长，同组另一段视频按保存的时间差跟随。",
        detail: "试着退到触球前一帧，对比两边球杆的位置，再向前走一帧，看球何时离开原位。",
        image: screenshot("synced-swings", "Mac 上两段高尔夫挥杆录像并排显示在相应动作阶段", "保留两段录像各自的时间读数，按动作对齐后一起回看。"),
      },
    ],
    article: {
      featuresHeading: "为不同动作保留各自的参照",
      featuresIntro: "能从两个机位认出来的动作，比单独记住一个秒数更方便下次回看。",
      features: [
        { title: "另建一组，对齐另一个动作", description: "在「同步组」中添加另一组，为上杆顶点等其他动作重新设点。切换回原来的同步组，仍可按击球时刻对齐。" },
        { title: "比较同一动作的两次练习", description: "如果素材是两次不同的挥杆，就对齐这次要观察的阶段。两人的挥杆速度不同，即使触球时刻对齐，挥杆结束时间也可能不同。" },
      ],
      faq: [
        { question: "两个同步点必须设置成相同秒数吗？", answer: "不需要。假设第一段在 2.4 秒击球、第二段在 5.1 秒击球，就分别用这两个时刻。同步后，两个画面之间会保留 2.7 秒的时间差。" },
        { question: "为什么方向键一下就跳了好几秒？", answer: "单按左右方向键会按设置的时长跳转。回到工作区后按住 Option 再按方向键即可逐帧；在「同步组」面板里，用「-1 帧」「+1 帧」按钮。" },
        { question: "有一路视频没法设置同步点，怎么检查？", answer: "先确认两段视频分别在两个分屏中，并等待加载完成。精确同步需要两路都由系统播放器解码。使用其他解码器的文件、网页里嵌入的视频不适用这一流程。" },
      ],
      closingTitle: "在 Mac 上比较两个角度的动作",
      closingDescription: "准备两段本地录像，选好两个画面里都能看清的参照，再开始逐帧检查。",
    },
  },
];

const zhHant: CatalogGuide[] = [
  {
    ...playback,
    eyebrow: "Mac · 多部影片同時播放",
    title: "如何在 Mac 上同時播放兩部或更多影片",
    seoTitle: "在 Mac 上並排播放多部影片，從雙欄到四宮格",
    metaDescription: "在同一個 Mac 視窗並排播放兩部本機影片，分別控制音量和進度，再切換成四宮格。了解如何將檔案分到不同畫面，以及如何在單格建立播放清單。",
    keywords: ["Mac 同時播放多部影片", "並排播放兩部影片", "四宮格播放器"],
    summary: "把兩個角度拍下的影片放進同一個 Mac 視窗。你可以暫停其中一部來看細節，讓另一部繼續播放，也能只聽參考影片的聲音。",
    answer: "按 ⇧⌘L 選擇左右雙欄，按 ⌘O 開啟檔案選取視窗。按住 Command 選取兩部影片，再按「打開」。左右兩側會各自出現一部影片。空白鍵控制目前選取的影片，⌘Return 控制全部。",
    steps: [
      {
        title: "選擇左右雙欄的版面",
        description: "打開分屏播放器，按 Shift-Command-L（⇧⌘L）開啟版面選擇器。按數字 2，只顯示由兩格組成的版面，選擇第一排第二張縮圖，裡面是左右等寬的兩格。",
        image: screenshot("layout-picker", "Mac 版面選擇器中的左右雙欄", "選擇中間有一條直線的版面，讓兩部影片各占一側。", "-hant"),
      },
      {
        title: "一次開啟兩部本機影片",
        description: "按 ⌘O，在 macOS 檔案選取視窗中按住 Command，點選兩個影片檔，再按「打開」。兩個畫面會各自出現一部影片。",
        detail: "要更換其中一部，把游標移到那一格，按 ⇧⌘O 選取一個新檔案。如果透過這個單格指令選取多部影片，它們會排成該格的播放清單。",
        image: screenshot("file-picker", "macOS 檔案選取視窗中已同時選取 Swing A.mov 與 Swing B.mov", "要把影片分到不同格，請從工作區按 ⌘O 選檔。", "-hant"),
      },
      {
        title: "單獨暫停一部，或讓兩部一起播放",
        description: "將游標移到某部影片上，或按數字 1、2 選取一格。在獨立播放時，空白鍵可暫停或繼續播放該格影片。若只想聽其中一部，選取另一部後按 M 靜音。",
        detail: "按 ⌘Return 時，只要有一部正在播放，所有影片都會暫停。全部暫停後再按一次即可一起播放。",
      },
      {
        title: "切換四宮格，加入更多拍攝角度",
        description: "按 ⇧⌘L 重新開啟版面選擇器，按 4 篩選，選擇兩列兩欄的四宮格。將游標分別移入兩個新出現的空格，各按一次 ⇧⌘O，選入第三與第四部影片。",
        image: screenshot("four-videos", "四部影片在同一個 Mac 視窗以四宮格呈現", "每一格都保有自己的影片與播放控制項。"),
      },
    ],
    article: {
      featuresHeading: "保留常用組合，下次接著看",
      featuresIntro: "想同時看多個機位，可以讓每部影片各占一格。想逐次比對練習成果，則可以保留一格當作播放清單。",
      features: [
        { title: "保留參考畫面，在另一格切換影片", description: "把參考影片放左邊，再於右側按 ⇧⌘O 一次選取多部練習影片。游標停在右側時，按 ⌘← 或 ⌘→ 切換上一部或下一部，左側參考畫面會繼續保留。" },
        { title: "收藏整個工作區", description: "按一下上方操作列的星形「收藏」，即可儲存這組影片與版面。儲存收藏免費，從「收藏列表」一鍵恢復需要 VIP。" },
      ],
      faq: [
        { question: "為什麼兩部影片會在同一格輪流播放？", answer: "它們已加入同一格的播放清單。選擇雙欄版面，回到工作區按 ⌘O 重新開啟這兩個檔案；也可以點選兩個空格，各自開啟一部影片。" },
        { question: "兩個機位開始錄影的時間不同，怎麼找出同一瞬間？", answer: "在兩部影片中各找出同一個能清楚辨認的動作，將它們分別設為同步點。文末的 Mac 同步教學以高爾夫擊球為例，示範如何預覽和逐格比對。" },
        { question: "在哪裡可以查其他鍵盤快速鍵？", answer: "按 ⌘/ 開啟快速鍵說明，搜尋音量、版面配置或全部播放等操作。" },
      ],
      closingTitle: "從 Mac 上的兩部影片開始",
      closingDescription: "先開啟一部參考影片和一部對照影片，需要更多角度時再增加畫面。",
    },
  },
  {
    ...synchronization,
    eyebrow: "Mac · 同步與逐格比對",
    title: "如何在 Mac 上同步起點不同的兩部影片，逐格比對動作",
    seoTitle: "在 Mac 同步起點不同的兩部影片，逐格比較動作",
    metaDescription: "以兩段高爾夫揮桿影片為例，在 Mac 分別標記同一個動作，預覽對齊結果並套用同步播放，再用 Option 與方向鍵逐格查看擊球前後。",
    keywords: ["Mac 同步兩部影片", "逐格比對影片", "影片同步點"],
    summary: "即使兩部攝影機開始錄影的時間不同，還是能一起回看同一次揮桿。找出兩邊畫面中球剛開始移動的那一格，就能用同一個基準檢查擊球前後的動作。",
    answer: "將兩部本機影片並排開啟，分別把同一個動作設為「同步點」。預覽確認後開啟「同步播放」並套用。回到工作區按 ⌥← 或 ⌥→ 逐格查看，兩個角度會保留剛才設定的時間差。",
    note: "「同步點」需要 VIP。請準備兩部系統播放器能解碼的本機影片，例如採用 H.264 編碼的 MP4 或 MOV 檔。",
    steps: [
      {
        title: "找出兩邊都看得清楚的瞬間",
        description: "按 ⇧⌘L 選擇左右雙欄，再用 ⌘O 開啟兩部影片。選一個動作發生的明確瞬間。以高爾夫揮桿為例，確認兩邊都看得見球，再找出球剛離開原位的第一格。",
      },
      {
        title: "分別標記兩部影片的同步點",
        description: "從上方操作列按「同步點」，開啟「同步組」（Sync groups）。如果沒有這個按鈕，從「更多」開啟「自訂操作列」，加入「同步點」。每部影片都有自己的預覽畫面和進度列。",
        detail: "將第一部影片的進度列拖到擊球附近，再用「-1 幀」或「+1 幀」微調到球剛移動的那一格。接著調整第二部影片，兩邊顯示的秒數可以不同。",
        image: screenshot("sync-points", "Mac 的同步組面板分別顯示兩部揮桿影片的預覽畫面與同步點", "在兩部影片各自的時間軸上，分別標出同一個動作。"),
      },
      {
        title: "預覽擊球前後並套用設定",
        description: "按「預覽對齊」（Preview alignment）連續觀看球桿靠近、觸球與揮出的過程。如果一側已經揮過，另一側才碰到球，就停止預覽，微調其中一側的同步點。",
        detail: "確認兩側觸球的時刻對齊後，開啟「同步播放」（Synchronized playback），按「套用」（Apply）回到工作區。",
      },
      {
        title: "用鍵盤逐格檢查",
        description: "在動作附近暫停，選取其中一格。按住 Option，按向左鍵（⌥←）往回一格，按向右鍵（⌥→）前進一格。選取的影片決定步進幅度，同組的另一部會依儲存的時間差一起移動。",
        detail: "試著回到觸球前一格，比較兩邊球桿的位置，再往前一格，觀察球開始移動的瞬間。",
        image: screenshot("synced-swings", "兩部高爾夫揮桿影片在同一個 Mac 視窗呈現對應的動作階段", "兩部影片保有各自的時間讀數，按同步點一起回看。"),
      },
    ],
    article: {
      featuresHeading: "替不同動作保留各自的參照",
      featuresIntro: "下次回看時，從兩個機位都認得出來的動作，比單獨記住一個秒數更好找。",
      features: [
        { title: "另建一組，對齊另一個動作", description: "在「同步組」新增另一組，為上桿頂點等其他動作重新標記。切回原本的同步組，就能再次以擊球為對齊基準。" },
        { title: "比對不同次的練習", description: "如果兩部影片是不同次的揮桿，請選定這一次要觀察的階段。即使擊球時刻已經對齊，兩次揮桿的節奏不同，收桿時間仍可能不同。" },
      ],
      faq: [
        { question: "兩部影片的同步點要設成同一秒嗎？", answer: "可以各自不同。假設第一部在 2.4 秒擊球、第二部在 5.1 秒擊球，就分別使用這兩個時間點。同步後，兩邊會保留 2.7 秒的時間差。" },
        { question: "為什麼按方向鍵會一次跳好幾秒？", answer: "單按方向鍵會依設定的間隔快轉或倒轉。回到工作區後，按住 Option 再按方向鍵即可逐格移動。在「同步組」面板中則使用「-1 幀」「+1 幀」按鈕。" },
        { question: "其中一部影片無法設定同步點，該怎麼檢查？", answer: "先確認兩部影片各占一格，並等待載入完成。精確同步需要系統播放器能解碼這兩部影片。需要其他解碼器的檔案，以及網頁裡的嵌入式影片，都不適用這個流程。" },
      ],
      closingTitle: "在 Mac 上從兩個角度比較動作",
      closingDescription: "準備兩部本機影片，先找出兩個畫面都能看清楚的瞬間，再開始逐格檢查。",
    },
  },
];

const macGuides: Partial<Record<Locale, CatalogGuide[]>> = {
  "en-US": en,
  "zh-Hans": zhHans,
  "zh-Hant": zhHant,
};

export function getAuthoredMacGuides(locale: Locale): CatalogGuide[] | undefined {
  return macGuides[locale];
}
