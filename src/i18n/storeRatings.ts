import { appFacts } from "@config/appFacts";
import type { Locale } from "./locales";

const ratingCopy = {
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

export const ratingsScope = {
  "en-US": "Worldwide",
  "zh-Hans": "全球",
  "zh-Hant": "全球",
  ja: "全世界",
  ko: "전 세계",
  fr: "Monde",
  de: "Weltweit",
  es: "Global",
  "pt-BR": "Global",
  ar: "عالميًا",
  bg: "В световен мащаб",
  bn: "বিশ্বব্যাপী",
  ca: "Mundial",
  cs: "Celosvětově",
  da: "Hele verden",
  el: "Παγκοσμίως",
  fa: "سراسر جهان",
  fi: "Maailmanlaajuisesti",
  fil: "Buong mundo",
  he: "כל העולם",
  hi: "दुनिया भर में",
  hr: "Cijeli svijet",
  hu: "Világszerte",
  id: "Seluruh dunia",
  it: "Tutto il mondo",
  kk: "Бүкіл әлем",
  ms: "Seluruh dunia",
  nb: "Hele verden",
  nl: "Wereldwijd",
  pl: "Cały świat",
  "pt-PT": "Global",
  ro: "La nivel global",
  ru: "Весь мир",
  sv: "Hela världen",
  th: "ทั่วโลก",
  tr: "Dünya geneli",
  uk: "Увесь світ",
  ur: "دنیا بھر میں",
  vi: "Toàn cầu",
} satisfies Record<Locale, string>;

function ratingText(locale: Locale, { score, count }: { score: number; count: number }) {
  return ratingCopy[locale].replace("{score}", String(score)).replace("{count}", String(count));
}

export function getGooglePlayRatingText(locale: Locale) {
  return `Google Play · ${ratingText(locale, appFacts.googlePlayRating)}`;
}

export function getAppStoreRatingText(locale: Locale) {
  return `App Store · ${ratingText(locale, appFacts.rating)}`;
}
