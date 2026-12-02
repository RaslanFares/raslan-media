import {
  SITE_HOST,
  SITE_URL,
  corsHeaders,
  getBlobsStore,
  getGoogleAccessToken,
  parseServiceAccountEnv
} from "../config.mjs";

export default async function seoGscOpportunitiesHandler(req, context) {
  const headers = corsHeaders();
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers });

  const sa = parseServiceAccountEnv(process.env.GOOGLE_GSC_SA_JSON || process.env.GOOGLE_INDEXING_SA_JSON);
  if (!sa) {
    return new Response(JSON.stringify({ success: false, message: "GSC Service Account not configured", opportunities: [] }), {
      status: 400,
      headers
    });
  }

  try {
    const token = await getGoogleAccessToken(sa, "https://www.googleapis.com/auth/webmasters.readonly");
    const prop = process.env.GSC_SITE_URL || `sc-domain:${SITE_HOST}`;
    const endDate = new Date().toISOString().split("T")[0];
    const startDate = new Date(Date.now() - 28 * 86400000).toISOString().split("T")[0];

    const res = await fetch(
      `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(prop)}/searchAnalytics/query`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({
          startDate,
          endDate,
          dimensions: ["query"],
          rowLimit: 500,
          dimensionFilterGroups: [{
            filters: [{ dimension: "query", operator: "notContains", expression: "raslan" }]
          }]
        })
      }
    );

    const data = await res.json().catch(() => ({}));
    const rows = data.rows || [];

    const seoStore = getBlobsStore("seo-data", context);
    const existingKws = ((await seoStore.get("keywords", { type: "json" })) || []).map(k => (k.keyword || "").trim().toLowerCase());
    const existingSet = new Set(existingKws);

    const opportunities = rows
      .filter(r => r.position >= 5 && r.position <= 20 && r.impressions >= 10)
      .map(r => ({
        keyword: r.keys[0],
        position: Math.round(r.position * 10) / 10,
        impressions: r.impressions,
        clicks: r.clicks,
        ctr: Math.round(r.ctr * 10000) / 100,
        score: Math.round((r.impressions * (21 - r.position)) / 10),
        alreadyTargeted: existingSet.has(r.keys[0].trim().toLowerCase())
      }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 50);

    return new Response(JSON.stringify({
      success: true,
      property: prop,
      source: `${SITE_URL}/`,
      opportunities
    }), { headers });
  } catch (err) {
    return new Response(JSON.stringify({ success: false, message: err.message, opportunities: [] }), { status: 500, headers });
  }
}
