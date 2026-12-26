import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { Marked, type Tokens } from "marked";

/**
 * Articles live in /content/articles/*.md (one file per article).
 * To add an article: copy an existing file, change the frontmatter, write.
 * The file name is the URL slug. Synchronous reads keep pages fully static.
 */

const DIR = path.join(process.cwd(), "content", "articles");

export type ArticleMeta = {
  slug: string;
  title: string;
  description: string;
  summary: string;
  category: string;
  updated: string;
  order: number;
  sources: string[];
  related: string[];
  readingMinutes: number;
};

export type Article = ArticleMeta & { html: string; headings: { id: string; text: string }[] };

function readingMinutes(text: string) {
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(2, Math.round(words / 140));
}

function parse(file: string): { meta: ArticleMeta; body: string } {
  const raw = fs.readFileSync(path.join(DIR, file), "utf8");
  const { data, content } = matter(raw);
  const slug = file.replace(/\.md$/, "");
  return {
    body: content,
    meta: {
      slug,
      title: data.title,
      description: data.description,
      summary: data.summary,
      category: data.category ?? "כללי",
      updated: String(data.updated instanceof Date ? data.updated.toISOString().slice(0, 10) : data.updated),
      order: data.order ?? 99,
      sources: data.sources ?? [],
      related: data.related ?? [],
      readingMinutes: readingMinutes(content),
    },
  };
}

export function getAllArticles(): ArticleMeta[] {
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".md"))
    .map((f) => parse(f).meta)
    .sort((a, b) => a.order - b.order);
}

export function getArticle(slug: string): Article | null {
  const file = `${slug}.md`;
  if (!/^[a-z0-9-]+$/.test(slug) || !fs.existsSync(path.join(DIR, file))) return null;
  const { meta, body } = parse(file);
  const headings: { id: string; text: string }[] = [];
  const md = new Marked({
    renderer: {
      heading(this: { parser: { parseInline: (t: Tokens.Generic[]) => string } }, { tokens, depth, text }: Tokens.Heading) {
        const inner = this.parser.parseInline(tokens);
        if (depth === 2) {
          const id = `section-${headings.length + 1}`;
          headings.push({ id, text });
          return `<h2 id="${id}">${inner}</h2>`;
        }
        return `<h${depth}>${inner}</h${depth}>`;
      },
      link({ href, text }: Tokens.Link) {
        const external = /^https?:/.test(href);
        return `<a href="${href}"${external ? ' target="_blank" rel="noopener"' : ""}>${text}</a>`;
      },
    },
  });
  const html = md.parse(body, { async: false }) as string;
  return { ...meta, html, headings };
}
