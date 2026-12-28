import type { Locale } from "../locales";

type Pair = [title: string, description: string];
type FollowUp = {
  replace: string;
  layout: Pair;
  reference: Pair;
  ios?: Pair;
  android: Pair;
};

// The first two topics share the same controls. The last one follows the
// platform in the screenshots, including its own limitations and terminology.
export const mobileDetails: Partial<Record<Locale, FollowUp>> = {
  "en-US": {
    replace: "Picked the wrong clip? Tap its picture, then tap + in the controls to replace it.",
    layout: ["Make room for the wide shot", "If a player’s feet are cut off, try a wider pane or switch to Fit. To give one angle more room, resize its corners in Custom. Using a custom layout requires a membership."],
    reference: ["Read a diagram while the lesson plays", "Open the lesson in one pane. With a membership, you can keep a PDF, an image or a web page open in the other. For a live camera, use the direct HLS (M3U8) or RTSP link."],
    ios: ["Keep watching outside the app", "Picture in Picture on iPhone and iPad shows one compatible video from Photos or Files. To see both angles, return to the app. Live streams and web videos can’t move into this floating window."],
    android: ["Keep the grid visible in another app", "On a supported Android 8.0 or later device, allow Picture in Picture. To float the whole standard layout, leave only videos or empty panes in it. Close any PDFs or web pages first."],
  },
  "zh-Hans": {
    replace: "选错视频时，点一下画面，再点控制栏里的「＋」换一段就行。",
    layout: ["脚尖被裁掉了怎么办", "先把画面调成完整显示。如果还想让主机位占的地方大一些，可以在「自定义」里拖动四角。应用自定义布局需要会员。"],
    reference: ["一边看课，一边翻讲义", "在第二格打开 PDF，翻到老师正在讲的那一页。查看 PDF、图片和网页需要会员。如果另一格要放直播，可以打开 HLS（M3U8）或 RTSP 直链。"],
    ios: ["切到其他 App 后还能看到两格吗？", "iPhone 和 iPad 的画中画一次只显示一段来自「照片」或「文件」的兼容视频。要同时看两个机位，回到播放器即可。直播和网页视频不能放进这个悬浮窗。"],
    android: ["把整组视频放进画中画", "设备需要支持画中画，系统为 Android 8.0 或更新版本，并已允许播放器使用画中画。请选标准布局，只留下视频和空格。打开了网页或 PDF 时，先把它关掉。"],
  },
  "zh-Hant": {
    replace: "想換掉其中一段影片，點一下畫面，再點控制列裡的「＋」重新選取。",
    layout: ["人物的腳被裁掉了怎麼辦？", "先選擇顯示完整畫面。如果想讓其中一格大一點，可以在「自訂」裡拖曳四個角。套用自訂版面需要會員資格。"],
    reference: ["邊看課程邊翻講義", "在另一格開啟 PDF，翻到老師正在講的那一頁。瀏覽 PDF、圖片和網頁需要會員資格。要看直播，可以開啟 HLS（M3U8）或 RTSP 串流連結。"],
    ios: ["切換 App 後可以保留兩個畫面嗎？", "iPhone 和 iPad 的子母畫面一次只能播放一段來自「照片」或「檔案」的相容影片，不支援直播和網頁影片。回到播放器就能繼續比對兩個畫面。"],
    android: ["在其他 App 上方繼續看兩段影片", "請使用支援子母畫面的 Android 8.0 以上裝置，並允許播放器使用子母畫面。要讓整個標準版面浮在上方，各格只能放影片或留白。請先關閉網頁和 PDF。"],
  },
  ja: {
    replace: "動画を入れ替えるには、映像をタップして操作パネルの「＋」を押します。",
    layout: ["足元が画面から切れるとき", "まず映像全体が見える表示に切り替えます。片方の枠だけ大きくするには、カスタム配置で枠の角を動かします。カスタム配置の適用には会員登録が必要です。"],
    reference: ["講義の横に資料を開く", "隣の枠にPDFを開き、講師が説明している図を表示します。PDF、画像、Webページの表示は有料です。ライブ映像にはHLS（M3U8）やRTSPの配信URLを使います。"],
    ios: ["ほかのアプリに切り替えると1本しか見えない", "iPhoneとiPadのピクチャ・イン・ピクチャでは、「写真」か「ファイル」の対応動画を1本だけ再生できます。ライブ配信とWeb動画は対象外です。2本を見比べるにはアプリに戻ります。"],
    android: ["ほかのアプリを開いても2本を見たいとき", "Android 8.0以降の対応端末でピクチャ・イン・ピクチャを許可します。標準の配置を選び、各枠には動画だけを残します。空の枠はそのままで構いません。"],
  },
  ko: {
    replace: "다른 영상으로 바꾸려면 화면을 탭하고 재생 도구에서 +를 누르세요.",
    layout: ["발끝이 잘려 보일 때", "먼저 영상 전체가 보이도록 화면 맞춤을 선택하세요. 한쪽만 더 키우려면 사용자 지정 레이아웃에서 모서리를 드래그하세요. 이 레이아웃을 적용하려면 멤버십이 필요합니다."],
    reference: ["강의 옆에 교재 펼치기", "옆 칸에 PDF를 열고 강사가 설명하는 쪽을 찾으세요. PDF, 이미지, 웹페이지를 보려면 멤버십이 필요합니다. 실시간 영상은 HLS(M3U8) 또는 RTSP 링크로 열 수 있습니다."],
    ios: ["다른 앱을 열면 영상이 하나만 보여요", "iPhone과 iPad의 화면 속 화면은 사진 또는 파일 앱에서 연 호환 영상 하나만 재생합니다. 실시간 방송과 웹 영상은 지원하지 않습니다. 두 영상을 비교하려면 플레이어로 돌아오세요."],
    android: ["다른 앱을 쓰면서 두 영상 보기", "Android 8.0 이상을 실행하는 지원 기기에서 화면 속 화면을 허용하세요. 표준 레이아웃 전체를 띄우려면 각 칸에 영상만 두거나 빈칸으로 남겨 두세요. 웹페이지와 PDF는 먼저 닫으세요."],
  },
  es: {
    replace: "Si te has equivocado de vídeo, toca su imagen y pulsa + en los controles para cambiarlo.",
    layout: ["Cuando los pies quedan fuera del encuadre", "Ajusta el vídeo para ver el fotograma entero. Si quieres dejar más sitio a una toma, arrastra las esquinas de su recuadro en un diseño personalizado. Para usar ese diseño necesitas una suscripción."],
    reference: ["Consulta los apuntes sin parar la clase", "Abre un PDF en el otro recuadro y busca la página que explica el profesor. Para ver documentos PDF, imágenes o páginas web necesitas una suscripción. Para una emisión en directo, usa el enlace HLS (M3U8) o RTSP."],
    ios: ["Al cambiar de app solo se ve un vídeo", "En el iPhone y el iPad, Imagen en imagen muestra un solo vídeo compatible de Fotos o Archivos. No admite emisiones en directo ni vídeos web. Vuelve al reproductor para comparar las dos tomas."],
    android: ["Mantén las dos tomas a la vista al cambiar de app", "En un dispositivo compatible con Android 8.0 o posterior, permite el uso de Imagen en imagen. Elige un diseño estándar y cierra las páginas web y los PDF. Puedes dejar recuadros vacíos o con vídeos."],
  },
  de: {
    replace: "Falsche Aufnahme gewählt? Tippe auf das Bild und dann auf das Pluszeichen in der Steuerung, um sie auszutauschen.",
    layout: ["Wenn die Füße im Bild fehlen", "Passe das ganze Bild in das Feld ein. Soll eine Aufnahme mehr Platz bekommen, ziehe in einem eigenen Layout an den Ecken des Feldes. Um das Layout anzuwenden, brauchst du eine Mitgliedschaft."],
    reference: ["Im Skript mitlesen", "Öffne neben dem Kursvideo das PDF und blättere zur passenden Abbildung. Für PDFs, Bilder und Webseiten brauchst du eine Mitgliedschaft. Für eine Liveübertragung kannst du einen HLS- (M3U8) oder RTSP-Link öffnen."],
    ios: ["Beim Wechsel der App bleibt nur ein Video sichtbar", "Auf dem iPhone und iPad zeigt Bild-in-Bild ein einzelnes kompatibles Video aus „Fotos“ oder „Dateien“. Liveübertragungen und Webvideos sind ausgenommen. Kehre zum Vergleich beider Aufnahmen in die App zurück."],
    android: ["Beide Aufnahmen in einer anderen App weitersehen", "Erlaube auf einem unterstützten Gerät ab Android 8.0 die Bild-in-Bild-Wiedergabe. Wähle ein Standardlayout und schließe Webseiten und PDFs. Das gesamte Raster lässt sich einblenden, wenn jedes Feld ein Video zeigt oder leer ist."],
  },
  fr: {
    replace: "Pour changer de vidéo, touchez son image, puis le bouton + dans les commandes de lecture.",
    layout: ["Les pieds sortent du cadre", "Ajustez la vidéo pour voir l’image entière. Pour agrandir une seule case, faites glisser ses coins dans une disposition personnalisée. Un abonnement est nécessaire pour appliquer cette disposition."],
    reference: ["Consulter le support de cours", "Ouvrez le PDF dans la case voisine et cherchez la figure que décrit le professeur. La consultation des PDF, des images et des pages web nécessite un abonnement. Pour un direct, ouvrez le lien HLS (M3U8) ou RTSP."],
    android: ["Garder les deux vidéos visibles en changeant d’application", "Sur un appareil compatible sous Android 8.0 ou version ultérieure, autorisez le mode Image dans l’image. Pour afficher toute la grille, choisissez une disposition standard et fermez les pages web et les PDF. Les cases peuvent rester vides ou contenir des vidéos."],
  },
  ru: {
    replace: "Чтобы заменить запись, коснитесь видео и нажмите «+» на панели управления.",
    layout: ["Что делать, если в кадре не видно ног", "Выберите режим, в котором кадр помещается целиком. Чтобы увеличить одно окно, перетащите его угол в редакторе макетов. Для применения собственного макета нужна подписка."],
    reference: ["Как открыть конспект рядом с лекцией", "Откройте PDF в соседнем окне и найдите рисунок, о котором говорит преподаватель. Для просмотра PDF, изображений и веб-страниц нужна подписка. Прямую трансляцию можно открыть по ссылке HLS (M3U8) или RTSP."],
    ios: ["Почему при переходе в другое приложение видно только одно видео", "На iPhone и iPad режим «Картинка в картинке» показывает одну совместимую запись из приложения «Фото» или «Файлы». Веб-видео и прямые трансляции не поддерживаются. Чтобы сравнить обе записи, вернитесь в плеер."],
    android: ["Как оставить оба видео на экране при смене приложения", "На совместимом устройстве с Android 8.0 или новее разрешите режим «Картинка в картинке». Выберите стандартный макет и закройте веб-страницы и PDF. В окнах должны остаться только видео или пустое место."],
  },
};
