import { writeFileSync } from "node:fs";

const SITE = "https://azzunique.com";
const BLOG_API = "https://azzapi.azzunique.co.in/api/blogs/public";
const OUT_DIR = process.argv[2] || "public";

const pages = [
  "/", "/about", "/services", "/whatwedo", "/erp", "/fintech", "/lms", "/ticket",
  "/pricing", "/careers", "/blog", "/contact", "/privacy", "/terms", "/cookie-policy",
];

function toDate(value) {
  const d = new Date(value);
  return isNaN(d.getTime()) ? "" : d.toISOString().slice(0, 10);
}

async function getAllPosts() {
  const posts = [];
  let page = 1;
  let totalPages = 1;
  do {
    const res = await fetch(`${BLOG_API}?page=${page}`);
    if (!res.ok) throw new Error("Blog API status " + res.status);
    const json = await res.json();
    posts.push(...(Array.isArray(json.data) ? json.data : []));
    totalPages = (json.pagination && json.pagination.totalPages) || 1;
    page++;
  } while (page <= totalPages && page <= 100);
  return posts;
}

let posts = [];
try {
  posts = await getAllPosts();
} catch (err) {
  console.warn("Sitemap: blog posts skipped -", err.message);
}

const urlTag = (loc, lastmod) =>
  `  <url><loc>${loc}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ""}</url>`;

const urls = [
  ...pages.map((p) => urlTag(SITE + p)),
  ...posts
    .filter((b) => b && b.slug)
    .map((b) => urlTag(
      `${SITE}/blog/${encodeURIComponent(b.slug)}`,
      toDate(b.updatedAt || b.publishedAt || b.createdAt)
    )),
];

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>
`;

writeFileSync(`${OUT_DIR}/sitemap.xml`, xml);
console.log(`Sitemap: ${urls.length} URLs written to ${OUT_DIR}/sitemap.xml`);