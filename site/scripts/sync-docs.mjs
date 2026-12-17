// Copies the repo's Markdown docs and the home page (site/home.mdx) into Blume's
// content folder, so the files on GitHub stay the only source. Rerun safe: it rewrites the folder.
import { existsSync } from "node:fs";
import { copyFile, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join, posix, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const site = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const repo = resolve(site, "..");
const out = join(site, "content");
const blob = "https://github.com/TextorHQ/priming/blob/main";

// Sidebar order follows this list.
const pages = [
  { src: "spec/priming.md", slug: "spec", title: "The spec", description: "Priming, draft 0.6: the request, the answer, the memory block and the promises each side makes." },
  { src: "docs/implementing.md", slug: "implementing", title: "Implementing Priming", description: "A short path through the spec for a memory server or an agent harness." },
  { src: "CONTRIBUTING.md", slug: "contributing", title: "Contributing", description: "How to ask about the spec, propose a change and report an implementation." },
];

const bySource = new Map(pages.map((p) => [p.src, p]));

function rewriteLink(target, from) {
  if (/^([a-z]+:|#|\/)/i.test(target)) return target;
  const [path, hash = ""] = target.split("#");
  const file = posix.normalize(posix.join(posix.dirname(from), path));
  if (!existsSync(join(repo, file))) throw new Error(`${from}: broken link to ${target}`);
  const anchor = hash ? `#${hash}` : "";
  const page = bySource.get(file);
  return page ? `/${page.slug}${anchor}` : `${blob}/${file}${anchor}`;
}

// An image is copied beside the generated page, at the same path, so the relative link still works.
const images = [];
function rewriteImage(target, from) {
  if (/^[a-z]+:/i.test(target)) return target;
  const file = posix.normalize(posix.join(posix.dirname(from), target));
  const rel = posix.relative(posix.dirname(from), file);
  if (!existsSync(join(repo, file)) || rel.startsWith("..")) throw new Error(`${from}: image ${target} must exist beside or below the page`);
  images.push({ from: join(repo, file), to: join(out, rel) });
  return `./${rel}`;
}

function convert(markdown, page) {
  const body = markdown
    .replace(/^# .*\n+/, "")
    .replace(/(!?)\[([^\]]*)\]\(([^)\s]+)\)/g, (_, bang, text, target) =>
      `${bang}[${text}](${bang ? rewriteImage(target, page.src) : rewriteLink(target, page.src)})`);
  const front = [
    "---",
    `title: ${JSON.stringify(page.title)}`,
    `description: ${JSON.stringify(page.description)}`,
    `sidebar: { order: ${pages.indexOf(page) + 1} }`,
    "---",
    "",
  ].join("\n");
  return `${front}<!-- Generated from ${page.src} by site/scripts/sync-docs.mjs. Edit that file. -->\n\n${body}`;
}

await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });
await copyFile(join(site, "home.mdx"), join(out, "index.mdx"));
for (const page of pages) {
  const markdown = await readFile(join(repo, page.src), "utf8");
  await writeFile(join(out, `${page.slug}.md`), convert(markdown, page));
}
for (const image of images) {
  await mkdir(dirname(image.to), { recursive: true });
  await copyFile(image.from, image.to);
}
console.log(`synced ${pages.length} pages and ${images.length} images into ${relative(repo, out)}`);
