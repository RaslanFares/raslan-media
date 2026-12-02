import { corsHeaders, getBlobsStore } from "../config.mjs";
import { discoverMediaKeywords } from "../cron-worker.mjs";
import { detectMarket } from "../prompts.mjs";

export const MEDIA_STARTER_KEYWORDS = [
  { keyword: "شركة إنتاج إعلامي وميديا برودكشن في الشيخ زايد", keyword_en: "media production company sheikh zayed", cluster: "cinematic-production", market: "egypt", volume: "high", difficulty: "low", type: "article", priority: 1 },
  { keyword: "اسعار تصوير اعلانات تجارية وفيديو برومو في مصر", keyword_en: "commercial video production pricing egypt", cluster: "commercial-video-production", market: "egypt", volume: "high", difficulty: "low", type: "article", priority: 2 },
  { keyword: "شركة تصوير منتجات احترافية للمتاجر والعطور في القاهرة", keyword_en: "product photography studio cairo", cluster: "commercial-photography", market: "egypt", volume: "high", difficulty: "low", type: "article", priority: 3 },
  { keyword: "تصوير فيديوهات ريلز وتيك توك احترافية في التجمع الخامس", keyword_en: "reels video production new cairo", cluster: "social-media-content-production", market: "egypt", volume: "high", difficulty: "low", type: "article", priority: 4 },
  { keyword: "انتاج اعلانات فيديو بالذكاء الاصطناعي في مصر والسعودية", keyword_en: "ai commercial video production egypt saudi", cluster: "ai-video-production", market: "egypt", volume: "medium", difficulty: "low", type: "article", priority: 5 },
  { keyword: "افضل شركة انتاج سينمائي وتصوير شركات في الرياض", keyword_en: "cinema production company riyadh", cluster: "cinematic-production", market: "saudi", volume: "high", difficulty: "medium", type: "article", priority: 6 },
  { keyword: "تكلفة تصوير اعلان تجاري 4K للشركات في جدة والرياض", keyword_en: "commercial ad shoot cost jeddah riyadh", cluster: "commercial-video-production", market: "saudi", volume: "high", difficulty: "low", type: "article", priority: 7 },
  { keyword: "شركة مونتاج فيديو وتصحيح الوان سينمائي في السعودية", keyword_en: "professional video editing color grading saudi", cluster: "professional-video-editing", market: "saudi", volume: "medium", difficulty: "low", type: "article", priority: 8 },
  { keyword: "تصوير فيديو عقاري ومشاريع معمارية بالدرون 4K في القاهرة", keyword_en: "real estate video production cairo", cluster: "commercial-photography", market: "egypt", volume: "medium", difficulty: "low", type: "article", priority: 9 },
  { keyword: "استوديو تصوير بودكاست متكامل الصوت والاضاءة في القاهرة", keyword_en: "podcast production studio cairo", cluster: "brand-campaign-production", market: "egypt", volume: "medium", difficulty: "low", type: "article", priority: 10 }
];

export default async function seoKeywordsHandler(req, context) {
  const headers = corsHeaders();
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers });

  const store = getBlobsStore("seo-data", context, { strong: true });
  const getKeywords = async () => (await store.get("keywords", { type: "json", consistency: "strong" })) || [];
  const saveKeywords = async list => store.setJSON("keywords", list);

  const url = new URL(req.url);
  const action = url.searchParams.get("action");

  if (req.method === "GET") {
    const keywords = await getKeywords();

    if (action === "seed") {
      const maxId = keywords.reduce((m, k) => Math.max(m, k.id || 0), 0);
      const added = [];
      const now = new Date().toISOString();
      MEDIA_STARTER_KEYWORDS.forEach((item, idx) => {
        if (keywords.some(k => k.keyword.trim().toLowerCase() === item.keyword.trim().toLowerCase())) return;
        const kw = { id: maxId + added.length + 1, ...item, lang: "ar", status: "pending", created_at: now, source: "starter-seed" };
        keywords.push(kw);
        added.push(kw);
      });
      if (added.length) await saveKeywords(keywords);
      return new Response(JSON.stringify({
        success: true,
        message: `تم إضافة ${added.length} كلمة مفتاحية تأسيسية للإنتاج المرئي`,
        added,
        stats: { total: keywords.length, published: keywords.filter(k => k.status === "published").length, pending: keywords.filter(k => k.status === "pending").length }
      }), { headers });
    }

    if (action === "discover") {
      const apiKey = process.env.GROQ_API_KEY_KEYWORDS || process.env.GROQ_API_KEY;
      if (!apiKey) {
        return new Response(JSON.stringify({ success: false, message: "GROQ_API_KEY غير مضبوط" }), { status: 500, headers });
      }
      const discovered = await discoverMediaKeywords(apiKey, keywords, store);
      const maxId = keywords.reduce((m, k) => Math.max(m, k.id || 0), 0);
      const added = [];
      const now = new Date().toISOString();
      discovered.forEach((kw, idx) => {
        if (!kw?.keyword || keywords.some(e => e.keyword.trim().toLowerCase() === kw.keyword.trim().toLowerCase())) return;
        const item = {
          id: maxId + added.length + 1,
          keyword: kw.keyword.trim(),
          keyword_en: kw.keyword_en || "",
          volume: kw.volume || "medium",
          difficulty: kw.difficulty || "low",
          cluster: kw.cluster || "cinematic-production",
          type: "article",
          lang: kw.lang || "ar",
          market: kw.market || detectMarket(kw.keyword),
          status: "pending",
          priority: keywords.length + idx + 1,
          created_at: now,
          source: "ai-dashboard"
        };
        keywords.push(item);
        added.push(item);
      });
      await saveKeywords(keywords);
      return new Response(JSON.stringify({
        success: true,
        message: `تم اكتشاف ${added.length} كلمة مفتاحية جديدة لرسلان ميديا`,
        added,
        stats: { total: keywords.length, published: keywords.filter(k => k.status === "published").length, pending: keywords.filter(k => k.status === "pending").length }
      }), { headers });
    }

    const status = url.searchParams.get("status");
    const cluster = url.searchParams.get("cluster");
    let filtered = keywords;
    if (status) filtered = filtered.filter(k => k.status === status);
    if (cluster) filtered = filtered.filter(k => k.cluster === cluster);
    filtered.sort((a, b) => (a.priority ?? 999) - (b.priority ?? 999));

    const cronLog = (await store.get("cron-log", { type: "json" })) || [];
    const lastLandingPublishedAt = await store.get("last-landing-published-at", { type: "json" });
    return new Response(JSON.stringify({
      success: true,
      total: keywords.length,
      filtered: filtered.length,
      keywords: filtered,
      cronLog,
      lastLandingPublishedAt,
      stats: {
        total: keywords.length,
        published: keywords.filter(k => k.status === "published").length,
        pending: keywords.filter(k => k.status === "pending").length,
        landing: keywords.filter(k => k.type === "landing").length
      }
    }), { headers });
  }

  if (req.method === "POST") {
    try {
      const body = await req.json();
      const items = Array.isArray(body) ? body : [body];
      const keywords = await getKeywords();
      const maxId = keywords.reduce((m, k) => Math.max(m, k.id || 0), 0);
      const added = [];
      const now = new Date().toISOString();

      items.forEach((item, i) => {
        const kwText = String(item?.keyword || "").trim();
        if (!kwText || keywords.some(k => k.keyword.trim().toLowerCase() === kwText.toLowerCase())) return;
        const kw = {
          id: maxId + added.length + 1,
          keyword: kwText,
          keyword_en: item.keyword_en || "",
          volume: item.volume || "medium",
          difficulty: item.difficulty || "low",
          cluster: item.cluster || "cinematic-production",
          type: item.type || "article",
          lang: item.lang || "ar",
          market: item.market || detectMarket(kwText),
          status: "pending",
          priority: item.priority !== undefined ? item.priority : keywords.length + i + 1,
          source: item.source || "manual",
          created_at: now
        };
        keywords.push(kw);
        added.push(kw);
      });
      await saveKeywords(keywords);
      return new Response(JSON.stringify({ success: true, message: `تم إضافة ${added.length} كلمة مفتاحية`, added }), { headers });
    } catch (err) {
      return new Response(JSON.stringify({ success: false, message: err.message }), { status: 400, headers });
    }
  }

  if (req.method === "PUT") {
    try {
      const body = await req.json();
      const keywords = await getKeywords();
      const idx = keywords.findIndex(k => k.id === body.id);
      if (idx === -1) return new Response(JSON.stringify({ success: false, message: "الكلمة غير موجودة" }), { status: 404, headers });
      keywords[idx] = { ...keywords[idx], ...body };
      await saveKeywords(keywords);
      return new Response(JSON.stringify({ success: true, keyword: keywords[idx] }), { headers });
    } catch (err) {
      return new Response(JSON.stringify({ success: false, message: err.message }), { status: 400, headers });
    }
  }

  if (req.method === "DELETE") {
    try {
      const { id } = await req.json();
      let keywords = await getKeywords();
      const before = keywords.length;
      keywords = keywords.filter(k => k.id !== id);
      if (keywords.length === before) return new Response(JSON.stringify({ success: false, message: "الكلمة غير موجودة" }), { status: 404, headers });
      await saveKeywords(keywords);
      return new Response(JSON.stringify({ success: true, message: "تم الحذف" }), { headers });
    } catch (err) {
      return new Response(JSON.stringify({ success: false, message: err.message }), { status: 400, headers });
    }
  }

  return new Response(JSON.stringify({ error: "Method not allowed" }), { status: 405, headers });
}
