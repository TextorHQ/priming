import { defineConfig } from "blume";

// The whole site is Blume: the home page is site/home.mdx, the rest are the repo's Markdown files,
// copied in by scripts/sync-docs.mjs. The look is Loom's, through theme.css.
export default defineConfig({
  title: "Priming",
  description: "A proposed open protocol for the memory an AI agent reads before every model turn.",
  content: { root: "content" },
  github: { owner: "TextorHQ", repo: "priming" },
  lastModified: false,
  deployment: { site: "https://textorhq.github.io", base: "/priming" },
  theme: {
    radius: "md",
    fonts: {
      display: { name: "Fraunces", variants: [{ src: "./public/fonts/fraunces-600.woff2", weight: 600 }], fallback: "serif" },
      body: {
        name: "Hanken Grotesk",
        variants: [
          { src: "./public/fonts/hanken-grotesk-400.woff2", weight: 400 },
          { src: "./public/fonts/hanken-grotesk-600.woff2", weight: 600 },
        ],
      },
    },
  },
  navigation: {
    actions: [{ href: "https://github.com/TextorHQ/priming", label: "GitHub" }],
    cta: { href: "/spec", label: "Read the spec" },
  },
  footer: {
    copyright: "Priming is a draft protocol published by Textor under CC BY 4.0.",
    links: [
      { label: "Contributing", href: "/contributing" },
      { label: "License", href: "https://github.com/TextorHQ/priming/blob/main/LICENSE" },
    ],
  },
});
