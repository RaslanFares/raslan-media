import { BRAND_NAME_AR, BRAND_NAME_EN, SITE_URL, getBlobsStore } from "../config.mjs";

export default async function seoRssHandler(req, context) {
  const url = new URL(req?.url || `${SITE_URL}/rss.xml`, SITE_URL);
  const isEn = url.searchParams.get("lang") === "en" || url.pathname.includes("rss-en");

  let articles = [];
  try {
    const store = getBlobsStore("site-data", context);
    const siteData = (await store.get("content", { type: "json" })) || { blog: [] };
    articles = (siteData.blog || [])
      .filter(a => a?.slug && !a.redirect_to && a.status !== "draft")
      .sort((a, b) => new Date(b.published_at || b.date || 0) - new Date(a.published_at || a.date || 0))
      .slice(0, 30);
  } catch {}

  const itemsXml = articles
    .map(a => {
      const title = isEn ? (a.title_en || a.title) : a.title;
      const desc = isEn ? (a.excerpt_en || a.metaDesc_en || a.excerpt || "") : (a.excerpt || a.metaDesc || "");
      const link = a.type === "landing"
        ? `${SITE_URL}${isEn ? "/en" : ""}/landing/${a.slug}`
        : `${SITE_URL}${isEn ? "/en" : ""}/pages/blog/${a.slug}`;
      const pubDate = new Date(a.published_at || a.date || Date.now()).toUTCString();
      return `    <item>\n      <title><![CDATA[${title}]]></title>\n      <link>${link}</link>\n      <guid isPermaLink="true">${link}</guid>\n      <pubDate>${pubDate}</pubDate>\n      <description><![CDATA[${desc}]]></description>\n    </item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${isEn ? `${BRAND_NAME_EN} — Production Journal` : `${BRAND_NAME_AR} — المدونة`}</title>
    <link>${SITE_URL}${isEn ? "/en/" : "/"}</link>
    <description>${isEn ? "Cinema, commercial video, and AI production guides." : "أدلة الإنتاج السينمائي والتصوير التجاري وإنتاج الفيديو."}</description>
    <language>${isEn ? "en" : "ar"}</language>
${itemsXml}
  </channel>
</rss>`;

  return new Response(xml, {
    status: 200,
    headers: { "Content-Type": "application/rss+xml; charset=utf-8", "Cache-Control": "public, max-age=300" }
  });
}
