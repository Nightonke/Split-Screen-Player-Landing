import { readFile, readdir, access } from "node:fs/promises";
import path from "node:path";
import { createServer } from "vite";

import { availability, indexable, locales, pages, published, registry, route, translations } from "./publication.mjs";

const root = process.cwd();
const dist = path.join(root, "dist");
const site = "https://splitscreenplayer.com";
const corePages = new Set(locales.flatMap(pages).filter(page => !page.startsWith("guides/")));
const sitemap = (await Promise.all((await readdir(dist)).filter(name => /^sitemap.*\.xml$/.test(name)).map(name => readFile(path.join(dist, name), "utf8")))).join("\n");
const attrs = tag => Object.fromEntries([...tag.matchAll(/([\w:-]+)="([^"]*)"/g)].map(match => [match[1], match[2]]));
const errors = [];
const assert = (condition, message) => { if (!condition) errors.push(message); };
const cachedPages = new Map();
const readPage = async pathname => {
  if (!cachedPages.has(pathname)) cachedPages.set(pathname, readFile(path.join(dist, pathname, "index.html"), "utf8").catch(() => null));
  return cachedPages.get(pathname);
};

const layouts = ["free-split", "magazine-split"];
const comparison = ["pose-compare", "annotations"];
// Load the same translated copy as Astro, including dictionaries for partial guide catalogs.
const server = await createServer({ configFile: false, server: { middlewareMode: true }, appType: "custom" });
const editions = new Map();
try {
  const { getEdition } = await server.ssrLoadModule("/src/i18n/featureDemos.ts");
  for (const locale of locales) editions.set(locale, getEdition(locale));
} finally {
  await server.close();
}
// Check the exact output, including withdrawn editions and stale build artifacts.
const expected = new Set(locales.flatMap(locale => pages(locale).filter(page => indexable(locale, page)).map(page => route(locale, page))));
const locations = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => new URL(match[1]))
  .filter(url => !url.pathname.endsWith(".xml"));
assert(locations.length === expected.size, "Incorrect sitemap size");
for (const url of locations) {
  assert(url.origin === site && expected.delete(url.pathname), `Unexpected sitemap entry: ${url}`);
}
for (const pathname of expected) assert(false, `Not in sitemap: ${pathname}`);
const files = await readdir(dist, { recursive: true });
const generated = new Set(files.filter(name => path.basename(name) === "index.html"));
// The Play Store redirect is a utility endpoint outside the content catalog.
const android = await readPage("/android/");
assert(generated.delete("android/index.html") && android?.includes('content="noindex"') &&
  android.includes("https://play.google.com/store/apps/details"), "Missing Android store redirect");
for (const locale of locales) {
  for (const page of pages(locale)) {
    const filename = path.join(route(locale, page).slice(1), "index.html");
    assert(generated.delete(filename), `Missing output: ${filename}`);
  }
}
for (const filename of generated) assert(false, `Unexpected output: ${filename}`);
let checked = 0;
const featureGuides = {
  "features/split-screen-export": ["export-split-screen-video", "export-split-screen-video-android"],
  "features/video-sync-comparison": ["sync-videos-different-start-times", "sync-videos-different-start-times-android"],
  "use-cases/sports-motion-analysis": ["compare-sports-videos-frame-by-frame", "compare-sports-videos-frame-by-frame-android"],
};

for (const locale of locales) {
  const meta = registry[locale];
  const edition = editions.get(locale);
  const demos = {
    "features/multi-video-player": layouts,
    "features/video-sync-comparison": comparison,
    "use-cases/sports-motion-analysis": comparison,
    "features/split-screen-export": [locale === "zh-Hans" ? "export-zh" : "export-en"],
  };
  for (const page of corePages) {
    if (!pages(locale).includes(page)) continue;
    checked++;
    const pathname = route(locale, page);
    const html = await readPage(pathname);
    assert(html, `${pathname}: missing core page`);
    if (!html) continue;
    assert(!html.includes("Android 6"), `${pathname}: obsolete Android requirement`);
    if (page === "") {
      const ios = await readPage(route(locale, "guides/play-multiple-videos-iphone-ipad"));
      if (published(locale, "play-multiple-videos-iphone-ipad")) {
        assert(ios?.includes(edition.bookmarks.ios), `${pathname}: inaccurate iOS bookmark terms`);
      }
    }
    const document = attrs(html.match(/<html\s[^>]*>/)?.[0] ?? "");
    assert(document.lang === meta.htmlLang && document.dir === meta.direction, `${pathname}: incorrect language or direction`);
    assert((html.match(/<h1(?:\s|>)/g) ?? []).length === 1, `${pathname}: expected one main heading`);
    assert(/<title>[^<]+<\/title>/.test(html), `${pathname}: missing title`);
    const description = [...html.matchAll(/<meta\s[^>]+>/g)].map(match => attrs(match[0])).find(tag => tag.name === "description");
    assert(description?.content?.trim(), `${pathname}: missing description`);
    const clips = demos[page] ?? [];
    const viewers = html.match(/<div\s[^>]*\bdata-demo\b[^>]*>/g) ?? [];
    assert(viewers.length === (clips.length ? 1 : 0), `${pathname}: unexpected demo count`);
    for (const clip of clips) {
      for (const extension of ["mp4", "jpg"]) {
        const asset = `/demos/${clip}.${extension}`;
        assert(html.includes(`"${asset}"`), `${pathname}: missing demo reference ${asset}`);
        try { await access(path.join(dist, asset)); }
        catch { errors.push(`${pathname}: missing demo file ${asset}`); }
      }
    }
    if (availability[locale] === "all") {
      for (const slug of featureGuides[page] ?? []) {
        if (!published(locale, slug)) continue;
        assert(html.includes(`href="${route(locale, `guides/${slug}`)}"`), `${pathname}: missing guide ${slug}`);
      }
    }
    if (page === "" || page === "mac") {
      assert(html.includes('href="https://apps.apple.com/app/id6758291951?platform=mac"'), `${pathname}: missing Mac store download`);
      if (page === "") {
        if (availability[locale]) {
          const faq = html.match(/<div class="faq-guides"[^>]*>([\s\S]*?)<\/div>/)?.[1] ?? "";
          for (const platform of ["iphone-ipad", "android"]) {
            const slug = `picture-in-picture-${platform}`;
            const guide = route(locale, `guides/${slug}`);
            assert(faq.includes(`href="${guide}"`) === published(locale, slug), `${pathname}: incorrect PiP link for ${platform}`);
          }
          const previewCount = Math.min(4, pages(locale).filter(page => page.startsWith("guides/")).length);
          assert((html.match(/class="guide-card"/g) ?? []).length === previewCount, `${pathname}: expected ${previewCount} introductory guides`);
        }
        const overview = route(locale, "mac");
        assert(html.includes(`href="${overview}"`) === pages(locale).includes("mac"), `${pathname}: incorrect Mac overview link`);
      } else {
        assert(html.includes('macOS 12') && html.includes("67"), `${pathname}: missing Mac requirements or layouts`);
        for (const slug of ["play-multiple-videos-mac", "sync-videos-frame-by-frame-mac"]) {
          assert(html.includes(`href="${route(locale, `guides/${slug}`)}"`), `${pathname}: missing localized Mac tutorial ${slug}`);
        }
        for (const tag of html.matchAll(/<(?:img|source)\s[^>]+>/g)) {
          const src = attrs(tag[0]).src;
          if (src?.startsWith("/images/mac/")) {
            try { await access(path.join(dist, src)); }
            catch { errors.push(`${pathname}: missing Mac media ${src}`); }
          }
        }
      }
    }
    assert(!/window\.location\.replace|location\.assign/.test(html), `${pathname}: automatic language redirect`);
    assert(!/ZXQ\d|XQZ|>undefined<|>\[object Object\]</.test(html), `${pathname}: unresolved copy`);
    const inSearch = indexable(locale, page);
    const robots = [...html.matchAll(/<meta\s[^>]+>/g)].map(match => attrs(match[0])).find(tag => tag.name === "robots");
    assert(inSearch ? robots?.content?.startsWith("index, follow") : robots?.content === "noindex, follow",
      `${pathname}: robots directive differs from the publication plan`);
    const links = [...html.matchAll(/<link\s[^>]+>/g)].map(match => attrs(match[0]));
    const canonical = links.filter(link => link.rel === "canonical");
    assert(canonical.length === 1 && canonical[0].href === `${site}${pathname}`, `${pathname}: invalid canonical`);
    const alternates = links.filter(link => link.rel === "alternate" && link.hreflang);
    const peers = inSearch ? translations(page) : [];
    assert(alternates.length === (inSearch ? peers.length + 1 : 0), `${pathname}: incorrect alternate count`);
    for (const target of peers) {
      assert(alternates.some(link => link.hreflang === registry[target].hrefLang && link.href === `${site}${route(target, page)}`), `${pathname}: missing reciprocal alternate ${target}`);
    }
    if (inSearch) assert(alternates.some(link => link.hreflang === "x-default" && link.href === `${site}${route(peers[0], page)}`), `${pathname}: invalid x-default`);
    for (const match of html.matchAll(/<a\s[^>]+>/g)) {
      const { href } = attrs(match[0]);
      if (!href) continue;
      const target = new URL(href.replaceAll("&amp;", "&"), site + pathname);
      if (target.origin !== site) continue;
      const guide = target.pathname.match(/\/guides\/([^/]+)\/?$/);
      if (guide) {
        assert(target.pathname === route(locale, `guides/${guide[1]}`) && published(locale, guide[1]),
          `${pathname}: linked to an untranslated guide ${href}`);
      }
      if (/\.[a-z0-9]+$/i.test(target.pathname)) {
        try { await access(path.join(dist, decodeURIComponent(target.pathname))); }
        catch { errors.push(`${pathname}: missing linked file ${href}`); }
        continue;
      }
      const targetHTML = await readPage(target.pathname);
      assert(targetHTML, `${pathname}: broken internal link ${href}`);
      if (target.hash && targetHTML) assert(targetHTML.includes(`id="${decodeURIComponent(target.hash.slice(1))}"`), `${pathname}: broken anchor ${href}`);
    }
    const schema = [];
    for (const match of html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
      try { schema.push(...[JSON.parse(match[1])].flat()); } catch { errors.push(`${pathname}: invalid JSON-LD`); }
    }
    if (page === "") {
      const iosFeatures = Object.values(edition.demos).flatMap(demo => demo.features);
      const faq = schema.find(item => item["@type"] === "FAQPage");
      for (const answer of [edition.pip.answer, edition.exportAnswer, ...Object.values(edition.bookmarks)]) {
        assert(faq?.mainEntity?.some(item => item.acceptedAnswer?.text?.includes(answer)), `${pathname}: outdated platform guidance in FAQ`);
      }
      for (const platform of ["iOS", "Android", "macOS"]) {
        const app = schema.find(item => item.operatingSystem?.startsWith(platform));
        assert(app, `${pathname}: missing ${platform} schema`);
        for (const feature of iosFeatures) {
          assert(Boolean(app?.featureList?.includes(feature)) === (platform === "iOS"), `${pathname}: incorrect ${platform} availability for ${feature}`);
        }
      }
    }
  }
  if (!Object.hasOwn(availability, locale)) {
    const guides = pages(locale).filter(page => page.startsWith("guides/"));
    assert(guides.length === 0, `${locale}: untranslated guide routes were generated`);
    const landing = await readPage(route(locale));
    const english = await readPage("/");
    assert(landing?.match(/<title>(.*?)<\/title>/)?.[1] !== english?.match(/<title>(.*?)<\/title>/)?.[1], `${locale}: English fallback title`);
  }
}
if (errors.length) throw new Error(errors.join("\n"));
console.log(`Core checks passed: ${checked} pages across ${locales.length} locales, canonicals, alternates, directions and internal links.`);
