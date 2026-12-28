import { readFile, readdir, access } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { loadEnglishGuides } from "./export-guide-source.mjs";
import { availability, locales, published, registry, rollout, route, translations } from "./publication.mjs";

const root = process.cwd();
const dist = path.join(root, "dist");
const sitemap = (await Promise.all((await readdir(dist)).filter(name => /^sitemap.*\.xml$/.test(name)).map(name => readFile(path.join(dist, name), "utf8")))).join("\n");
const directory = locale => path.join(dist, locale === "en-US" ? "" : locale, "guides");
const sourceSlugs = Object.keys(await loadEnglishGuides()).sort();
const errors = [];
const metadata = new Map();
const attrs = tag => Object.fromEntries([...tag.matchAll(/([\w:-]+)="([^"]*)"/g)].map(match => [match[1], match[2]]));
const assert = (condition, message) => { if (!condition) errors.push(message); };
for (const slug of Object.keys(rollout)) {
  assert(sourceSlugs.includes(slug), `Missing English guide: ${slug}`);
}
let checked = 0;

for (const locale of locales) {
  const release = availability[locale] === "all" && !["en-US", "zh-Hans"].includes(locale)
    ? JSON.parse(await readFile(`src/i18n/guideReleases/${locale}.json`, "utf8"))
    : undefined;
  if (release) {
    for (const slug of Object.keys(release.walkthroughs)) {
      assert(rollout[slug]?.includes(locale), `${locale}: missing rollout for ${slug}`);
    }
    for (const [slug, addition] of Object.entries(release.additions)) {
      assert(sourceSlugs.includes(slug) && addition.searchTerms?.trim(), `${locale}: invalid addition for ${slug}`);
    }
  }
  const slugs = (await readdir(directory(locale), { withFileTypes: true })).filter(item => item.isDirectory()).map(item => item.name).sort();
  const expectedSlugs = sourceSlugs.filter(slug => published(locale, slug));
  assert(JSON.stringify(slugs) === JSON.stringify(expectedSlugs), `${locale}: guide routes differ from the publication manifest`);
  const hub = await readFile(path.join(directory(locale), "..", "index.html"), "utf8");
  const cards = [...hub.matchAll(/<a\s[^>]*data-guide-card\b[^>]*>/g)].map(match => attrs(match[0]));
  assert(cards.length === expectedSlugs.length, `${locale}: incorrect number of guide cards`);
  for (const slug of expectedSlugs) {
    const href = route(locale, `guides/${slug}`);
    assert(cards.filter(card => card.href === href).length === 1, `${locale}: missing or duplicate homepage guide ${slug}`);
  }
  for (const slug of slugs) {
    const pagePath = `${locale === "en-US" ? "" : `/${locale}`}/guides/${slug}/`;
    const html = await readFile(path.join(directory(locale), slug, "index.html"), "utf8");
    const document = attrs(html.match(/<html\s[^>]*>/)?.[0] ?? "");
    assert(document.lang === registry[locale].htmlLang && document.dir === registry[locale].direction, `${pagePath}: incorrect language or direction`);
    assert((html.match(/<h1(?:\s|>)/g) ?? []).length === 1, `${pagePath}: expected one main heading`);
    assert(/<title>[^<]+<\/title>/.test(html), `${pagePath}: missing title`);
    const metas = [...html.matchAll(/<meta\s[^>]+>/g)].map(match => attrs(match[0]));
    assert(metas.some(tag => tag.name === "description" && tag.content?.trim()), `${pagePath}: missing description`);
    assert(!metas.some(tag => tag.name === "robots" && tag.content?.includes("noindex")), `${pagePath}: unexpectedly excluded from indexing`);
    assert(sitemap.includes(`<loc>https://splitscreenplayer.com${pagePath}</loc>`), `${pagePath}: missing sitemap entry`);
    const links = [...html.matchAll(/<link\s[^>]+>/g)].map(match => attrs(match[0]));
    const canonical = links.filter(link => link.rel === "canonical");
    assert(canonical.length === 1 && canonical[0].href === `https://splitscreenplayer.com${pagePath}`, `${pagePath}: invalid canonical`);
    const alternates = links.filter(link => link.rel === "alternate" && link.hreflang);
    const peers = translations(`guides/${slug}`);
    assert(alternates.length === peers.length + 1, `${pagePath}: incorrect alternate count`);
    for (const language of [...peers, "x-default"]) {
      const target = language === "x-default" ? peers[0] : language;
      const href = `https://splitscreenplayer.com${route(target, `guides/${slug}`)}`;
      assert(alternates.some(link => link.hreflang === (registry[language]?.hrefLang ?? language) && link.href === href), `${pagePath}: missing alternate ${language}`);
    }
    const jsonLD = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].flatMap(match => {
      try { const value = JSON.parse(match[1]); return Array.isArray(value) ? value : [value]; }
      catch { errors.push(`${pagePath}: invalid JSON-LD`); return []; }
    });
    const howTo = jsonLD.find(item => item["@type"] === "HowTo");
    if (release && slug === "play-multiple-videos-iphone-ipad") {
      const faq = jsonLD.find(item => item["@type"] === "FAQPage");
      const pricing = faq?.mainEntity?.find(item => item.name === release.updates.pricingQuestion);
      assert(pricing?.acceptedAnswer?.text === `${release.updates.basic} ${release.edition.bookmarks.ios}`, `${pagePath}: outdated bookmark requirements`);
    }
    if (slug.startsWith("play-multiple-videos-") && !slug.endsWith("-mac")) {
      assert((html.match(/class="guide-next-card"/g) ?? []).length <= 3, `${pagePath}: too many recommendations`);
    }
    const addition = release?.additions[slug];
    if (addition) {
      for (const [, , related] of addition.sections) {
        if (related && published(locale, related)) assert(html.includes(`href="/${locale}/guides/${related}/"`), `${pagePath}: missing related guide ${related}`);
      }
      if (addition.demo) assert(html.includes(`href="/demos/${addition.demo.file}.mp4"`), `${pagePath}: missing supplemental demo`);
    }
    assert(howTo?.step?.length > 0, `${pagePath}: missing HowTo steps`);
    for (const [index, step] of (howTo?.step ?? []).entries()) {
      assert(step.name?.trim() && step.text?.trim(), `${pagePath}: empty step ${index + 1}`);
      assert(html.includes(`id="step-${index + 1}"`), `${pagePath}: missing step anchor ${index + 1}`);
      assert(!/\$?\{[A-Za-z]\w*\}/.test(`${step.name} ${step.text}`), `${pagePath}: unresolved copy token`);
    }
    if (rollout[slug]) {
      if (release) {
        const copy = release.walkthroughs[slug];
        assert(copy && howTo?.name === copy.title && howTo.step?.length === copy.steps.length &&
          copy.steps.every(([name, text, caption], i) => caption?.trim() && howTo.step[i].name === name && howTo.step[i].text === text),
          `${pagePath}: localized title or steps missing in HowTo`);
      }
      const platform = slug.endsWith("-android") ? "android" : "ios";
      assert(howTo?.step?.every(step => step.image?.includes(`/advanced/${platform}/en/`)), `${pagePath}: incorrect platform screenshots`);
      if (slug.startsWith("picture-in-picture-")) {
        const peer = platform === "ios" ? "android" : "iphone-ipad";
        const otherSlug = `picture-in-picture-${peer}`;
        assert(html.includes(`href="${route(locale, `guides/${otherSlug}`)}"`) === published(locale, otherSlug), `${pagePath}: incorrect localized counterpart`);
      }
      const demo = html.match(/<a\s[^>]*data-guide-video[^>]*>/)?.[0];
      const file = attrs(demo ?? "").href;
      assert(file?.startsWith("/demos/") && file.endsWith(".mp4"), `${pagePath}: missing video walkthrough`);
      assert(howTo?.step?.length >= 4 && howTo.step.every(step => step.image), `${pagePath}: missing illustrated steps`);
      assert(attrs(demo ?? "")["data-description"]?.trim(), `${pagePath}: missing walkthrough description`);
    }
    if (html.includes("ssp-guide-article")) {
      assert(jsonLD.some(item => item["@type"] === "Article"), `${pagePath}: missing Article`);
      assert(jsonLD.some(item => item["@type"] === "FAQPage" && item.mainEntity.length > 0), `${pagePath}: missing FAQPage`);
    }
    for (const match of html.matchAll(/<img\s[^>]+>/g)) {
      const image = attrs(match[0]);
      if (!/^\/images\/(?:guides|mac)\//.test(image.src ?? "")) continue;
      assert(!/\/zh-(?:Hans|Hant)\//.test(image.src), `${pagePath}: localized screenshot instead of English capture`);
      assert(Boolean(image.alt?.trim()), `${pagePath}: screenshot has no alt text`);
      const file = path.join(root, "public", image.src);
      if (!metadata.has(file)) metadata.set(file, sharp(file).metadata().catch(() => null));
      const dimensions = await metadata.get(file);
      assert(dimensions, `${pagePath}: missing or unreadable screenshot ${image.src}`);
      if (dimensions) assert(Number(image.width) === dimensions.width && Number(image.height) === dimensions.height, `${pagePath}: wrong image dimensions ${image.src}`);
    }
    for (const match of html.matchAll(/<a\s[^>]+>/g)) {
      const { href } = attrs(match[0]);
      if (!href?.startsWith("/") || href.startsWith("//")) continue;
      const target = new URL(href, "https://splitscreenplayer.com");
      const isFile = /\.[a-z0-9]+$/i.test(target.pathname);
      const file = path.join(dist, decodeURIComponent(target.pathname), ...(isFile ? [] : ["index.html"]));
      try {
        await access(file);
        if (target.hash && !isFile) assert((await readFile(file, "utf8")).includes(`id="${target.hash.slice(1)}"`), `${pagePath}: broken anchor ${href}`);
      } catch { errors.push(`${pagePath}: broken internal link ${href}`); }
    }
    checked++;
  }
}
if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log(`Guide checks passed: ${checked} pages, ${sourceSlugs.length} source guides, ${locales.length} published languages, ${metadata.size} screenshot assets.`);
