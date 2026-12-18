import { readFile, readdir, access } from "node:fs/promises";
import path from "node:path";
import { createServer } from "vite";

const root = process.cwd();
const dist = path.join(root, "dist");
const registry = JSON.parse(await readFile("src/i18n/localeRegistry.json", "utf8"));
const availability = JSON.parse(await readFile("src/i18n/guideAvailability.json", "utf8"));
const locales = Object.keys(registry);
const site = "https://splitscreenplayer.com";
const route = (locale, page = "") => `${locale === "en-US" ? "/" : `/${locale}/`}${page ? `${page}/` : ""}`;
const directories = async name => (await readdir(path.join(dist, name), { withFileTypes: true })).filter(item => item.isDirectory()).map(item => `${name}/${item.name}`);
const corePages = ["", "mac", "privacy", "terms", "guides", ...await directories("features"), ...await directories("use-cases")];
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
const rollout = JSON.parse(await readFile("src/i18n/guideRollout.json", "utf8"));
const published = (locale, slug) => rollout[slug]?.includes(locale) ??
  (availability[locale] === "all" || availability[locale]?.includes(slug));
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
    const pathname = route(locale, page);
    const html = await readPage(pathname);
    assert(html, `${pathname}: missing core page`);
    if (!html) continue;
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
          assert((html.match(/class="guide-card"/g) ?? []).length === 4, `${pathname}: expected four introductory guides`);
        }
        const overview = route(locale, "mac");
        assert(html.includes(`href="${overview}"`), `${pathname}: missing Mac overview link`);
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
    assert(sitemap.includes(`<loc>${site}${pathname}</loc>`), `${pathname}: missing sitemap entry`);
    const links = [...html.matchAll(/<link\s[^>]+>/g)].map(match => attrs(match[0]));
    const canonical = links.filter(link => link.rel === "canonical");
    assert(canonical.length === 1 && canonical[0].href === `${site}${pathname}`, `${pathname}: invalid canonical`);
    const alternates = links.filter(link => link.rel === "alternate" && link.hreflang);
    assert(alternates.length === locales.length + 1, `${pathname}: incorrect alternate count`);
    for (const target of locales) {
      assert(alternates.some(link => link.hreflang === registry[target].hrefLang && link.href === `${site}${route(target, page)}`), `${pathname}: missing reciprocal alternate ${target}`);
    }
    assert(alternates.some(link => link.hreflang === "x-default" && link.href === `${site}${route("en-US", page)}`), `${pathname}: invalid x-default`);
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
    const guides = await directories(`${locale}/guides`);
    assert(guides.length === 0, `${locale}: untranslated guide routes were generated`);
    const landing = await readPage(route(locale));
    const english = await readPage("/");
    assert(landing?.match(/<title>(.*?)<\/title>/)?.[1] !== english?.match(/<title>(.*?)<\/title>/)?.[1], `${locale}: English fallback title`);
  }
}
if (errors.length) throw new Error(errors.join("\n"));
console.log(`Core checks passed: ${corePages.length * locales.length} pages across ${locales.length} locales, canonicals, alternates, directions and internal links.`);
