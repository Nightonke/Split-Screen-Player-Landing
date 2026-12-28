import type { FeatureSection, RichFeaturePage } from "../featureDetails";
import type { FeatureDemo } from "../featureDemos";
import type { Locale } from "../locales";
import type { MarketingDetailPage } from "../marketing";

type Pair = [title: string, description: string];
type SectionCopy = { heading: Pair; items: Pair[]; note?: string };
interface FeatureReview {
  title: string;
  seoTitle: string;
  kindLabel?: string;
  lead: string;
  closing: Pair;
  sections: SectionCopy[];
  demo?: Pair;
  bullets?: Pair[];
  scope: string;
}

const player: FeatureReview = {
  title: "Play two videos side by side or build a grid",
  seoTitle: "Multi-Video Player for iPhone, iPad and Android | Split Screen Player",
  lead: "Choose a layout, then open a different video in each pane. You can watch up to 36 clips at once, pause a single angle and choose which recording to hear.",
  scope: "The 144 presets are available on iPhone, iPad and Android. The number of videos that play smoothly depends on the device, resolution and format.",
  demo: ["Place each video yourself or let the next clip fill a gap", "In the iPhone and iPad layout picker, choose Free Split to position each clip. Choose Magazine Split to replace clips as they finish."],
  closing: ["Start with a two-pane layout", "Tap + in each empty pane and choose a clip. If both clips play in sequence, open the second one from the pane that is still empty."],
  sections: [
    { heading: ["Pick a layout that fits your footage", "Try two rows for wide shots on a phone. If you need more room for one angle, adjust the divider before making a custom layout."], items: [
      ["Find a preset", "Filter the 144 presets by column count (1–7) and orientation. Save the layouts you often use as favorites."],
      ["Make a custom layout", "Add or remove panes, drag them into place and resize them by the corners. Using a custom layout requires a membership."],
      ["Adjust one edge", "With a membership, drag the yellow divider between panes to resize them. The change stays on this device."],
      ["Reuse a layout", "On iPhone and iPad, import a layout you copied to the clipboard."],
    ] },
    { heading: ["Keep the main angle large on iPad", "Give the wide shot most of the screen and keep the close-ups alongside it. Each pane has its own playback controls."], items: [
      ["Two angles or a grid", "Begin with two recordings. Add a pane for each angle you need, up to 36."],
      ["Portrait or landscape", "Choose a layout that matches how you hold the device and the shape of the recordings."],
      ["Independent playback", "Pause one clip, change its framing or mark a checkpoint without losing sight of the others."],
    ] },
    { heading: ["Show the full iPhone or iPad layout on a larger display", "With AirPlay or a compatible cable, viewers can see all the angles while you control playback on the device."], items: [
      ["Connect the display", "Start AirPlay screen mirroring or attach the wired display."],
      ["Select the views", "Open your clips and pick a layout. Check that every pane is visible on the second screen."],
      ["Correct a sideways picture", "Use automatic orientation or choose a fixed rotation for the external display."],
      ["Check the edges", "Adjust the margins and choose whether viewers see pane numbers, filenames, progress and time."],
    ] },
    { heading: ["Adjust playback on iPhone and iPad", "For a frame-by-frame review, show milliseconds and shorten the seek interval. For a long recording, a percentage jump may be quicker."], items: [
      ["Time and seeking", "Choose jumps in seconds or percentages, display milliseconds, remember the last position and enable checkpoints."],
      ["File formats", "For files such as MKV, FLV, F4V, RMVB, AVI, WebM and WMV, try the alternate player."],
      ["Framing and gestures", "Remember Fit or Fill for each clip, rotate the picture, pan or zoom from 50% to 500%. Choose what a double tap or swipe does."],
      ["Audio", "Start muted, adjust individual volumes, normalize loud recordings or keep audio playing in the background."],
      ["Playback shortcuts", "Choose the speed for a long press, turn on frame previews and decide when to show the previous and next buttons."],
      ["Sample a long recording", "With VIP, choose several sections to sample and set their lengths or start positions."],
    ] },
    { heading: ["Change just one video", "Turn off linked controls and tap the picture you want to adjust. The other panes stay in view."], items: [
      ["Playback", "Pause, drag the timeline, jump forward or back, or change speed."],
      ["Playlist", "Open the list to replace a clip, or move to the previous or next item."],
      ["Picture and sound", "Mute this pane, fit or fill the frame, rotate the picture, zoom or move it."],
      ["Checkpoints", "Mark a moment, jump to the next marker or pick a saved position from the list."],
      ["Floating controls", "Move the panel to an edge and collapse it when it covers the action."],
    ] },
  ],
};

const playerDe: FeatureReview = {
  title: "Zwei Videos nebeneinander oder mehrere im Raster abspielen",
  seoTitle: "Mehrere Videos gleichzeitig auf iPhone, iPad und Android abspielen",
  lead: "Öffne in jedem Feld eine eigene Aufnahme. Du kannst bis zu 36 Videos gleichzeitig sehen, eine Perspektive anhalten und den Ton einer anderen hören.",
  scope: "Auf iPhone, iPad und Android stehen 144 Layouts zur Auswahl. Wie viele Videos flüssig laufen, hängt vom Gerät, von der Auflösung und vom Dateiformat ab.",
  demo: ["Videos frei platzieren oder Lücken automatisch füllen", "Auf dem iPhone und iPad kannst du die Position jedes Videos selbst wählen oder frei werdende Plätze automatisch nachbesetzen lassen."],
  bullets: [
    ["Freie Aufteilung", "Verschiebe die Videos und ziehe sie auf die gewünschte Größe. Speichere das Layout als Lesezeichen."],
    ["Magazinansicht", "Sobald ein Clip endet, rückt der nächste nach. Du kannst das Layout ändern oder fixieren."],
  ],
  closing: ["Mit zwei Aufnahmen anfangen", "Tippe in jedem der beiden Felder auf + und wähle je ein Video. Laufen sie nacheinander, öffne das zweite Video erneut im leeren Feld."],
  sections: [
    { heading: ["Welches Layout passt zu deinen Videos?", "Zwei breite Aufnahmen passen auf einem hochkant gehaltenen Smartphone gut übereinander. Für mehr Platz auf einer Seite kannst du die Trennlinie verschieben."], items: [
      ["Ein Layout finden", "Filtere die 144 Vorlagen nach Spaltenzahl (1–7) und Ausrichtung. Häufig genutzte Layouts kannst du als Favoriten speichern."],
      ["Eigenes Layout erstellen", "Füge Felder hinzu, entferne sie oder ziehe die Ecken auf die gewünschte Größe. Für die Wiedergabe mit einem eigenen Layout brauchst du eine Mitgliedschaft."],
      ["Felder vergrößern", "Mit einer Mitgliedschaft kannst du die gelbe Trennlinie zwischen den Feldern verschieben. Die Änderung bleibt auf diesem Gerät gespeichert."],
      ["Layout übernehmen", "Auf dem iPhone und iPad kannst du ein Layout aus der Zwischenablage importieren."],
    ] },
    { heading: ["Die Hauptaufnahme auf dem iPad groß anzeigen", "Gib der Gesamtansicht mehr Platz und ordne die Nahaufnahmen daneben an."], items: [
      ["Zwei Ansichten oder ein Raster", "Beginne mit zwei Aufnahmen. Ergänze bei Bedarf weitere Blickwinkel, bis zu 36 insgesamt."],
      ["Hoch- und Querformat", "Wähle die Ausrichtung passend zum Gerät und zum Bildformat deiner Aufnahmen."],
      ["Einzelne Felder bedienen", "Halte einen Clip an, verschiebe den Bildausschnitt oder setze eine Markierung, während die anderen Aufnahmen sichtbar bleiben."],
    ] },
    { heading: ["Alle Perspektiven auf einem zweiten Bildschirm zeigen", "Über AirPlay oder ein geeignetes Kabel kannst du die ganze Aufteilung zeigen und die Wiedergabe auf dem iPhone oder iPad steuern."], items: [
      ["Bildschirm verbinden", "Starte die Bildschirmsynchronisierung per AirPlay oder schließe das Display per Kabel an."],
      ["Videos öffnen", "Wähle das Layout und prüfe, ob alle Aufnahmen auf dem zweiten Bildschirm zu sehen sind."],
      ["Ausrichtung ändern", "Steht das Bild auf der Seite, wähle die automatische Ausrichtung oder drehe die Ausgabe um einen festen Winkel."],
      ["Bildränder prüfen", "Passe die Ränder an und wähle, ob Feldnummern, Dateinamen, Fortschritt und Zeit eingeblendet werden."],
    ], note: "In den Einstellungen für den externen Bildschirm findest du auch die Anleitung zur Wiedergabe von 36 Videos." },
    { heading: ["Wiedergabe auf dem iPhone und iPad anpassen", "Für kurze Bewegungen sind Millisekunden und kleine Zeitsprünge hilfreich. Bei langen Aufnahmen kommst du mit prozentualen Sprüngen schneller ans Ziel."], items: [
      ["Zeitsprünge", "Lege Sprünge in Sekunden oder Prozent fest. Blende Millisekunden ein, merke dir die letzte Position oder aktiviere Markierungen."],
      ["Dateiformate", "Probiere für MKV, FLV, F4V, RMVB, AVI, WebM oder WMV den alternativen Player aus."],
      ["Bildausschnitt", "Du kannst die Skalierung pro Video speichern, das Bild drehen, verschieben oder von 50 % auf 500 % vergrößern. Auch Doppeltippen und Wischen lassen sich belegen."],
      ["Ton", "Starte stumm, regle die Lautstärke jeder Aufnahme, gleiche Lautstärkeunterschiede aus oder lasse den Ton im Hintergrund weiterlaufen."],
      ["Bedienelemente", "Lege das Tempo beim Gedrückthalten fest, aktiviere die Einzelbildvorschau und wähle, wann die Tasten für den Titelwechsel erscheinen."],
      ["Ausschnitte prüfen", "Mit VIP kannst du mehrere Abschnitte einer Aufnahme anspielen und deren Länge oder Startposition bestimmen."],
    ] },
    { heading: ["Nur eine Aufnahme ändern", "Schalte die gekoppelte Steuerung aus und tippe auf das gewünschte Bild. Die anderen Videos bleiben sichtbar."], items: [
      ["Wiedergabe", "Pausiere das Video, ziehe den Zeitregler, springe vor oder zurück oder ändere das Tempo."],
      ["Wiedergabeliste", "Öffne die Liste, ersetze einen Clip oder wechsle zum vorherigen oder nächsten Video."],
      ["Bild und Ton", "Schalte das Feld stumm, passe das Bild ein oder fülle den Rahmen. Du kannst das Bild auch drehen, vergrößern und verschieben."],
      ["Markierungen", "Markiere eine Stelle, springe zur nächsten Markierung oder wähle einen Eintrag aus der Liste."],
      ["Verschiebbare Steuerung", "Ziehe das Bedienfeld an den Rand und klappe es ein, wenn es die Szene verdeckt."],
    ] },
  ],
};

const streams: FeatureReview = {
  title: "Watch live streams side by side",
  kindLabel: "IPTV and live streams",
  seoTitle: "IPTV and Xtream on iPhone and iPad · HLS and RTSP on Android and iOS",
  lead: "Open two live feeds or place a recording beside a stream. For a direct HLS, M3U8 or RTSP link, use the stream option on iPhone, iPad or Android.",
  scope: "IPTV channel lists, Xtream Codes accounts and downloads from supported web pages are available on iPhone and iPad. On Android, use a direct stream URL.",
  closing: ["Check one stream before adding the next", "If a feed fails to open, check the address and your access to the source. Once it plays, open the next feed in a separate pane."],
  sections: [
    { heading: ["Which source do you have?", "A channel login, a direct stream URL and a web page open in different ways. Start with the information your provider gave you."], items: [
      ["Direct HLS or RTSP link", "Paste a stream URL rather than the address of the page around the video. On iPhone and iPad you can enter several URLs, one per line."],
      ["IPTV or Xtream Codes on iPhone and iPad", "Open your IPTV list or sign in to your Xtream account. Search for a channel and choose where to play it."],
      ["Web page", "If the address opens a page with a video embedded in it, choose web browsing. Playback depends on the site and any sign-in restrictions."],
      ["Images", "Keep a reference image beside a feed or play a folder as a slideshow. Choose the order and time per image."],
      ["PDF", "Leave a diagram beside a recording and use the thumbnails or page number to jump to a different page."],
      ["Audio", "Listen to a separate audio file or mute the feeds you do not need to hear."],
    ], note: "Web browsing, image playback and PDF viewing require a membership. A channel provider may also require its own account." },
    { heading: ["Open two sources in separate panes", "For a live camera beside a saved recording, start with a two-pane layout."], items: [
      ["Open the live feed", "Tap + in the first pane. Choose Web/Stream on iPhone or iPad, or Web/stream on Android. Select the stream option and enter the direct address."],
      ["Wait for the first picture", "Check that the feed plays before opening a second source. A login page is a sign to check the provider’s instructions."],
      ["Add the recording", "Tap + in the empty pane and choose a local video. Adjust its playback position without closing the live feed."],
      ["Save the pairing", "On iPhone and iPad, saving a bookmark is free and restoring it requires VIP. On Android, both actions require Premium."],
    ] },
  ],
};

export function featureReview(locale: Locale, slug: string): FeatureReview | undefined {
  if (slug === "multi-video-player") return locale === "en-US" ? player : locale === "de" ? playerDe : undefined;
  if (locale === "en-US" && slug === "iptv-streaming") return streams;
}

export function editSections(original: RichFeaturePage, review: FeatureReview): RichFeaturePage {
  if (review.sections.length !== original.sections.length) throw new Error("Feature section count changed");
  const sections = original.sections.map((section, index): FeatureSection => {
    const { heading, items, note } = review.sections[index];
    const previous = section.cards ?? section.steps;
    if (items.length !== previous?.length) throw new Error("Check feature illustrations for " + section.kicker);
    const entries = items.map(([title, description], i) => ({ ...previous[i], title, description }));
    return { ...section, title: heading[0], description: heading[1], note: note ?? section.note,
      ...(section.cards ? { cards: entries } : { steps: entries }) };
  });
  return { ...original, sections };
}

export function editPage(page: MarketingDetailPage, copy: FeatureReview): MarketingDetailPage {
  return { ...page, kindLabel: copy.kindLabel ?? page.kindLabel, title: copy.title, seoTitle: copy.seoTitle, metaDescription: copy.lead,
    intro: copy.lead, closingTitle: copy.closing[0], closingDescription: copy.closing[1] };
}

export function editDemo(demo: FeatureDemo, copy: FeatureReview): FeatureDemo {
  return copy.demo ? { ...demo, detailTitle: copy.demo[0], detailIntro: copy.demo[1], bullets: copy.bullets ?? demo.bullets } : demo;
}
