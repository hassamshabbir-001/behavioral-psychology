// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// lastmod per page, from each page's updated date. Pages not listed
// (trust and legal pages) get no lastmod rather than a guessed date.
const lastmod = {
  "/": "2026-12-20",
  "/abc-model-of-behavior/": "2026-12-20",
  "/applied-behavioral-psychology/": "2026-12-20",
  "/behavior-modification/": "2026-12-20",
  "/behavioral-assessment/": "2026-12-20",
  "/behavioral-neuroscience/": "2026-12-20",
  "/behavioral-perspective-psychology/": "2026-12-20",
  "/behavioral-psychology-examples/": "2026-12-20",
  "/behavioral-science-vs-psychology/": "2026-12-20",
  "/blog/": "2026-12-20",
  "/careers/": "2026-12-20",
  "/classical-conditioning/": "2026-12-23",
  "/classical-vs-operant-conditioning/": "2026-12-23",
  "/cognitive-behavioral-psychology/": "2026-12-20",
  "/degrees/": "2026-12-20",
  "/degrees/best-behavioral-psychology-graduate-programs/": "2026-12-20",
  "/degrees/masters-in-behavioral-psychology/": "2026-12-20",
  "/degrees/ms-behavioral-psychology/": "2026-12-20",
  "/degrees/online-behavioral-psychology-degree/": "2026-12-20",
  "/degrees/phd-in-behavioral-psychology/": "2026-12-20",
  "/extinction-in-psychology/": "2026-12-20",
  "/habit-formation/": "2026-12-20",
  "/how-to-become-a-behavioral-psychologist/": "2026-12-20",
  "/operant-conditioning/": "2026-12-23",
  "/punishment-in-psychology/": "2026-12-13",
  "/reinforcement/": "2026-12-20",
  "/shaping-in-psychology/": "2026-12-11",
  "/social-learning-theory/": "2026-12-20",
  "/what-is-behavioral-psychology/": "2026-12-20",
  "/about/": "2026-12-20",
  "/author/hassam-shabbir/": "2026-12-20",
  "/contact/": "2026-12-20",
  "/cookies/": "2026-12-20",
  "/editorial-standards/": "2026-12-20",
  "/privacy-policy/": "2026-12-20",
  "/terms/": "2026-12-20",
};

// https://astro.build/config
export default defineConfig({
  site: 'https://behavioralpsychology.pro',
  trailingSlash: 'always',
  compressHTML: true,
  integrations: [sitemap({
    serialize(item) {
      const path = new URL(item.url).pathname;
      if (lastmod[path]) item.lastmod = lastmod[path];
      return item;
    },
  })],
});
