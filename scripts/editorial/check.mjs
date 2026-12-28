import { parse } from "parse5";
import { spawnSync } from "node:child_process";
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { plan, route } from "../publication.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "../..");
const input = path.resolve(process.argv[2] ?? path.join(root, "dist"));
const output = path.join(root, ".tmp/edit", input.endsWith("/before") ? "baseline" : "review");
mkdirSync(output, { recursive: true });
const blocks = new Set(["h1","h2","h3","h4","p","li","figcaption","summary","td","th","dt","dd","blockquote"]);
const skip = new Set(["script","style","nav","dialog","svg","button","noscript","template"]);
// Exact repetition is a prompt to review the text, never an authorship score.
const seen = new Map();
const repeats = [];
function compare(kind, text, page) {
  const key = kind + ":" + text;
  const first = seen.get(key);
  if (first && first !== page) repeats.push({ kind, first, page, text });
  else seen.set(key, page);
}
function extract(html, page) {
  const lines = [];
  function read(node) {
    if (skip.has(node.tagName)) return "";
    if (node.nodeName === "#text") return node.value;
    if (node.tagName === "br") return " ";
    return (node.childNodes ?? []).map(read).join("");
  }
  function visit(node, main = false) {
    const tag = node.tagName;
    if (skip.has(tag)) return;
    const attrs = Object.fromEntries((node.attrs ?? []).map(a => [a.name, a.value]));
    if (tag === "meta" && attrs.name === "description") {
      compare("description", attrs.content, page);
      lines.push(attrs.content);
    }
    const faqAnswer = tag === "div" && attrs.class?.split(/\s+/).includes("faq-answer");
    if (tag === "title" || (main && (blocks.has(tag) || faqAnswer))) {
      const text = read(node).replace(/\s+/g," ").trim();
      if (text) {
        if (attrs.class === "article-guide-answer") compare("answer", text, page);
        const parent = node.parentNode;
        if (tag === "p" && parent.attrs?.some(a => a.value === "article-guide-step-copy") &&
            parent.childNodes.find(child => child.tagName === "p") === node) compare("step", text, page);
        // Keep UI labels, captions, question headings and table cells out of paragraph punctuation rules.
        const toc = node.parentNode?.attrs?.some(a => a.name === "class" && a.value.includes("article-guide-toc"));
        const label = (!faqAnswer && tag !== "p") || toc ||
          /eyebrow|kicker|keywords|number|toc|download-heading|hero-proof|related-app-label/.test(attrs.class ?? "");
        lines.push((label ? "## " : "") + text);
      }
      return;
    }
    for (const c of node.childNodes ?? []) visit(c, main || tag === "main");
  }
  visit(parse(html));
  if (lines.length < 8) throw new Error("No article body in HTML");
  return lines.join("\n\n")+"\n";
}
const files = [], ja = [];
for (const [locale, pages] of Object.entries(plan)) for (const key of pages) {
  const page = route(locale, key === "/" ? "" : key);
  const src = path.join(input, page, "index.html");
  const text = extract(readFileSync(src,"utf8"), page);
  const dest = path.join(output, locale+"__"+(key === "/" ? "home" : key.replaceAll("/", "__"))+".md");
  writeFileSync(dest,text);
  files.push(dest);
  if (locale === "ja") ja.push(dest);
}
writeFileSync(path.join(output,"repeats.json"), JSON.stringify(repeats,null,2));
for (const kind of ["description","answer","step"]) {
  console.log("Repeated", kind, repeats.filter(entry => entry.kind === kind).length);
}
function run(tool, bin, args) {
  const result = spawnSync(bin, args, { cwd: here, encoding: "utf8", maxBuffer: 32*1024*1024 });
  if (result.error) throw result.error;
  const stdout = result.stdout.trim();
  if (![0,1].includes(result.status) || !/^[{\[]/.test(stdout)) {
    throw new Error(result.stderr+" "+stdout.slice(0,500));
  }
  const data = JSON.parse(stdout);
  writeFileSync(path.join(output,tool+".json"),JSON.stringify(data,null,2));
  const count = tool === "textlint" ? data.reduce((n,r)=>n+r.messages.length,0) : Object.values(data).flat().length;
  console.log(tool, "pages", tool === "textlint" ? ja.length : files.length, "findings", count);
  if (count) process.exitCode=1;
}
const localVale = path.join(root, ".tmp/edit/bin/vale");
const vale = process.env.VALE_BIN ? path.resolve(process.env.VALE_BIN) : existsSync(localVale) ? localVale : "vale";
run("vale",vale,["--config=.vale.ini","--output=JSON",...files]);
run("textlint",path.join(here,"node_modules/.bin/textlint"),["--config",".textlintrc.json","--format","json",...ja]);
