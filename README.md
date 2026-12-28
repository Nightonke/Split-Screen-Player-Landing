# Split Screen Player Landing

Official multilingual static landing page for Split Screen Player, a multi-video player for Mac, iPhone, iPad, and Android.

The site is built with Astro, React, TypeScript, and Tailwind CSS, then deployed to GitHub Pages at https://splitscreenplayer.com.

## Current App Store Baseline

- App: Split Screen Player: 36 Videos
- iPhone and iPad version: 1.0.36
- Updated: December 15, 2026
- App Store Connect (iOS, worldwide), December 18, 2026 — 4.9 / 215 ratings, 115 written reviews
- Google Play Console (default rating), December 18, 2026 — 4.6 / 57 ratings, 36 written reviews
- Mobile editions: play, compare, sync, and export up to 36 videos with 144 layouts
- Mac edition: macOS 12 or later, 67 preset layouts, up to 36 videos, keyboard controls, sync and frame comparison. The Mac App Store link uses `?platform=mac`. Split-screen video export is available on mobile.
- iPhone and iPad highlights include Free Split and Magazine Split (VIP), pose comparison, annotations, full playlist export, audio mix export, and photo/slideshow video export.

### Advanced walkthroughs

The twelve walkthroughs share steps, screenshots and demo references in `src/i18n/advanced/`. English and Simplified Chinese copy lives alongside those definitions. Seven other editions keep translated walkthroughs, additions to existing guides and related homepage and feature copy in `src/i18n/guideReleases/{locale}.json`. Publication is selected separately for each route.

The homepage includes platform comparisons and FAQs. The 30 editions with partial translation catalogs use core dictionaries for `src/i18n/featureDemos.ts`. Demos and tutorial links appear where the corresponding page is available.

Silent H.264 clips and JPEG posters in `public/demos/`
ship with the static site. They require no separate CDN upload. The layout and
motion clips are web encodes of NVideo’s FreeSplitGuide, MagazineSplitGuide,
PoseCompareGuide and VideoAnnotationGuide. The export demos use English and
Simplified Chinese recordings of the 1.0.36 iPhone simulator with two local
playlists. Editions other than Simplified Chinese use the English recordings. The subtitle, clip queue and quick selection clips use NVideo’s
VideoSubtitlesGuide, VideoClipsGuide and PlaylistQuickSelectionGuide.
The Focus Playback demo uses two local recordings. Android PiP shows both
single-pane and full-layout playback on an API 35 emulator. The iOS PiP,
camera and Smart Segments demos cover setup. The export screenshots use
three preset time ranges to illustrate the batch export UI independently
of detection. English screenshots live under `public/images/guides/advanced/`
in separate iOS and Android directories. Only iOS uses the iPhone frame.
The additions to existing guides are in `src/i18n/guideAdditions.ts` and
`src/i18n/guideEditions.ts`.
Update the store rating snapshots in `src/config/appFacts.ts` and this file
together. Rating labels use placeholders independently of core translations.

## Languages

Translation sources cover 39 languages. English uses `/` and other active editions use `/{locale}/`. The keys in `src/i18n/publication.json` select the live editions.

The locale registry in `src/i18n/localeRegistry.json` supplies native labels, language matching, HTML codes, hreflang and reading direction. The English edition uses `hreflang="en"`.

The December 28 plan uses the nine editions with the most clicks from June 18 through December 26, 2026. Each indexed URL had at least 10 clicks of its own. The sitemap contains 42 URLs across English, Japanese, Traditional Chinese, Korean, Spanish, Simplified Chinese, German, French and Russian. Its 33 guides, six homepages and three feature pages retain their original paths. Each language lists its guides at the homepage's `#guides` anchor.

The German, French and Russian homepages remain available for navigation. They and all 18 privacy and terms pages use `noindex, follow` and are excluded from the sitemap and search alternates. This makes 63 HTML content pages in total. The Play Store redirect and 404 page are separate utilities.

Source translations for the following five tutorials exist in all 39 languages.

- Playing multiple videos side by side on Mac (`play-multiple-videos-mac`)
- Synchronizing two videos and comparing frames on Mac (`sync-videos-frame-by-frame-mac`)
- Playing multiple videos on iPhone / iPad (`play-multiple-videos-iphone-ipad`)
- Playing multiple videos on Android (`play-multiple-videos-android`)
- Watching two YouTube videos on iPhone / iPad (`watch-two-youtube-videos-iphone-ipad`)

The publication plan is a reviewed snapshot. A build never changes it in response to traffic. Each entry lists indexable paths relative to the language root. A slash (`/`) includes that edition’s homepage in search. Removing the slash keeps the homepage available for visitors with `noindex, follow`.

Visitors can switch between available translations without automatic redirects. Each page has a self-referencing canonical URL. Search alternates include only indexable translations. The x-default points to English when available and otherwise to the first eligible translation in registry order.

Language suggestions prioritize a saved manual choice over browser language preferences. The message, switch action and close control use the recommended language, with their own HTML language and text direction. Copy lives in `src/i18n/languageSuggestion.ts`. Dismissing a suggestion hides further suggestions for that browsing session; a page only offers translations that have been published.

The shared `src/components/LanguagePicker.astro` renders a three-column picker on desktop, two columns on phones, and one column at 360px or narrower, with native names, names in the current page language, decorative SVG flags, and a selected-language marker. Search matches native/English/current-language names and locale codes, ignoring accents. Header and footer use the same component; Escape and outside clicks close it, and static language links remain usable without JavaScript. Guide pages only list their published translations.

Picker UI labels are in `src/i18n/languagePicker.ts`; flag mappings are in the locale registry. SVGs are served locally from `public/images/flags/`, with the flag-icons MIT license included.

### Maintaining translations

- The original nine editions retain their existing content sources. Additional core editions use checked-in dictionaries in `src/i18n/coreTranslations/`; missing source strings fail the build.
- Translation generation is a manual, network-dependent authoring step. Builds and visitors never call a translation service. The initial drafts use Google translation with protected product facts; matching interface labels were aligned with NVideo. Native-language editorial review is still recommended, especially for legal copy.
- `scripts/translation-context.json` disambiguates short UI phrases such as Home, Menu, global controls and screen orientation without changing their source keys. Product names and parameters are protected as readable HTML during translation.
- Export current English copy, then generate only missing entries for selected languages:

```bash
node scripts/export-core-source.mjs /tmp/ssp-core-source.json
python3 scripts/generate-core-translations.py /tmp/ssp-core-source.json it ar
npm run build
```

Omit the language arguments to generate all additional core editions. Existing entries and manual corrections are preserved. Review generated text, Markdown headings, product terminology and parameters before release; the generator stops on service rate limits or altered protected facts.

### Publishing individual guides

`src/i18n/guideAvailability.json` describes translation inventory. An `"all"` value enables the legacy source catalog. Other languages list available slugs. For advanced walkthroughs, `src/i18n/guideRollout.json` specifies the languages with complete sources for each article. A guide needs both a completed translation and a `guides/{slug}` entry in the language's `src/i18n/publication.json` list.

To pause a detail page, remove its relative path from the list. To pause a language, remove its key. Keep translations for later restoration at their original paths. A local guide can remain live when its English original is paused. Build checks compare the exact HTML and sitemap inventories against this plan. See [the editorial checklist](docs/guide-editing.md) before adding a page.

For a new language, add a complete `CatalogGuide` JSON document with translated keywords at `src/i18n/guideTranslations/{locale}/{slug}.json`. Use the original English slug. Register it in the availability array and select its path in the publication plan once reviewed. Missing files fail the build.

To author additional guide translations:

```bash
node scripts/export-guide-source.mjs /tmp/ssp-guide-source.json \
  play-multiple-videos-iphone-ipad play-multiple-videos-android watch-two-youtube-videos-iphone-ipad
python3 scripts/generate-guide-translations.py /tmp/ssp-guide-source.json it ar
```

Omit locale arguments for all 30 additional editions. The generator preserves existing pages and does not change publication availability. It translates complete articles, including metadata, FAQ, screenshot captions, alt text and keywords; filenames, slugs, platform identifiers, credits and image geometry remain intact. `scripts/guide-translation-context.json` clarifies ambiguous English phrases before translation. Each document's `_translation.sourceDigest` records the English source version; source changes fail validation so existing translations can be reviewed deliberately. Keep manual corrections when refreshing a page. Translation drafts are machine-assisted and have not had native editorial review in every language. Screenshots retain the English app interface.

The homepage lists every published guide in its language. Article links, recommendations and the language menu follow the published selection. If a related guide is paused, preserve useful instructions as plain text.

`npm run build` verifies translation completeness, source freshness, facts and placeholders, generated guide routes, core and guide metadata, reciprocal alternates, page direction, sitemap coverage and internal links. `npm run check:localization` reruns these checks against an existing build.

## Related app recommendation

Homepages recommend ClipDock after the main feature chapters.
`src/i18n/clipDock.ts` covers all 39 source languages. Its links match ClipDock’s nine
published languages and otherwise lead to its English homepage. The iOS local-file
and display-transform tutorials also contain contextual links to ClipDock's
transcode and resize articles, where those tutorials are published. Both apps
are used separately: users save prepared files, then import them into Split Screen
Player. Recommendations are static HTML links and do not change indexing metadata.

## Tech Stack

- Astro 5
- React 19
- TypeScript
- Tailwind CSS
- Framer Motion

## Local Development

Requirements:

- Node.js 18.17 or newer
- npm

Commands:

```bash
npm install
npm run dev
```

The development server runs at `http://localhost:4321`.

## Production

```bash
npm run build
npm run preview
```

The production build is written to `dist/`.

## Content Map

Primary localized content lives in:

- `src/i18n/content.ts`
- `src/i18n/locales.ts`

Legacy config files in `src/config/` re-export or mirror the English content for compatibility with older helper code.

Static assets live in:

- `public/assets/favicon.png`
- `public/assets/videos/app-preview-iphone.mp4`
- `public/assets/videos/app-preview-iphone-poster.jpg`
- `public/assets/chapters/`
- `public/assets/features/`
- `public/assets/use-cases/`

Large images and videos are delivered from the Cloudflare R2 custom domain
configured in `src/config/media.ts`. The copies under `public/assets/` remain
available for rollback. To build against the local copies instead, set
`PUBLIC_MEDIA_BASE_URL=/assets`.

Cloudflare Redirect Rules send mainland China requests to the existing Tencent
Cloud Hong Kong CDN; other regions read from R2. Publishing and verification
steps are documented in [the media deployment guide](infrastructure/media-cdn/README.md).

Legal page copy is generated from `src/i18n/content.ts`.

## App Store Data

The source copy is aligned with `/Users/mac/Documents/NVideoAppStore/metadata/` and current public App Store lookup data for app ID `6758291951`.

The iPhone app preview video is converted from `/Users/mac/Documents/preview.mov` for web delivery.

## Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds the Astro site and deploys `dist/` to GitHub Pages.

The custom domain is configured in `public/CNAME`.

## License

MIT. See `LICENSE`.

Cloudflare 的 `Cache public R2 media` 规则只匹配上述公开素材域名和目录，将资源设为 Eligible for cache，并遵循对象的 Cache-Control。缓存后的完整视频和 206 分段响应需同时通过 SHA-256 与 CORS 检查。
