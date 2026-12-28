import type { GuidePage } from "../guides";
import type { Locale } from "../locales";

export interface TaskWalkthrough {
  summary: string;
  answer: string;
  // Each entry belongs to the existing screenshot at the same position.
  steps: [string, string, string, string];
  more: string;
  tip: string;
  titles?: [string, string, string, string];
  captions?: [string, string, string, string];
  note?: string;
  details?: Partial<Record<number, string>>;
  faq?: [string, string][];
  features?: [string, string][];
}

const audioSteps = {
  titles: ["確認兩段影片都有聲音", "只聽上方影片", "切換到下方影片", "把兩格都設為靜音"],
  captions: ["兩格的喇叭圖示都看得見。", "工具列顯示 1，下方影片已靜音。", "工具列顯示 2，現在聽到下方影片的聲音。", "兩個喇叭圖示都有斜線，畫面仍在播放。"],
  faq: [
    ["只想關掉一格的聲音，要加按鈕嗎？", "不用。點一下那格的畫面，再點喇叭。需要反覆切換時，才把 Cycle Solo Audio 加到工具列。"],
    ["會改到原始錄音嗎？", "原始檔會保留所有聲音。若要把畫面合成一段影片，請在匯出時選擇要保留的音軌。"],
  ],
} satisfies Pick<TaskWalkthrough, "titles" | "captions" | "faq">;

export const tasks: Partial<Record<Locale, Partial<Record<GuidePage["slug"], TaskWalkthrough>>>> = {
  "en-US": {
    "watch-two-youtube-videos-iphone-ipad": {
      note: "The screenshots show Blender’s Big Buck Bunny and Sintel on an iPhone 17 Pro simulator with the app set to English. YouTube may serve other videos differently. Ads, sign-in requirements or content protection can stop Mini Player from opening a video.",
      summary: "Watch two YouTube videos at once on iPhone or iPad with Premium. The first video must work in Mini Player so the second can play on the page.",
      answer: "Start the first video in the upper pane. Move it to the empty pane with Mini Player. Wait until you see it playing there before you change the address in the upper pane.",
      steps: [
        "Choose two rows. Tap + in the upper row, choose Web/Stream, and open the YouTube watch URL as a Webpage. Press play and leave the lower row empty.",
        "Tap Mini Player beside the address. The number tells you how many sources it found. Check the title, duration and dimensions against the video you started. A listed source may still fail to play.",
        "Tap the matching entry. The video opens in the empty pane. If both panes are occupied, Choose Playback Location asks which one to replace.",
        "With the first video playing below, go back to the address bar above. Open the second watch URL through Web/Stream and press play on the page. In the screenshot, Sintel plays above Big Buck Bunny.",
      ],
      more: "If the first video stops when you change pages",
      tip: "Check the lower pane before you leave the first page. If it never starts playing there, the video is still tied to the original page. Ads, sign-in requirements and playback restrictions can prevent a transfer.",
    },
  },
  ja: {
    "control-all-videos-together-android": {
      summary: "Androidで複数の動画をまとめて再生、一時停止する手順です。長さの異なる動画で、共通のスライダーがどこまで進むかも確認できます。",
      answer: "下のツールバーに「Pause All Players」「Global Progress」「Restart All Players」を追加します。一時停止中は「Pause All Players」で全動画の再生を始められます。",
      steps: [
        "両方の動画を一時停止してから「Pause All Players」をタップします。両方の枠に一時停止ボタンが出て、映像が動き始めます。",
        "同じボタンをもう1回タップします。両方の映像が止まり、それぞれの枠に再生ボタンが表示されます。",
        "「Global Progress」で共通のスライダーを表示し、中央まで動かします。同期がオフなら、各動画の長さの半分まで進みます。",
        "「Restart All Players」で先頭に戻ります。例では両方とも一時停止したまま0秒に戻るので、一括再生のボタンを押して再開します。",
      ],
      more: "同じ位置に動かしても秒数が違う理由",
      tip: "同期をオフにして中央まで進めると、10秒の動画は5秒、30秒の動画は15秒を示します。同じ動作を並べたいときは、秒数よりも動作の始まりを目印にします。",
    },
    "fit-fill-rotate-mirror-videos-android": {
      summary: "Androidで上の動画だけを拡大、回転、左右反転します。下の動画は元の向きで残して、クラブの軌道や手の位置を見比べられます。",
      answer: "操作したい動画をタップします。画面の端まで見たいときは「Fit」、余白をなくしたいときは「Fill」を選びます。回転と反転も同じ枠で操作します。",
      steps: [
        "上の動画で「Fit」を選びます。横長の映像を縦に広い枠で見ると、全体が収まるように上下に黒い帯が入ります。",
        "斜めの矢印で「Fill」に切り替えます。余白が消え、映像の端が切れます。クラブの先まで見えるか確認します。",
        "上の動画の90°ボタンをタップすると時計回りに回転します。下の動画の向きは変わりません。繰り返し押すと元の向きに戻ります。",
        "反転の設定で「Horizontal」を選びます。上下の動画で左右の違いを確認し、元に戻すときは「Off」を選びます。",
      ],
      more: "クラブの先が画面から消えたら",
      tip: "最初に「Fit」に戻してみてください。スイング全体を見たい場合は、余白を残したほうが軌道を追いやすくなります。",
    },
    "listen-to-one-video-at-a-time-iphone-ipad": {
      summary: "iPhoneやiPadで2本の映像を流したまま、聞く音だけを切り替えます。別のカメラで録った声を聞き比べるときに使えます。",
      answer: "下の操作バーに「Cycle Solo Audio」と「Mute All Players」を追加します。「Cycle Solo Audio」をタップするたびに、音が出る枠の番号が変わります。",
      steps: [
        "音声のある動画を上下に1本ずつ開きます。両方を再生し、各動画をタップしてスピーカーのマークを確認します。",
        "両方から音が出ている状態で「Cycle Solo Audio」をタップします。例では番号が1になり、下のスピーカーに斜線が付きます。",
        "もう1回タップします。番号が2に変わり、今度は下の音だけが聞こえます。映像は両方とも再生を続けます。",
        "両方の音を止めるには「Mute All Players」をタップします。片方だけ音を戻すには、その枠のスピーカーをタップします。",
      ],
      more: "番号が変わっても音が出ないとき",
      tip: "選択中の動画を単独で再生し、聞きたい箇所に音が入っているか確かめます。録音が無音の部分では、枠を切り替えても音は出ません。",
    },
    "play-multiple-videos-mac": {
      summary: "Macのウインドウに2本の動画を並べます。片方だけを止める操作と、両方を同時に再生する操作をキーボードで試せます。",
      answer: "⇧⌘Lで左右2分割を選び、⌘Oで動画ファイルを2本まとめて開きます。左右の枠に1本ずつ映ったら、⌘Returnで両方の再生と一時停止を切り替えます。",
      captions: ["縦線で左右に分かれたサムネイルを選びます。", "⌘Oで開いた画面で2本のファイルを選びます。", "", "4つの枠にそれぞれ動画と操作ボタンが表示されます。"],
      titles: ["左右に2つの枠を用意する", "2本のファイルをまとめて開く", "片方だけ止める、両方を止める", "4分割にして別の映像を追加する"],
      steps: [
        "Split Screen Playerで⇧⌘Lを押し、レイアウト一覧で2を押します。上段の左から2番目にある、左右の幅が同じ配置を選びます。",
        "⌘Oでファイル選択画面を開きます。Commandキーを押しながら2本の動画を選び、「開く」をクリックします。",
        "連動をオフにして、止めたい動画にポインタを置きます。1または2のキーでも枠を選べます。スペースキーでその動画の再生を切り替え、Mで音を消します。",
        "⇧⌘Lを押してから4を押し、2×2の配置を選びます。空の枠にポインタを置き、⇧⌘Oで1本ずつ追加します。",
      ],
      details: {
        2: "選んだ枠の動画だけを入れ替えるときは⇧⌘Oを使います。ここで複数のファイルを選ぶと、その枠のプレイリストに入ります。",
        3: "再生中の動画があるときに⌘Returnを押すと、すべて止まります。もう1回押すと一緒に再生が始まります。",
      },
      more: "左に見本を残し、右の動画だけを入れ替える",
      tip: "同じ動きを何度も撮影したときは、右の枠にだけ複数のテイクを読み込んでおくと便利です。",
      features: [
        ["右側でテイクを切り替える", "右の枠にポインタを置き、⇧⌘Oで複数の動画を開きます。⌘←と⌘→で前後のテイクに移っても、左の見本は残ります。"],
        ["配置を保存する", "ツールバーの星印で動画と配置を保存できます。保存は無料です。「お気に入りリスト」からの復元にはVIPが必要です。"],
      ],
      faq: [
        ["2本が順番に再生されるのはなぜですか？", "同じ枠のプレイリストに入っています。左右2分割を選び、⌘Oで2本を開き直します。空の枠に1本ずつ追加する方法もあります。"],
        ["両方の映像で同じ動作に戻るには？", "撮影を始めた時刻が違う場合は、両方に映る場面を探し、それぞれの動画でその位置に同期点を設定します。"],
        ["ショートカットの一覧はどこにありますか？", "⌘/で「キーボードショートカット」を開きます。音量やレイアウトなど、操作名で検索できます。"],
      ],
    },
    "watch-two-youtube-videos-iphone-ipad": {
      note: "Premiumが必要です。画面例はiPhone 17 Proシミュレータの英語表示で、BlenderのBig Buck BunnyとSintelを再生したものです。配信方式や広告、ログインの有無、コンテンツ保護によっては再生できません。",
      summary: "iPhoneやiPadで、下の枠に1本目のYouTube動画を残し、上のページで2本目を再生します。Mini Playerで開ける動画が対象です。",
      answer: "上の枠で最初の動画を再生し、Mini Playerから下の空き枠に移します。下で映像が動き始めたのを確認してから、上の枠で別のページを開きます。",
      steps: [
        "上下2分割を選び、上の「＋」から「Web/Stream」を開きます。YouTubeの視聴ページのURLを「Webpage」で開いて再生します。下は空けておきます。",
        "アドレス欄の横の「Mini Player」をタップします。数字は検出した件数です。タイトル、長さ、解像度を見て、再生した動画を探します。",
        "該当する項目をタップします。空き枠があれば、そこに動画が入ります。空きがなければ「Choose Playback Location」で入れ替える枠を選びます。",
        "下で1本目を再生したまま、上のアドレス欄から「Web/Stream」を開きます。2本目のURLを入力し、ページ内で再生します。例では上がSintel、下がBig Buck Bunnyです。",
      ],
      more: "ページを切り替えると最初の動画が止まる場合",
      tip: "下の枠で再生が始まっているか確認します。候補が表示されても、広告やログインの条件によっては別の枠で再生できません。",
    },
  },
  "zh-Hant": {
    "browse-two-websites-android": {
      summary: "在 Android 手機上把文章放在上方、參考資料放在下方。兩個網頁可以分別捲動，查資料時不用離開剛讀到的段落。",
      answer: "瀏覽網頁需要 VIP。選上下兩格，在每一格點「＋」開啟 Web/stream，貼上網址後選 Web。這兩格都是播放器內的網頁，並不會另外啟動兩個 App。",
      steps: [
        "直拿手機，在版面選單選擇圖中框起來的上下兩格。兩個網頁都能用到螢幕的完整寬度。",
        "點上方空格的「＋」，在 Open 選單點 Web/stream。先開啟要讀的文章。",
        "貼上完整網址，選 Web，再點網址旁的箭頭。如果畫面停在輸入欄，先確認選的是網頁類型。",
        "在下方空格點「＋」，用 Web/stream 開啟第二個網址。在下方捲動參考資料時，上方文章會停在原來的位置。",
      ],
      more: "保留正在閱讀的段落",
      tip: "把需要反覆查看的表格留在下方，只捲動上方的文章。要換參考資料時，改下方的網址就好。",
    },
    "browse-two-websites-iphone-ipad": {
      summary: "在 iPhone 或 iPad 上並排看兩個網頁。比對兩份規格時，可以讓其中一頁停在表格，另一頁慢慢往下捲。",
      answer: "網頁瀏覽需要 VIP。在播放器裡選兩格，各點一次「＋」，從 Web/Stream 開啟網址。連結類型選 Webpage，才能在格子裡閱讀網頁。",
      steps: [
        "在 iPhone 上直拿閱讀，可選範例中的上下兩格。橫拿 iPad 比對兩份文件時，可以選左右兩格。",
        "點第一格的「＋」，在 Open 選單中選 Web/Stream。",
        "輸入第一個網址，選 Webpage，再點網址旁的箭頭。等網頁載入後，捲到想比對的位置。",
        "點另一格的「＋」，用相同方式開啟第二個網址。試著只捲動第二頁，確認第一頁仍停在剛才的位置。",
      ],
      more: "下次再打開同一組網頁",
      tip: "收藏會記住這組來源和版面。網站若要求重新登入，請依照該網站的提示操作。",
    },
    "change-multiple-video-speeds-iphone-ipad": {
      summary: "在 iPhone 或 iPad 上，可以單獨調慢一段影片看細節，也可以讓所有影片用同一個速度播放。最後看各格的倍率，確認已回到原速。",
      answer: "只改一格，點影片上的速度錶盤。要一起改，點底部的 Change Speed for All Players。若只想改上方影片卻連下方也變了，先檢查 Lock 和 Synchronized playback 是否開著。",
      steps: [
        "點上方影片叫出控制列。先看錶盤上的數字，範例從 1× 開始。這個數字只代表上方影片的播放速度。",
        "點錶盤切換倍率，或在 Video Speed 面板拖曳滑桿。範例把上方調到 1.4×。Remember Speed 用來記住設定。",
        "點底部的 Change Speed for All Players。每點一次就切到下一個倍率，直到兩格都顯示 0.8×。",
        "繼續點同一個按鈕，直到各格都顯示 1×。若影片仍停著，再點播放，調回原速不會自動解除暫停。",
      ],
      note: "請用相容的本機影片。一起變速需要 VIP，可從 More → Customize Home Bottom Buttons 加入 Change Speed for All Players。截圖來自 iPhone 17 Pro 模擬器，以下沿用畫面上的英文按鈕名稱。",
      titles: ["查看上方影片的速度", "只調快上方影片", "把兩段影片一起調慢", "讓兩格都回到原速"],
      captions: ["上方影片的速度錶盤顯示 1×。", "上方影片調到 1.4×，Remember Speed 已關閉。", "兩格的播放速度都變成 0.8×。", "兩段影片都回到 1×。"],
      features: [
        ["只想看一小段慢動作", "先關閉同步，按住 Long-Press Slow Motion。放開就會回到剛才的速度。想暫時快轉，則按住 Long-Press Fast Forward。"],
        ["把兩個畫面存成一段影片", "播放時調整速度不會改動原始檔。請另外使用分割畫面匯出功能，匯出前再確認每段影片的時間設定。"],
      ],
      faq: [
        ["為什麼只調一格，另一格也跟著變速？", "先關閉 Lock 和 Synchronized playback，再點要調整的那一格。另一格的倍率應該保持不變。"],
        ["為什麼手一放開就恢復原速？", "長按只會暫時變速。想維持新的播放速度，請點影片上的錶盤選擇倍率。"],
      ],
      more: "速度一樣，動作卻對不上",
      tip: "兩段錄影即使都設成 0.8×，開拍的時間差仍會保留。找出兩邊都有的動作，分別設定同步點，再一起播放。",
    },
    "listen-to-one-video-at-a-time-android": {
      summary: "在 Android 手機上同時看兩個畫面，只聽其中一段錄音。工具列的數字會告訴你目前聽到哪一格。",
      answer: "將 Cycle Solo Audio 加到工具列，點一下即可切換要聽的影片。若原本只有一格有聲音，按下去會換到下一格。長按同一個按鈕可以恢復全部聲音。",
      steps: [
        "把兩段有聲音的影片放進上下兩格。點各自的畫面叫出控制列，先確認兩個喇叭圖示都沒有斜線。",
        "點 Cycle Solo Audio。範例中工具列顯示 1，上方的聲音保留，下方的喇叭圖示出現斜線。",
        "再點一次，數字變成 2。現在聽到的是下方影片，上方的畫面仍會繼續播放。",
        "需要安靜比對畫面時，點 Mute All Players。想只開啟其中一格的聲音，再點那一格的喇叭圖示。",
      ],
      ...audioSteps,
      note: "請選兩段有聲音的錄影。截圖來自英文介面的 Pixel 8 實機。原始影片沒有聲音，示範用的兩份副本各加了一種測試音。",
      features: [
        ["同一段錄音忽大忽小", "把其他影片全部靜音，單獨重播聽不清楚的幾秒。再切到另一個角度，聽聽看哪邊的收音比較清楚。"],
        ["只想停住一個畫面", "點該格中央的暫停按鈕。按喇叭會關掉聲音，影片仍會繼續播放。"],
      ],
      more: "切換後聽不到聲音",
      tip: "先確認工具列顯示的是哪一格，再檢查 Android 的媒體音量。影片如果剛好錄到一段靜音，試著往後拖幾秒。",
    },
    "listen-to-one-video-at-a-time-iphone-ipad": {
      summary: "在 iPhone 或 iPad 上對照示範和自己的錄影時，讓兩段影片繼續播放，只留下講解聲。",
      answer: "如果只想關掉一格的聲音，點那格的喇叭即可。要在幾段錄影之間來回聽，把 Cycle Solo Audio 加到底部工具列，點一下就換到下一段。",
      steps: [
        "在上方開啟有講解的影片，下方放自己的錄影。兩段都開始播放後，點畫面確認各自的喇叭圖示。",
        "兩格都有聲音時，點 Cycle Solo Audio。工具列顯示 1，代表現在只聽上方的講解。下方的錄影仍會播放。",
        "再點一次，數字變成 2。這時可以聽自己的錄音，同時看著上方的示範。",
        "點 Mute All Players 可關閉兩格的聲音。要聽回講解，點上方影片的喇叭圖示就好。",
      ],
      ...audioSteps,
      note: "請選兩段有聲音的錄影。截圖來自英文介面的 iPhone 17 Pro 模擬器。原始影片沒有聲音，示範用的兩份副本各加了一種測試音。",
      features: [
        ["怎麼恢復兩邊的聲音？", "長按 Cycle Solo Audio，確認兩格的喇叭圖示都沒有斜線。"],
        ["想再聽一次剛才的講解", "點上方畫面，把時間軸往回拖幾秒。切換聲音不會改變播放位置。"],
      ],
      more: "怎麼確認靜音的是哪一格？",
      tip: "看喇叭圖示有沒有斜線。靜音只影響播放時聽到的聲音，原始錄影裡的音軌會保留。",
    },
    "watch-two-youtube-videos-iphone-ipad": {
      note: "截圖來自英文介面的 iPhone 17 Pro 模擬器，使用 Blender 的 Big Buck Bunny 和 Sintel 示範。YouTube 的串流方式、廣告、登入要求或內容保護都可能影響播放。",
      summary: "在 iPhone 或 iPad 上用兩格看 YouTube。先讓第一段影片在下方獨立播放，再用上方網頁開啟第二段。這個方法需要 Premium，也要看影片來源是否支援。",
      answer: "先在上方網頁播放第一段影片。用網址旁的 Mini Player 把它開到下方空格，確認下方畫面開始播放，再切換上方的網址。",
      titles: ["先留一個空格", "找出正在播放的影片", "把第一段影片移到下方", "回到上方開啟第二段"],
      steps: [
        "選上下兩格。點上方的「＋」，從 Web/Stream 輸入第一個 YouTube 觀看網址，選 Webpage，在網頁裡播放。先讓下方空著。",
        "點 Mini Player。按鈕上的數字是偵測到的項目數量。核對片名、長度和解析度，找出剛才播放的影片。",
        "點符合的項目，影片會開到下方空格。若兩格都已有內容，請在 Choose Playback Location 選擇要取代哪一格。",
        "確認下方影片還在播放，回到上方網址列，從 Web/Stream 開啟第二個觀看網址。範例中上方播放 Sintel，下方繼續播放 Big Buck Bunny。",
      ],
      more: "換了網址，第一段影片就停了",
      tip: "先確認下方能單獨播放。即使 Mini Player 列出了影片，廣告、登入狀態或網站的播放限制仍可能讓它無法在另一格開啟。",
    },
  },
  "zh-Hans": {
    "listen-to-one-video-at-a-time-iphone-ipad": {
      summary: "在 iPhone 或 iPad 上对照两段录像，想听清教练的口令，可以关掉另一段的声音。两个画面都会继续播放。",
      answer: "只关一路声音，点那段视频的扬声器就行。需要来回听两个机位的录音时，把 Cycle Solo Audio 加到底栏。每点一次，就换一个机位的声音。",
      steps: [
        "上面放教练示范，下面放自己的录像。让两段都播放，点画面找到各自的扬声器图标。",
        "两段都有声音时，点 Cycle Solo Audio。图里的数字 1 表示现在只听第一格。第二格的扬声器多了一条斜线，画面仍在动。",
        "再点一次，数字变成 2。这时听到的是自己的录音，上面的示范还在播放。",
        "点 Mute All Players 可以一起静音。要重新听教练的口令，点第一格的扬声器即可。",
      ],
      note: "先找两段能听清声音的录像。截图来自英文界面的 iPhone 17 Pro 模拟器。示例原片没有声音，演示用的两个副本各加了一种测试音。",
      titles: ["先让两段录像都播起来", "只听上面的示范", "切到下面的录音", "一起静音"],
      captions: ["两段录像的扬声器图标都能看到。", "底栏显示 1，第二格已静音。", "底栏显示 2，第一格已静音。", "两个扬声器图标都有斜线，画面仍在播放。"],
      features: [
        ["想多听几次同一句口令", "暂停示范视频，把进度条拖回口令前几秒，再继续播放。只切换声音不会让画面回到刚才的位置。"],
        ["想恢复两边的声音", "长按 Cycle Solo Audio，再看两格的扬声器图标。两条斜线都消失后，两段录音会一起播放。"],
      ],
      faq: [
        ["只关一次声音，也要把按钮加到底栏吗？", "不用。点开那段视频的控制栏，直接点扬声器。要反复换着听，再把 Cycle Solo Audio 放到底栏。"],
        ["静音会删掉原视频里的声音吗？", "不会。重新打开扬声器就能听到原来的录音。要把两个画面存成一段视频，导出前再选好要保留的音轨。"],
      ],
      more: "切到另一个机位后，为什么听不见声音？",
      tip: "先看当前机位的扬声器有没有斜线，再调高设备的媒体音量。也可以把这段录像单独打开，确认这一段确实录到了声音。",
    },
  },
  ko: {
    "compare-sports-videos-frame-by-frame-android": {
      summary: "Android에서 두 영상을 멈추고 발이 땅에 닿는 순간이나 공이 손을 떠나는 순간을 한 프레임씩 찾아 비교합니다.",
      answer: "비교할 영상을 탭해 일시 정지한 다음 필름 아이콘을 누르세요. 재생 버튼 양옆에 프레임 이동 버튼이 나타납니다. 각 영상에서 같은 동작을 찾은 뒤 자세를 비교하세요.",
      steps: [
        "첫 번째 영상을 멈추고 필름 아이콘을 누르세요. 시간에 밀리초가 표시되고 재생 버튼 양쪽에 프레임 이동 버튼이 생깁니다.",
        "오른쪽 버튼을 한 번 눌러 다음 프레임으로 이동하세요. 예시 영상은 00:02.284를 가리킵니다. 두 번째 영상에서는 같은 시간보다 같은 자세를 찾으세요.",
        "움직임이 빠르면 속도 숫자를 누르고 Video Speed에서 0.6×를 선택해 보세요. 천천히 재생하다가 확인할 장면 근처에서 멈춥니다.",
        "다시 볼 장면에 깃발 버튼으로 체크포인트를 남기세요. 체크포인트 개수를 누르면 목록에서 저장한 장면으로 돌아갈 수 있습니다.",
      ],
      more: "두 영상에서 발이 닿는 순간 맞추기",
      tip: "촬영 시작 시각이 다르면 재생 시간이 같아도 자세는 다릅니다. 발끝이 처음 바닥에 닿는 프레임을 각각 찾아 무릎의 각도를 비교하세요.",
    },
    "watch-two-youtube-videos-iphone-ipad": {
      note: "예시 화면은 iPhone 17 Pro 시뮬레이터의 영어 환경에서 Blender의 Big Buck Bunny와 Sintel을 재생한 모습입니다. YouTube의 전송 방식, 광고, 로그인 조건, 콘텐츠 보호에 따라 다른 영상은 열리지 않을 수 있습니다.",
      summary: "iPhone이나 iPad에서 첫 번째 YouTube 영상을 아래 칸에 띄운 뒤 위쪽 웹페이지에서 두 번째 영상을 재생합니다. Premium과 별도 재생이 가능한 영상이 필요합니다.",
      answer: "위쪽 웹페이지에서 첫 영상을 재생하고 Mini Player를 눌러 아래 빈 칸으로 옮기세요. 아래에서 영상이 재생되는 것을 확인한 뒤 위쪽 주소를 바꿉니다.",
      steps: [
        "위아래 두 칸을 선택합니다. 위쪽 +를 누르고 Web/Stream에서 첫 YouTube 시청 주소를 Webpage로 열어 재생하세요. 아래 칸은 비워 두세요.",
        "주소 옆의 Mini Player를 누릅니다. 숫자는 감지한 항목 수입니다. 제목과 길이, 해상도를 보고 재생 중인 영상과 일치하는 항목을 찾으세요.",
        "항목을 누르면 빈 칸에서 영상이 열립니다. 빈 칸이 없으면 Choose Playback Location에서 어느 칸을 바꿀지 선택하세요.",
        "아래 영상은 그대로 두고 위쪽 주소 표시줄에서 Web/Stream으로 두 번째 시청 주소를 엽니다. 예시에서는 위에서 Sintel이, 아래에서 Big Buck Bunny가 재생됩니다.",
      ],
      more: "주소를 바꾸면 첫 영상이 멈출 때",
      tip: "아래 칸에서 첫 영상이 따로 재생되는지 먼저 확인하세요. 목록에 영상이 있어도 광고나 로그인 조건, 재생 제한 때문에 별도로 열리지 않을 수 있습니다.",
    },
  },
  fr: {
    "browse-two-websites-android": {
      summary: "Sur Android, gardez un article en haut de l’écran et consultez une seconde page en dessous. Chaque page défile séparément dans Split Screen Player.",
      answer: "La navigation web nécessite VIP. Choisissez deux cases. Dans chacune, touchez +, puis Web/stream, et ouvrez une adresse en mode Web. Les deux pages restent dans le lecteur.",
      steps: [
        "Sur un téléphone tenu à la verticale, choisissez les deux cases superposées encadrées dans la capture. Chaque page occupe ainsi toute la largeur de l’écran.",
        "Touchez le + de la case du haut. Dans le menu Open, choisissez Web/stream pour saisir l’adresse de l’article.",
        "Collez l’adresse complète. Sélectionnez Web, puis touchez la flèche à côté de l’adresse. Faites défiler la page jusqu’au passage à comparer.",
        "Touchez le + de la case du bas et ouvrez la seconde adresse de la même façon. Faites défiler cette page pour vérifier que l’article du haut reste au bon endroit.",
      ],
      more: "Retrouver les deux pages plus tard",
      tip: "Un favori permet de rouvrir les deux adresses ensemble. Si un site demande une nouvelle connexion, identifiez-vous sur la page concernée.",
    },
  },
};
