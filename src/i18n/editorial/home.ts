import type { Locale } from "../locales";

type Section = [heading: string, description: string];
interface HomeCopy {
  title: string;
  lead: string;
  faqHeading: string;
  chapters: Record<"play" | "control" | "align" | "export" | "streams", Section>;
  examples: Section;
  sports: string;
  angles: string;
  study: string;
  mac: string;
  close: Section;
}

// Each edition has its own examples. Platform limits and translated app labels
// still come from the common product data and release notes.
export const homeCopy: Partial<Record<Locale, HomeCopy>> = {
  "en-US": {
    title: "Play videos\nside by side",
    lead: "Compare two takes or watch up to 36 videos on one screen. Pause one angle, listen to another and line up the moment you want to see.",
    faqHeading: "Devices, playback and pricing",
    chapters: {
      play: ["Start with two recordings", "Stack two wide clips on a phone held upright. For a front view and a side view, turn the screen sideways and give each recording half the screen."],
      control: ["Pause one angle or stop them all", "Tap a video to adjust its speed or sound. With a membership, you can pause every angle at once from the main toolbar."],
      align: ["Match the moment the ball hits the floor", "Two cameras rarely start together. Find the bounce in each recording and set a sync point there. Now you can replay the approach from both sides."],
      export: ["Save a side-by-side video", "On iPhone, iPad or Android, choose compatible local clips and export the layout as one video. Pick the audio you want to keep. Split-screen video export is unavailable on Mac."],
      streams: ["Watch a stream beside a recording", "Open an HLS, M3U8 or RTSP link on iPhone, iPad or Android. On iPhone and iPad you can also choose channels from an IPTV list, sign in with Xtream Codes or download supported web videos."],
    },
    examples: ["What to look for in a second angle", "Keep the reference still while you replay the part you want to check."],
    sports: "Pause each jump just before takeoff. Compare how far the knees bend.",
    angles: "Watch the same passage from the front and above to see what each hand is doing.",
    study: "Leave the score or a page of notes open beside the lesson while you replay a difficult bar.",
    mac: "Choose from 67 layouts. Open two files with ⌘O, then press Space to pause the selected video or ⌘Return to pause them all.",
    close: ["Try two clips from your library", "Choose a two-pane layout and open one clip in each pane. The original files stay separate."],
  },
  "zh-Hans": {
    title: "几段视频\n放在一起看",
    lead: "左边放示范，右边放自己的录像。单独放慢一边，也可以让两个画面从同一个动作开始播放。一块屏幕最多能放 36 段视频。",
    faqHeading: "支持哪些设备，哪些功能需要会员？",
    chapters: {
      play: ["先给每段视频留一个位置", "手机竖着拿，两段横拍视频上下放，看得更清楚。要对比两段竖拍录像，就选左右两格，各放一段。"],
      control: ["只停一边，或一起暂停", "想看清落脚的位置，点那段视频单独暂停。每段的声音和速度也能分开调。会员可以用主操作栏的一键暂停，同时定格所有机位。"],
      align: ["把两个机位对到同一刻", "一台相机早开了几秒也没关系。分别找到球拍碰到球的那一帧，在两段视频里各设一个同步点，再一起回放。"],
      export: ["把对比画面发给教练", "在 iPhone、iPad 和安卓设备上，选好能导出的本地视频，再选要保留的声音，就能把分屏画面存成一个视频文件。Mac 版暂不支持分屏视频导出。"],
      streams: ["直播和本地录像可以并排看", "iPhone、iPad 和安卓设备都可以打开 HLS、M3U8 和 RTSP 链接。iPhone 和 iPad 还可以导入 IPTV 频道列表、用 Xtream Codes 登录，以及下载支持的网页视频。"],
    },
    examples: ["多看一个角度，能发现什么", "同一个动作，从正面和侧面看，能看到的细节不一样。"],
    sports: "把两次起跳停在脚尖离地前，看看膝盖弯曲的幅度有什么不同。",
    angles: "上方看指法，侧面看手腕。反复播放同一小节时，只保留一个机位的声音。",
    study: "一边放课程，一边打开讲义。听到不懂的地方，停下来对照原文。",
    mac: "Mac 版有 67 种布局。按 ⌘O 选择两个文件。按空格键暂停选中的视频，按 ⌘Return 一起暂停。",
    close: ["从相册里挑两段视频试试", "选一个两格布局，分别点两格的「＋」添加视频。两段原视频会各自保留。"],
  },
  "zh-Hant": {
    title: "把兩段影片\n放在一起看",
    lead: "一邊看示範，一邊重播自己的練習。可以只調慢其中一段，或讓幾個角度從同一刻開始播放。單一畫面最多能放 36 段影片。",
    faqHeading: "裝置支援與會員功能",
    chapters: {
      play: ["先選適合影片的版面", "手機直拿時，兩段橫拍影片上下排，畫面會比較大。若兩段都是直拍，試試左右並排。"],
      control: ["想停在哪一格，就點哪一格", "點影片可以單獨暫停、靜音或調整速度。會員可以從工具列一次暫停所有影片，比對同一刻的姿勢。"],
      align: ["從球落地的那一刻開始比對", "兩台相機不必同時按下錄影。先在每段影片找出球碰到地面的畫面，各自設定同步點，再一起重播。"],
      export: ["將兩個角度存成一段影片", "在 iPhone、iPad 或 Android 裝置上，選擇支援匯出的本機影片和要保留的聲音，就能匯出分割畫面。Mac 版目前無法匯出分割畫面影片。"],
      streams: ["並排觀看直播與錄影", "iPhone、iPad 和 Android 都能開啟 HLS、M3U8 與 RTSP 連結。iPhone 和 iPad 還能匯入 IPTV 頻道清單、用 Xtream Codes 登入，以及下載支援的網頁影片。"],
    },
    examples: ["從另一個角度看細節", "把參考畫面停在關鍵位置，再慢慢看自己的動作。"],
    sports: "比對兩次揮拍，看看擊球時手腕和拍面的位置有什麼不同。",
    angles: "正面看左右手怎麼配合，俯拍看手指落在哪個琴鍵上。",
    study: "將講義放在課程旁，聽到例題時，直接對照解題步驟。",
    mac: "Mac 版提供 67 種版面。按 ⌘O 選取兩個檔案，按空白鍵暫停選取的影片，或按 ⌘Return 一起暫停。",
    close: ["挑兩段錄影，並排播放", "選擇兩格版面，分別點兩格的「＋」開啟影片。原始檔案會各自保留。"],
  },
  ja: {
    title: "動画を並べて\n同時に再生",
    lead: "見本の動画と自分の録画を並べ、片方だけを止めたり、同じ動作に合わせて再生したりできます。1画面に最大36本の動画を表示できます。",
    faqHeading: "対応機種と料金について",
    chapters: {
      play: ["動画の向きに合わせて画面を分割", "横長の動画が2本なら、スマートフォンを縦に持って上下に並べます。縦長の動画なら左右に並べると、画面を広く使えます。"],
      control: ["1本だけ止める、すべて止める", "動画をタップすると、その枠の音量や速度を調整できます。すべての動画を同時に止めるには、会員向けの一括停止ボタンを使います。"],
      align: ["ボールが地面に着く瞬間をそろえる", "撮影を始めた時刻が違っても、両方の映像に同じ場面があれば比較できます。それぞれの動画でボールが着地する位置に同期点を設定します。"],
      export: ["分割した画面を1本の動画に保存", "iPhone、iPad、Androidでは、書き出しに対応した端末内の動画と使いたい音声を選びます。Mac版は分割画面の動画書き出しに対応していません。"],
      streams: ["ライブ配信と録画を並べる", "iPhone、iPad、AndroidではHLS、M3U8、RTSPのリンクを開けます。iPhoneとiPadではIPTVのチャンネル一覧やXtream Codesも使えます。対応するWeb動画のダウンロードも可能です。"],
    },
    examples: ["別の角度から動きを見る", "見本を止めておくと、自分の映像で同じ姿勢を探しやすくなります。"],
    sports: "踏み切りの直前で2本の動画を止め、膝の曲がり方を比べます。",
    angles: "正面から両手の動きを見ながら、真上の映像で指の位置を確認します。",
    study: "講義の横に資料を開き、説明を聞きながら図や式を確認します。",
    mac: "Macでは67種類のレイアウトを選べます。⌘Oで2本を開き、スペースキーで選択中の動画を、⌘Returnですべての動画を一時停止します。",
    close: ["まずは手元の動画を2本", "画面を2分割し、それぞれの枠で動画を1本ずつ開きます。元のファイルはそのまま残ります。"],
  },
  ko: {
    title: "영상 두 개를\n나란히 재생",
    lead: "시범 영상과 내 연습 영상을 한 화면에서 비교하세요. 한쪽만 느리게 보거나 같은 동작이 시작되는 순간을 맞출 수 있습니다. 한 화면에 최대 36개까지 재생할 수 있습니다.",
    faqHeading: "지원 기기와 이용 요금",
    chapters: {
      play: ["영상 방향에 맞춰 화면 나누기", "가로로 촬영한 영상 두 개는 휴대전화를 세워 위아래로 배치하세요. 세로 영상 두 개는 좌우로 나란히 놓으면 더 크게 보입니다."],
      control: ["한 장면만 멈추거나 모두 일시 정지하기", "영상 하나를 탭해 그 영상의 재생 속도나 소리를 조절하세요. 멤버십 회원은 도구 모음에서 모든 영상을 한 번에 멈출 수 있습니다."],
      align: ["공이 바닥에 닿는 순간 맞추기", "촬영을 시작한 시간이 달라도 괜찮습니다. 각 영상에서 공이 바닥에 닿는 장면을 찾아 동기화 지점을 지정하세요."],
      export: ["나란히 놓은 영상을 한 파일로 저장", "iPhone, iPad, Android에서는 기기에 저장된 호환 영상과 남길 소리를 골라 분할 화면을 한 파일로 내보낼 수 있습니다. Mac에서는 분할 화면 영상 내보내기를 지원하지 않습니다."],
      streams: ["실시간 방송과 녹화 영상 함께 보기", "iPhone, iPad, Android에서 HLS, M3U8, RTSP 링크를 열 수 있습니다. iPhone과 iPad에서는 IPTV 채널 목록과 Xtream Codes를 사용할 수 있고 지원되는 웹 영상도 내려받을 수 있습니다."],
    },
    examples: ["다른 각도에서 보면 보이는 차이", "시범 영상을 멈춰 두고 내 영상에서 같은 자세를 찾아보세요."],
    sports: "두 번의 점프에서 발이 땅을 떠나기 직전 무릎이 얼마나 굽혀졌는지 비교하세요.",
    angles: "정면 영상으로 양손의 움직임을 보고 위에서 찍은 영상으로 손가락 위치를 확인하세요.",
    study: "강의 옆에 자료를 띄워 설명을 들으며 수식을 따라가세요.",
    mac: "Mac에서는 67가지 레이아웃을 선택할 수 있습니다. ⌘O로 두 파일을 열고 스페이스 바로 선택한 영상만, ⌘Return으로 모든 영상을 멈출 수 있습니다.",
    close: ["영상 두 개로 시작해 보세요", "화면을 두 칸으로 나누고 각 칸에 영상을 하나씩 여세요. 원본 파일은 그대로 남습니다."],
  },
  es: {
    title: "Dos vídeos\nen una pantalla",
    lead: "Compara dos tomas sin cambiar de ventana. Puedes detener una, escuchar la otra o sincronizar el mismo gesto en ambas. El reproductor admite hasta 36 vídeos a la vez.",
    faqHeading: "Dispositivos, reproducción y precios",
    chapters: {
      play: ["Elige cómo colocar las grabaciones", "Si los vídeos son horizontales, sujeta el móvil en vertical y pon uno encima del otro. Para dos vídeos verticales, prueba dos columnas."],
      control: ["Detén una toma o páusalas todas", "Toca un vídeo para ajustar su velocidad o silenciarlo. Con la suscripción puedes pausar todos los vídeos a la vez desde la barra de herramientas."],
      align: ["Haz coincidir el bote de la pelota", "Si una cámara empezó a grabar antes que la otra, busca el instante en que la pelota toca el suelo. Marca ese punto en cada vídeo para sincronizarlos."],
      export: ["Guarda las tomas juntas en un solo vídeo", "En iPhone, iPad y Android, elige grabaciones locales compatibles y el sonido que quieras conservar. En Mac aún no se puede exportar la pantalla dividida como vídeo."],
      streams: ["Mira una emisión junto a una grabación", "Puedes abrir enlaces HLS, M3U8 y RTSP en iPhone, iPad y Android. En iPhone y iPad también puedes cargar listas de canales IPTV, acceder con Xtream Codes y descargar vídeos de sitios compatibles."],
    },
    examples: ["Qué cambia al ver otro ángulo", "Deja la imagen de referencia en pausa mientras buscas el mismo instante en tu grabación."],
    sports: "Compara dos saltos justo antes de despegar. Fíjate en cuánto se flexionan las rodillas.",
    angles: "Mira las manos de frente y usa la toma desde arriba para ver qué teclas pulsa cada dedo.",
    study: "Abre los apuntes junto a la clase y repasa el ejemplo sin perder de vista la fórmula.",
    mac: "En Mac tienes 67 diseños. Abre dos archivos con ⌘O. Pulsa la barra espaciadora para pausar el vídeo seleccionado o ⌘Return para pausarlos todos.",
    close: ["Empieza con dos grabaciones", "Elige un diseño de dos espacios y abre un vídeo en cada uno. Los archivos originales se conservan por separado."],
  },
};

type Faq = { question: string; answer: string };
type Help = {
  count: string;
  price: string;
  offline: string;
  questions?: Partial<Record<"count" | "streams" | "export" | "price" | "offline" | "purchase" | "save", string>>;
  purchase?: string;
};
const help: Partial<Record<Locale, Help>> = {
  "en-US": {
    count: "Up to 36. Choose from 144 layouts on iPhone, iPad and Android, or 67 on Mac. If playback stutters, try fewer videos or a lower resolution.",
    price: "Basic playback and some layouts are free. You need a paid plan for layouts and tools marked VIP. The app shows current prices and any trial offers for your store.",
    offline: "You can play videos and view images or PDFs stored on your device. Live streams, IPTV, web pages and downloads need a connection.",
  },
  "zh-Hans": {
    count: "最多 36 段。iPhone、iPad 和安卓有 144 种预设布局，Mac 有 67 种。如果画面开始卡顿，试着少开几段，或换用分辨率低一些的视频。",
    price: "基本播放和部分布局免费。标有 VIP 的布局和工具需要付费，价格和试用安排可以在 App 里查看。",
    offline: "已经存在设备上的视频、图片和 PDF 可以离线打开。看直播、打开网页、使用 IPTV 和下载视频需要联网。",
  },
  "zh-Hant": {
    questions: { export: "可以把幾個畫面匯出成一段影片嗎？", streams: "可以收看 IPTV 或直播嗎？" },
    count: "最多 36 段。iPhone、iPad 和 Android 提供 144 種預設版面，Mac 提供 67 種。播放不順時，試著少開幾段，或改用解析度較低的影片。",
    price: "基本播放和部分版面可以免費使用。標有 VIP 的版面和工具需要付費，價格和試用方案可在 App 內查看。",
    offline: "已儲存在裝置上的影片、圖片和 PDF 可以離線開啟。觀看直播、瀏覽網頁、使用 IPTV 和下載影片都需要網路連線。",
  },
  ja: {
    questions: { count: "何本の動画を同時に再生できますか？", export: "分割画面を1本の動画に書き出せますか？", streams: "IPTVやライブ配信に対応していますか？", price: "無料で使えますか？", offline: "オフラインでも使えますか？", purchase: "iPhoneやiPadで購入したVIPをMacでも使えますか？", save: "動画とレイアウトの保存は無料ですか？" },
    count: "最大36本です。iPhone、iPad、Androidには144種類、Macには67種類のレイアウトがあります。快適に再生できる本数は端末や動画の解像度によって変わります。",
    price: "基本の再生機能と一部のレイアウトは無料です。VIPマークのあるレイアウトやツールは有料です。料金はアプリ内で確認できます。",
    offline: "端末に保存した動画、画像、PDFはオフラインで開けます。Webページの閲覧、ライブ配信、IPTV、動画のダウンロードにはインターネット接続が必要です。",
    purchase: "はい。購入時と同じApple AccountでMac App Storeにサインインします。Mac版の会員画面で「購入内容を復元」を選びます。",
  },
  ko: {
    questions: { count: "영상을 몇 개까지 동시에 볼 수 있나요?", streams: "IPTV나 실시간 방송도 볼 수 있나요?", purchase: "iPhone이나 iPad에서 구매한 VIP를 Mac에서도 쓸 수 있나요?" },
    count: "최대 36개까지 볼 수 있습니다. 기본 레이아웃은 iPhone, iPad, Android에서 144개, Mac에서 67개입니다. 재생이 끊기면 영상 수를 줄이거나 해상도가 낮은 영상을 열어 보세요.",
    price: "기본 재생 기능과 일부 레이아웃은 무료입니다. VIP 표시가 있는 레이아웃과 도구는 유료입니다. 가격과 체험 기간은 앱에서 확인하세요.",
    offline: "기기에 저장한 영상, 이미지, PDF는 오프라인에서 열 수 있습니다. 실시간 방송, IPTV, 웹페이지, 영상 다운로드에는 인터넷 연결이 필요합니다.",
    purchase: "네. VIP를 구매할 때 사용한 Apple 계정으로 Mac App Store에 로그인한 뒤 Mac 앱의 멤버십 화면에서 구매 복원을 선택하세요.",
  },
  es: {
    questions: { count: "¿Cuántos vídeos puedo reproducir a la vez?", streams: "¿Puedo ver canales IPTV o emisiones en directo?", price: "¿Es gratis Split Screen Player?", offline: "¿Puedo usar la app sin conexión?", purchase: "¿Puedo usar en el Mac la compra VIP del iPhone o iPad?" },
    count: "Hasta 36. Hay 144 diseños en iPhone, iPad y Android, y 67 en Mac. La reproducción depende del dispositivo, de la resolución y del formato de los vídeos.",
    price: "La descarga y la reproducción básica son gratuitas. Los diseños y las herramientas con la marca VIP son de pago. Consulta en la app los precios de tu tienda.",
    offline: "Puedes abrir vídeos, imágenes y documentos PDF que ya tengas en el dispositivo. Para navegar, ver emisiones en directo o descargar vídeos de la web necesitas conexión.",
    purchase: "Sí. Inicia sesión en el Mac App Store con la misma cuenta de Apple que usaste para comprar VIP. En la sección de suscripciones de la app, elige la opción para restaurar las compras.",
  },
};

export function reviewFaqs(locale: Locale, source: Faq[]): Faq[] {
  const copy = homeCopy[locale];
  const text = help[locale];
  if (!copy || !text) return source;
  if (source.length !== 9) throw new Error("Check the homepage FAQ order for " + locale);
  const [device, count, output, pip, streams, price, offline, purchase, save] = source;
  const questions = text.questions;
  return [
    locale === "ja" ? { ...device, question: "どの端末で使えますか？" } : device,
    { question: questions?.count ?? count.question, answer: text.count },
    { ...output, question: questions?.export ?? output.question },
    locale === "ja" ? { ...pip, question: "別のアプリを使いながら動画を見られますか？" } : pip,
    { question: questions?.streams ?? streams.question, answer: copy.chapters.streams[1] },
    { question: questions?.price ?? price.question, answer: text.price },
    { question: questions?.offline ?? offline.question, answer: text.offline },
    { question: questions?.purchase ?? purchase.question, answer: text.purchase ?? purchase.answer },
    { ...save, question: questions?.save ?? save.question },
  ];
}
