import type { ContentBlock, ProjectImage } from "./types";

/**
 * A paragraph block for a project's context, solution or outcome. Text may
 * include inline HTML: <strong>, <em>, <a href="…">, <code>.
 */
export function p(text: string): ContentBlock {
  return { type: "p", text };
}

/**
 * A bulleted list block for a project's context, solution or outcome. Each
 * item may include inline HTML: <strong>, <em>, <a href="…">, <code>.
 */
export function list(items: string[]): ContentBlock {
  return { type: "list", items };
}

/**
 * Builds a project's image list from public/projects/<slug>/1.png,
 * 2.png, etc. One alt text per file, in order — the first is the cover image
 * shown on cards and as the lead image on the detail page.
 */
export function projectImages(slug: string, alts: string[]): ProjectImage[] {
  return alts.map((alt, i) => ({ src: `/projects/${slug}/${i + 1}.png`, alt }));
}
