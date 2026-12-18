import type { Walkthrough } from "./advancedGuides";
import type { Addition } from "./guideAdditions";
import type { GuideUpdates } from "./guideEditions";
import type { Edition } from "./featureDemos";
import type { GuidePage } from "./guides";
import type { GuideLocale } from "./locales";

type Translation = {
  walkthroughs: Record<Walkthrough["slug"], Walkthrough["en-US"]>;
  additions: Partial<Record<GuidePage["slug"], Addition>>;
  updates: GuideUpdates;
  edition: Edition;
};

const translations = import.meta.glob<Translation>("./guideReleases/*.json", { eager: true, import: "default" });

export function getGuideRelease(locale: Exclude<GuideLocale, "en-US" | "zh-Hans">): Translation {
  const edition = translations[`./guideReleases/${locale}.json`];
  if (!edition) throw new Error(`Missing guide release for ${locale}`);
  return edition;
}

// The controls in the shared screen captures are in English.
export const guideLabels = {
  "en-US": { watch: "Watch the demo", close: "Close", note: "", guide: "{name} guide", pip: { ios: "iPhone / iPad PiP guide", android: "Android PiP guide" } },
  "zh-Hans": { watch: "观看操作演示", close: "关闭", note: "步骤截图使用英文界面，正文附对应的英文按钮名。", guide: "{name}教程", pip: { ios: "iPhone / iPad 画中画教程", android: "Android 画中画教程" } },
  "zh-Hant": { watch: "觀看操作示範", close: "關閉", note: "步驟截圖採用英文介面，內文附上對應的英文按鈕名稱。", guide: "{name}教學", pip: { ios: "iPhone / iPad 畫中畫教學", android: "Android 子母畫面教學" } },
  ja: { watch: "操作例を見る", close: "閉じる", note: "スクリーンショットでは英語の画面を使用しています。", guide: "{name}の使い方", pip: { ios: "iPhone / iPad のピクチャ・イン・ピクチャ", android: "Android のピクチャー イン ピクチャー" } },
  ko: { watch: "시연 영상 보기", close: "닫기", note: "스크린샷은 영어로 설정한 화면입니다.", guide: "{name} 사용법", pip: { ios: "iPhone / iPad 화면 속 화면 사용법", android: "Android PIP 모드 사용법" } },
  fr: { watch: "Voir la démo", close: "Fermer", note: "Les captures d’écran montrent l’interface en anglais.", guide: "Guide · {name}", pip: { ios: "Image dans l’image sur iPhone / iPad", android: "Picture-in-picture sur Android" } },
  de: { watch: "Demo ansehen", close: "Schließen", note: "Die Bildschirmfotos zeigen die englische Benutzeroberfläche.", guide: "Anleitung · {name}", pip: { ios: "Bild-in-Bild auf iPhone / iPad", android: "Bild im Bild auf Android" } },
  es: { watch: "Ver la demostración", close: "Cerrar", note: "Las capturas muestran la interfaz en inglés.", guide: "Guía de {name}", pip: { ios: "Imagen en imagen en iPhone / iPad", android: "Imagen en imagen en Android" } },
  "pt-BR": { watch: "Ver demonstração", close: "Fechar", note: "As capturas de tela mostram a interface em inglês.", guide: "Guia de {name}", pip: { ios: "Picture in Picture no iPhone / iPad", android: "Picture-in-picture no Android" } },
} satisfies Record<GuideLocale, { watch: string; close: string; note: string; guide: string; pip: Record<"ios" | "android", string> }>;
