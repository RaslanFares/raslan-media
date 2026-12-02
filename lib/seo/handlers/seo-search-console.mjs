import {
  SITE_HOST,
  SITE_URL,
  corsHeaders,
  getBlobsStore,
  getGoogleAccessToken,
  parseServiceAccountEnv
} from "../config.mjs";

export default async function seoSearchConsoleHandler(req, context) {
  const headers = corsHeaders();
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers });

  const sa = parseServiceAccountEnv(process.env.GOOGLE_GSC_SA_JSON || process.env.GOOGLE_INDEXING_SA_JSON);
  if (!sa) {
    return new Response(JSON.stringify({
      success: false,
      message: "GOOGLE_GSC_SA_JSON is not configured"
    }), { status: 400, headers });
  }

  try {
    const token = await getGoogleAccessToken(sa, "https://www.googleapis.com/auth/webmasters.readonly");
    const primaryProperty = process.env.GSC_SITE_URL || `sc-domain:${SITE_HOST}`;
    const fallbackProperty = primaryProperty.startsWith("sc-domain:") ? `${SITE_URL}/` : `sc-domain:${SITE_HOST}`;

    const url = new URL(req.url);
    const days = parseInt(url.searchParams.get("days") || "28", 10);
    const endDate = new Date().toISOString().split("T")[0];
    const startDate = new Date(Date.now() - days * 86400000).toISOString().split("T")[0];

    async function queryGsc(queryBody) {
      let prop = primaryProperty;
      let res = await fetch(
        `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(prop)}/searchAnalytics/query`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
          body: JSON.stringify(queryBody)
        }
      );
      if (!res.ok) {
        prop = fallbackProperty;
        res = await fetch(
          `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(prop)}/searchAnalytics/query`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
            body: JSON.stringify(queryBody)
          }
        );
      }
      return { res, property: prop };
    }

    const { res: qRes, property } = await queryGsc({
      startDate,
      endDate,
      dimensions: ["query"],
      rowLimit: 500,
      dataState: "all"
    });
    const qData = await qRes.json().catch(() => ({}));
    const rows = qData.rows || [];

    const topKeywords = rows.slice(0, 50).map(r => ({
      keyword: r.keys[0],
      clicks: r.clicks,
      impressions: r.impressions,
      ctr: Math.round(r.ctr * 10000) / 100,
      position: Math.round(r.position * 10) / 10
    }));

    const opportunities = rows
      .filter(r => r.position >= 5 && r.position <= 25 && r.impressions >= 5)
      .map(r => ({
        keyword: r.keys[0],
        position: Math.round(r.position * 10) / 10,
        impressions: r.impressions,
        clicks: r.clicks,
        score: Math.round((r.impressions * (26 - r.position)) / 10)
      }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 30);

    const seoStore = getBlobsStore("seo-data", context);
    const payload = {
      success: true,
      property,
      period: `${startDate} → ${endDate}`,
      total_queries: rows.length,
      top_keywords: topKeywords,
      opportunities,
      synced_at: new Date().toISOString()
    };
    await seoStore.setJSON("search-console-data", payload);

    return new Response(JSON.stringify(payload), { headers });
  } catch (err) {
    return new Response(JSON.stringify({ success: false, message: err.message }), { status: 500, headers });
  }
}
