import { SITE_URL, corsHeaders, getBlobsStore } from "../config.mjs";
import { cleanEnglishSeoSlug } from "../slug.mjs";
import { linkArticleBidirectionally } from "../internal-links.mjs";
import { notifyAllSearchEngines } from "../indexing.mjs";

export default async function seoPublishHandler(req, context) {
  const headers = corsHeaders();
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers });

  const siteStore = getBlobsStore("site-data", context);
  const seoStore = getBlobsStore("seo-data", context);

  if (req.method === "POST") {
    try {
      const body = await req.json();
      const { article, keyword_id, autoIndex = true } = body;
      if (!article?.title) {
        return new Response(JSON.stringify({ success: false, message: "العنوان مطلوب" }), { status: 400, headers });
      }

      const siteData = (await siteStore.get("content", { type: "json" })) || { portfolio: [], blog: [] };
      if (!siteData.blog) siteData.blog = [];

      const type = article.type || "article";
      let finalSlug = cleanEnglishSeoSlug(article.slug || "", article.focusKeyword || article.title, article.category || type, article.title_en || "");
      let existingIdx = siteData.blog.findIndex(a => a.slug === finalSlug);

      const now = new Date().toISOString();
      const maxId = siteData.blog.reduce((m, a) => Math.max(m, a.id || 0), 0);

      const articleData = {
        id: existingIdx !== -1 ? siteData.blog[existingIdx].id : maxId + 1,
        title: article.title,
        slug: finalSlug,
        category: article.category || (type === "landing" ? "صفحات هبوط" : "إنتاج سينمائي"),
        type,
        excerpt: article.excerpt || "",
        date: article.date || now.split("T")[0],
        focusKeyword: article.focusKeyword || article.title,
        keywords: article.keywords || "",
        metaDesc: article.metaDesc || article.excerpt || "",
        content: article.content || "",
        image: article.image || `${SITE_URL}/assets/stills/still-camera.webp`,
        ogTitle: article.title,
        ogDesc: article.metaDesc || article.excerpt || "",
        faq: article.faq || [],
        sections: article.sections || [],
        title_en: article.title_en || "",
        metaDesc_en: article.metaDesc_en || "",
        excerpt_en: article.excerpt_en || "",
        content_en: article.content_en || "",
        faq_en: article.faq_en || [],
        sections_en: article.sections_en || [],
        focusKeyword_en: article.focusKeyword_en || "",
        source: article.source || "manual",
        published_at: now,
        updated_at: now
      };

      if (existingIdx !== -1) siteData.blog[existingIdx] = articleData;
      else siteData.blog.push(articleData);

      try { linkArticleBidirectionally(finalSlug, siteData); } catch {}
      await siteStore.setJSON("content", siteData);

      if (keyword_id) {
        try {
          const keywords = (await seoStore.get("keywords", { type: "json" })) || [];
          const kwIdx = keywords.findIndex(k => k.id === keyword_id);
          if (kwIdx !== -1) {
            keywords[kwIdx].status = "published";
            keywords[kwIdx].published_at = now;
            keywords[kwIdx].article_id = articleData.id;
            keywords[kwIdx].article_slug = finalSlug;
            await seoStore.setJSON("keywords", keywords);
          }
        } catch {}
      }

      if (type === "landing") {
        await seoStore.setJSON("last-landing-published-at", now);
      } else {
        await seoStore.setJSON("last-article-published-at", now);
      }

      const hasEn = Boolean(articleData.content_en && articleData.title_en);
      const urls = type === "landing"
        ? [`${SITE_URL}/landing/${finalSlug}`, ...(hasEn ? [`${SITE_URL}/en/landing/${finalSlug}`] : [])]
        : [`${SITE_URL}/pages/blog/${finalSlug}`, ...(hasEn ? [`${SITE_URL}/en/pages/blog/${finalSlug}`] : [])];

      const indexing = autoIndex ? await notifyAllSearchEngines(urls, seoStore, "manual-publish") : null;

      return new Response(JSON.stringify({
        success: true,
        message: `تم النشر بنجاح: ${articleData.title}`,
        article: articleData,
        urls,
        indexing,
        totalArticles: siteData.blog.length
      }), { headers });
    } catch (err) {
      return new Response(JSON.stringify({ success: false, message: err.message }), { status: 500, headers });
    }
  }

  if (req.method === "GET") {
    try {
      const siteData = (await siteStore.get("content", { type: "json" })) || { blog: [] };
      const keywords = (await seoStore.get("keywords", { type: "json" })) || [];
      const lastLandingAt = await seoStore.get("last-landing-published-at", { type: "json" });
      const lastArticleAt = await seoStore.get("last-article-published-at", { type: "json" });
      const blog = siteData.blog || [];
      return new Response(JSON.stringify({
        success: true,
        stats: {
          total_articles: blog.filter(a => a.type !== "landing").length,
          total_landings: blog.filter(a => a.type === "landing").length,
          total_keywords: keywords.length,
          pending_keywords: keywords.filter(k => k.status === "pending").length,
          published_keywords: keywords.filter(k => k.status === "published").length,
          last_landing_published_at: lastLandingAt,
          last_article_published_at: lastArticleAt
        }
      }), { headers });
    } catch (err) {
      return new Response(JSON.stringify({ success: false, message: err.message }), { status: 500, headers });
    }
  }

  return new Response(JSON.stringify({ error: "Method not allowed" }), { status: 405, headers });
}
