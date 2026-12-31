import { slugify } from "./blog";

const ENTITIES = { "&amp;": "&", "&lt;": "<", "&gt;": ">", "&quot;": '"', "&#39;": "'", "&nbsp;": " " };

function toText(html) {
  return html
    .replace(/<[^>]*>/g, "")
    .replace(/&(?:amp|lt|gt|quot|#39|nbsp);/g, (entity) => ENTITIES[entity])
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Readies CMS article HTML: the page title stays the only h1, and every h2 gets
 * an id so the table of contents, and links from search results, can reach it.
 */
export function prepareArticle(content) {
  const headings = [];
  const used = new Set();

  const html = (content ?? "")
    .replace(/<(\/?)h1(?=[\s>])/gi, "<$1h2")
    .replace(/<h2(\s[^>]*)?>([\s\S]*?)<\/h2>/gi, (match, attributes = "", inner) => {
      const text = toText(inner);
      if (!text) return match;

      const existing = attributes.match(/\sid=["']([^"']+)["']/i)?.[1];
      const base = existing || slugify(text) || "section";
      let id = base;
      for (let n = 2; !existing && used.has(id); n++) id = `${base}-${n}`;
      used.add(id);
      headings.push({ id, text });
      return existing ? match : `<h2${attributes} id="${id}">${inner}</h2>`;
    });

  return { html, headings };
}
