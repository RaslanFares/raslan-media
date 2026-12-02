import { corsHeaders, getBlobsStore } from "../config.mjs";

const MEDIA_SEEDS = [
  { seed: "شركة انتاج اعلامي", cluster: "cinematic-production", market: "egypt", location: 2818 },
  { seed: "شركة ميديا برودكشن", cluster: "commercial-video-production", market: "egypt", location: 2818 },
  { seed: "تصوير منتجات احترافي", cluster: "commercial-photography", market: "egypt", location: 2818 },
  { seed: "تصوير اعلانات تجارية", cluster: "commercial-video-production", market: "egypt", location: 2818 },
  { seed: "استوديو بودكاست", cluster: "brand-campaign-production", market: "egypt", location: 2818 },
  { seed: "شركة تصوير فيديو في الرياض", cluster: "cinematic-production", market: "saudi", location: 2682 },
  { seed: "شركة انتاج اعلامي السعودية", cluster: "brand-campaign-production", market: "saudi", location: 2682 },
  { seed: "تصوير ريلز احترافي", cluster: "social-media-content-production", market: "saudi", location: 2682 }
];

export default async function seoDataforseoHandler(req, context) {
  const headers = corsHeaders();
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers });

  const login = process.env.DATAFORSEO_LOGIN;
  const password = process.env.DATAFORSEO_PASSWORD;
  if (!login || !password) {
    return new Response(JSON.stringify({ success: false, message: "DATAFORSEO_LOGIN/PASSWORD missing" }), { status: 400, headers });
  }

  try {
    const authHeader = `Basic ${Buffer.from(`${login}:${password}`).toString("base64")}`;
    const url = new URL(req.url);
    const customSeed = url.searchParams.get("seed");
    const marketParam = url.searchParams.get("market") || "egypt";
    const seedsToQuery = customSeed
      ? [{ seed: customSeed, cluster: "cinematic-production", market: marketParam, location: marketParam === "saudi" ? 2682 : 2818 }]
      : [MEDIA_SEEDS[Math.floor(Math.random() * MEDIA_SEEDS.length)]];

    const store = getBlobsStore("seo-data", context);
    const existing = (await store.get("keywords", { type: "json" })) || [];
    const existingSet = new Set(existing.map(k => (k.keyword || "").trim().toLowerCase()));
    const maxId = existing.reduce((m, k) => Math.max(m, k.id || 0), 0);
    const added = [];
    const now = new Date().toISOString();

    for (const s of seedsToQuery) {
      const dfRes = await fetch("https://api.dataforseo.com/v3/keywords_data/google_ads/keywords_for_keywords/live", {
        method: "POST",
        headers: { Authorization: authHeader, "Content-Type": "application/json" },
        body: JSON.stringify([{ keywords: [s.seed], location_code: s.location, language_code: "ar", sort_by: "search_volume" }])
      });
      const dfJson = await dfRes.json();
      const items = dfJson?.tasks?.[0]?.result || [];
      const top = items
        .filter(it => it.keyword && !existingSet.has(it.keyword.trim().toLowerCase()) && it.keyword.trim().split(/\s+/).length >= 3)
        .slice(0, 10);

      for (const item of top) {
        const kwText = item.keyword.trim();
        existingSet.add(kwText.toLowerCase());
        const kwObj = {
          id: maxId + added.length + 1,
          keyword: kwText,
          keyword_en: "",
          volume: (item.search_volume || 0) >= 500 ? "high" : "medium",
          search_volume: item.search_volume || 0,
          difficulty: item.competition === "HIGH" ? "high" : "low",
          cluster: s.cluster,
          type: "article",
          lang: "ar",
          market: s.market,
          status: "pending",
          priority: 2,
          source: "dataforseo",
          created_at: now
        };
        existing.push(kwObj);
        added.push(kwObj);
      }
    }

    if (added.length) await store.setJSON("keywords", existing);
    return new Response(JSON.stringify({
      success: true,
      message: `تم جلب ${added.length} كلمة مفتاحية حقيقية للإنتاج المرئي عبر DataForSEO`,
      added
    }), { headers });
  } catch (err) {
    return new Response(JSON.stringify({ success: false, message: err.message }), { status: 500, headers });
  }
}
