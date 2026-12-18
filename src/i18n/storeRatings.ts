import { appFacts } from "@config/appFacts";
import type { Locale } from "./locales";

const appStoreCopy = {
  "en-US": "{score} ★ from {count} ratings",
  "zh-Hans": "{score} ★ · {count} 个评分",
  "zh-Hant": "{score} ★ · {count} 個評分",
  ja: "{count}件の評価で {score} ★",
  ko: "평가 {count}개에서 {score} ★",
  fr: "{score} ★ sur {count} notes",
  de: "{score} ★ aus {count} Bewertungen",
  es: "{score} ★ de {count} valoraciones",
  "pt-BR": "{score} ★ em {count} avaliações",
  ar: "{score} ★ من {count} تقييمًا",
  bg: "{score} ★ от {count} оценки",
  bn: "{score} ★ {count} রেটিং থেকে",
  ca: "{score} ★ de {count} valoracions",
  cs: "{score} ★ z {count} hodnocení",
  da: "{score} ★ fra {count} bedømmelser",
  el: "{score} ★ από {count} αξιολογήσεις",
  fa: "{score} ★ از {count} رتبه بندی",
  fi: "{score} ★ alkaen {count} arvioita",
  fil: "{score} ★ mula sa {count} rating",
  he: "{score} ★ מתוך {count} דירוגים",
  hi: "{score} ★ {count} रेटिंग से",
  hr: "{score} ★ od {count} ocjena",
  hu: "{score} ★ {count} értékelésből",
  id: "{score} ★ dari {count} peringkat",
  it: "{score} ★ da {count} valutazioni",
  kk: "{count} рейтингтен {score} ★",
  ms: "{score} ★ daripada {count} penilaian",
  nb: "{score} ★ fra {count} vurderinger",
  nl: "{score} ★ uit {count} beoordelingen",
  pl: "{score} ★ z {count} ocen",
  "pt-PT": "{score} ★ de {count} avaliações",
  ro: "{score} ★ din {count} de evaluări",
  ru: "{score} ★ из {count} оценок",
  sv: "{score} ★ från {count} betyg",
  th: "{score} ★ จากการให้คะแนน {count} รายการ",
  tr: "{score} ★ {count} değerlendirmeden",
  uk: "{score} ★ із {count} оцінок",
  ur: "{score} ★ {count} درجہ بندیوں سے",
  vi: "{score} ★ từ {count} xếp hạng",
} satisfies Record<Locale, string>;

const googlePlayCopy = {
  "en-US": "{score} ★ from {count} reviews",
  "zh-Hans": "{score} ★ · {count} 个评价",
  "zh-Hant": "{score} ★ · {count} 個評價",
  ja: "{count}件のレビューで {score} ★",
  ko: "리뷰 {count}개에서 {score} ★",
  fr: "{score} ★ sur {count} avis",
  de: "{score} ★ aus {count} Rezensionen",
  es: "{score} ★ de {count} reseñas",
  "pt-BR": "{score} ★ em {count} avaliações",
  ar: "{score} ★ من {count} مراجعة",
  bg: "{score} ★ от {count} отзива",
  bn: "{count}টি রিভিউতে {score} ★",
  ca: "{score} ★ de {count} ressenyes",
  cs: "{score} ★ z {count} recenzí",
  da: "{score} ★ fra {count} anmeldelser",
  el: "{score} ★ από {count} κριτικές",
  fa: "{score} ★ از {count} نظر",
  fi: "{score} ★ · {count} arvostelua",
  fil: "{score} ★ mula sa {count} review",
  he: "{score} ★ מתוך {count} ביקורות",
  hi: "{count} समीक्षाओं से {score} ★",
  hr: "{score} ★ · {count} recenzije",
  hu: "{score} ★ · {count} vélemény",
  id: "{score} ★ dari {count} ulasan",
  it: "{score} ★ da {count} recensioni",
  kk: "{score} ★ · {count} пікір",
  ms: "{score} ★ daripada {count} ulasan",
  nb: "{score} ★ fra {count} anmeldelser",
  nl: "{score} ★ uit {count} reviews",
  pl: "{score} ★ · {count} opinie",
  "pt-PT": "{score} ★ em {count} avaliações",
  ro: "{score} ★ din {count} de recenzii",
  ru: "{score} ★ · {count} отзыва",
  sv: "{score} ★ från {count} recensioner",
  th: "{score} ★ จาก {count} รีวิว",
  tr: "{score} ★ · {count} yorum",
  uk: "{score} ★ · {count} відгуки",
  ur: "{count} جائزوں سے {score} ★",
  vi: "{score} ★ từ {count} bài đánh giá",
} satisfies Record<Locale, string>;

export function getGooglePlayRatingText(locale: Locale) {
  const { score, reviewCount } = appFacts.googlePlayRating;
  return `Google Play · ${googlePlayCopy[locale]
    .replace("{score}", String(score))
    .replace("{count}", String(reviewCount))}`;
}


export function getAppStoreRatingText(locale: Locale) {
  const { score, count } = appFacts.rating;
  return `App Store · ${appStoreCopy[locale].replace("{score}", String(score)).replace("{count}", String(count))}`;
}
