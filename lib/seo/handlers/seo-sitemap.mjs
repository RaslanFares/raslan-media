import { SITE_URL, STATIC_BLOG_SLUGS, getBlobsStore } from "../config.mjs";
import { WATCH_VIDEOS } from "../videos-catalog.mjs";

export const PROGRAMMATIC_SERVICES = [
  "cinema-production",
  "commercial-video",
  "reels-production",
  "product-photography",
  "podcast-studio",
  "video-editing",
  "ai-video-production"
];

export const PROGRAMMATIC_CITIES = [
  "cairo",
  "sheikh-zayed",
  "new-cairo",
  "6-october",
  "alexandria",
  "riyadh",
  "jeddah",
  "dammam"
];

export default async function seoSitemapHandler(req, context) {
  const rawUrl = req?.url || `${SITE_URL}/sitemap.xml`;
  const parsed = new URL(rawUrl, SITE_URL);
  const isEn = parsed.searchParams.get("lang") === "en" || parsed.pathname.includes("sitemap-en");
  const isLanding = parsed.searchParams.get("type") === "landing" || parsed.pathname.includes("sitemap-landing");

  let articles = [];
  try {
    const store = getBlobsStore("site-data", context);
    const siteData = (await store.get("content", { type: "json" })) || { blog: [] };
    articles = siteData.blog || [];
  } catch {}

  const today = new Date().toISOString().split("T")[0];
  const STATIC_LASTMOD = "2026-12-02";
  const seen = new Set();
  let xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n        xmlns:xhtml="http://www.w3.org/1999/xhtml">\n`;

  function addUrl(loc, priority = "0.8", changefreq = "weekly", lastmod = today, altAr = null, altEn = null) {
    if (!loc || seen.has(loc)) return;
    seen.add(loc);
    xml += `  <url>\n    <loc>${loc}</loc>\n`;
    if (altAr && altEn) {
      xml += `    <xhtml:link rel="alternate" hreflang="ar" href="${altAr}" />\n`;
      xml += `    <xhtml:link rel="alternate" hreflang="en" href="${altEn}" />\n`;
      xml += `    <xhtml:link rel="alternate" hreflang="x-default" href="${altAr}" />\n`;
    }
    xml += `    <lastmod>${lastmod}</lastmod>\n    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>\n  </url>\n`;
  }

  if (isLanding) {
    for (const a of articles) {
      if (!a?.slug || a.redirect_to || a.status === "draft") continue;
      if (a.type === "landing" || a.category === "صفحات هبوط" || a.category === "landing") {
        const mod = (a.updated_at || a.published_at || today).split("T")[0];
        const arUrl = `${SITE_URL}/landing/${a.slug}`;
        const enUrl = a.content_en || a.title_en ? `${SITE_URL}/en/landing/${a.slug}` : null;
        addUrl(arUrl, "0.95", "weekly", mod, arUrl, enUrl || arUrl);
        if (enUrl) addUrl(enUrl, "0.9", "weekly", mod, arUrl, enUrl);
      }
    }
    for (const svc of PROGRAMMATIC_SERVICES) {
      for (const city of PROGRAMMATIC_CITIES) {
        const arUrl = `${SITE_URL}/landing/${svc}-in-${city}`;
        const enUrl = `${SITE_URL}/en/landing/${svc}-in-${city}`;
        addUrl(arUrl, "0.85", "weekly", STATIC_LASTMOD, arUrl, enUrl);
        addUrl(enUrl, "0.8", "weekly", STATIC_LASTMOD, arUrl, enUrl);
      }
    }
  } else if (isEn) {
    const corePages = ["", "about.html", "services.html", "work.html", "blog.html", "glossary.html", "contact.html"];
    for (const p of corePages) {
      const arUrl = `${SITE_URL}/${p}`;
      const enUrl = `${SITE_URL}/en/${p}`;
      addUrl(enUrl, p === "" ? "1.0" : "0.9", "weekly", STATIC_LASTMOD, arUrl, enUrl);
    }
    for (const slug of STATIC_BLOG_SLUGS) {
      addUrl(`${SITE_URL}/en/pages/blog/${slug}.html`, "0.9", "monthly", STATIC_LASTMOD, `${SITE_URL}/pages/blog/${slug}.html`, `${SITE_URL}/en/pages/blog/${slug}.html`);
    }
    for (const v of WATCH_VIDEOS) {
      addUrl(`${SITE_URL}/en/videos/${v.slug}.html`, "0.85", "monthly", STATIC_LASTMOD, `${SITE_URL}/videos/${v.slug}.html`, `${SITE_URL}/en/videos/${v.slug}.html`);
    }
    for (const a of articles) {
      if (!a?.slug || a.redirect_to || a.status === "draft" || STATIC_BLOG_SLUGS.includes(a.slug)) continue;
      const mod = (a.updated_at || a.published_at || today).split("T")[0];
      if (a.type === "landing") {
        if (a.content_en || a.title_en) {
          addUrl(`${SITE_URL}/en/landing/${a.slug}`, "0.9", "weekly", mod, `${SITE_URL}/landing/${a.slug}`, `${SITE_URL}/en/landing/${a.slug}`);
        }
      } else {
        addUrl(`${SITE_URL}/en/pages/blog/${a.slug}`, "0.85", "weekly", mod, `${SITE_URL}/pages/blog/${a.slug}`, `${SITE_URL}/en/pages/blog/${a.slug}`);
      }
    }
    for (const svc of PROGRAMMATIC_SERVICES) {
      for (const city of PROGRAMMATIC_CITIES) {
        const arUrl = `${SITE_URL}/landing/${svc}-in-${city}`;
        const enUrl = `${SITE_URL}/en/landing/${svc}-in-${city}`;
        addUrl(enUrl, "0.8", "weekly", STATIC_LASTMOD, arUrl, enUrl);
      }
    }
  } else {
    const corePages = ["", "about.html", "services.html", "work.html", "blog.html", "glossary.html", "contact.html"];
    for (const p of corePages) {
      const arUrl = `${SITE_URL}/${p}`;
      const enUrl = `${SITE_URL}/en/${p}`;
      addUrl(arUrl, p === "" ? "1.0" : "0.9", "weekly", STATIC_LASTMOD, arUrl, enUrl);
      addUrl(enUrl, p === "" ? "0.95" : "0.85", "weekly", STATIC_LASTMOD, arUrl, enUrl);
    }
    for (const slug of STATIC_BLOG_SLUGS) {
      const arUrl = `${SITE_URL}/pages/blog/${slug}.html`;
      const enUrl = `${SITE_URL}/en/pages/blog/${slug}.html`;
      addUrl(arUrl, "0.9", "monthly", STATIC_LASTMOD, arUrl, enUrl);
      addUrl(enUrl, "0.85", "monthly", STATIC_LASTMOD, arUrl, enUrl);
    }
    for (const v of WATCH_VIDEOS) {
      const arUrl = `${SITE_URL}/videos/${v.slug}.html`;
      const enUrl = `${SITE_URL}/en/videos/${v.slug}.html`;
      addUrl(arUrl, "0.85", "monthly", STATIC_LASTMOD, arUrl, enUrl);
      addUrl(enUrl, "0.8", "monthly", STATIC_LASTMOD, arUrl, enUrl);
    }
    for (const a of articles) {
      if (!a?.slug || a.redirect_to || a.status === "draft" || STATIC_BLOG_SLUGS.includes(a.slug)) continue;
      const mod = (a.updated_at || a.published_at || today).split("T")[0];
      if (a.type === "landing") {
        const arUrl = `${SITE_URL}/landing/${a.slug}`;
        const enUrl = a.content_en || a.title_en ? `${SITE_URL}/en/landing/${a.slug}` : null;
        addUrl(arUrl, "0.9", "weekly", mod, arUrl, enUrl || arUrl);
        if (enUrl) addUrl(enUrl, "0.85", "weekly", mod, arUrl, enUrl);
      } else {
        const arUrl = `${SITE_URL}/pages/blog/${a.slug}`;
        const enUrl = a.content_en || a.title_en ? `${SITE_URL}/en/pages/blog/${a.slug}` : null;
        addUrl(arUrl, "0.85", "weekly", mod, arUrl, enUrl || arUrl);
        if (enUrl) addUrl(enUrl, "0.8", "weekly", mod, arUrl, enUrl);
      }
    }
    for (const svc of PROGRAMMATIC_SERVICES) {
      for (const city of PROGRAMMATIC_CITIES) {
        const arUrl = `${SITE_URL}/landing/${svc}-in-${city}`;
        const enUrl = `${SITE_URL}/en/landing/${svc}-in-${city}`;
        addUrl(arUrl, "0.85", "weekly", STATIC_LASTMOD, arUrl, enUrl);
        addUrl(enUrl, "0.8", "weekly", STATIC_LASTMOD, arUrl, enUrl);
      }
    }
  }

  xml += "</urlset>\n";
  return new Response(xml, {
    status: 200,
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=300, s-maxage=600"
    }
  });
}
