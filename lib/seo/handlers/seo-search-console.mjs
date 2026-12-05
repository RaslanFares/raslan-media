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

    // Fetch page+query dimensions for Striking Distance CTR Boost (pos 4-18, high impressions, low CTR)
    let strikingDistancePages = [];
    try {
      const { res: pqRes } = await queryGsc({
        startDate,
        endDate,
        dimensions: ["page", "query"],
        rowLimit: 500,
        dataState: "all"
      });
      if (pqRes.ok) {
        const pqData = await pqRes.json().catch(() => ({}));
        const bySlug = new Map();
        for (const r of pqData.rows || []) {
          const pageUrl = r.keys?.[0] || "";
          const query = r.keys?.[1] || "";
          if (!query || query.toLowerCase().includes("raslan")) continue;
          if (r.position < 4 || r.position > 18 || r.impressions < 25 || (r.ctr || 0) >= 0.025) continue;
          const m = pageUrl.match(/\/(?:en\/)?(?:pages\/blog|landing)\/([^/?#]+?)(?:\.html)?$/i);
          if (!m) continue;
          const slug = decodeURIComponent(m[1]);
          const isEn = /\/en\//.test(pageUrl);
          const prev = bySlug.get(slug);
          if (!prev || r.impressions > prev.impressions) {
            bySlug.set(slug, {
              page: pageUrl,
              slug,
              isEn,
              keyword: query,
              position: Math.round(r.position * 10) / 10,
              impressions: r.impressions,
              clicks: r.clicks,
              ctr: Math.round((r.ctr || 0) * 10000) / 100
            });
          }
        }
        strikingDistancePages = Array.from(bySlug.values())
          .sort((a, b) => b.impressions - a.impressions)
          .slice(0, 15);
      }
    } catch {}

    let pageStats = {};
    let topPages = [];
    let totalClicks = 0;
    let totalImpressions = 0;

    try {
      const { res: pageRes } = await queryGsc({
        startDate,
        endDate,
        dimensions: ["page"],
        rowLimit: 500,
        dataState: "all"
      });
      if (pageRes.ok) {
        const pageData = await pageRes.json();
        const pageRows = pageData.rows || [];
        const aggregated = new Map();

        for (const row of pageRows) {
          const pageUrl = row.keys?.[0] || "";
          const clicks = Number(row.clicks || 0);
          const impressions = Number(row.impressions || 0);
          const position = Number(row.position || 0);
          totalClicks += clicks;
          totalImpressions += impressions;

          const key = normalizeGscPageKey(pageUrl);
          if (!key) continue;

          const existing = aggregated.get(key) || {
            key,
            clicks: 0,
            impressions: 0,
            weightedPosition: 0,
            fallbackPosition: position,
            urls: []
          };
          existing.clicks += clicks;
          existing.impressions += impressions;
          existing.weightedPosition += position * Math.max(impressions, 1);
          existing.urls.push({
            url: pageUrl,
            clicks,
            impressions,
            ctr: Math.round((row.ctr || 0) * 10000) / 100,
            position: Math.round(position * 10) / 10
          });
          aggregated.set(key, existing);
        }

        for (const [key, item] of aggregated.entries()) {
          const denom = item.impressions > 0 ? item.impressions : Math.max(item.urls.length, 1);
          pageStats[key] = {
            key,
            clicks: item.clicks,
            impressions: item.impressions,
            ctr: item.impressions > 0 ? Math.round((item.clicks / item.impressions) * 10000) / 100 : 0,
            position: Math.round((item.weightedPosition / denom) * 10) / 10,
            urls: item.urls.slice(0, 4)
          };
        }

        topPages = pageRows
          .map(r => ({
            url: r.keys?.[0] || "",
            key: normalizeGscPageKey(r.keys?.[0] || ""),
            clicks: Number(r.clicks || 0),
            impressions: Number(r.impressions || 0),
            ctr: Math.round((r.ctr || 0) * 10000) / 100,
            position: Math.round(Number(r.position || 0) * 10) / 10
          }))
          .sort((a, b) => (b.clicks - a.clicks) || (b.impressions - a.impressions))
          .slice(0, 40);
      }
    } catch {}

    const seoStore = getBlobsStore("seo-data", context);
    const payload = {
      success: true,
      property,
      period: `${startDate} → ${endDate}`,
      total_queries: rows.length,
      total_clicks: totalClicks,
      total_impressions: totalImpressions,
      top_keywords: topKeywords,
      opportunities,
      striking_distance_pages: strikingDistancePages,
      page_stats: pageStats,
      top_pages: topPages,
      synced_at: new Date().toISOString()
    };
    await seoStore.setJSON("search-console-data", payload);

    return new Response(JSON.stringify(payload), { headers });
  } catch (err) {
    return new Response(JSON.stringify({ success: false, message: err.message }), { status: 500, headers });
  }
}

export function normalizeGscPageKey(pageUrl = "") {
  try {
    const u = new URL(String(pageUrl));
    const p = u.pathname;
    const artMatch = p.match(/\/(?:en\/)?(?:pages\/blog|landing)\/([^/?#]+?)(?:\.html)?$/i);
    if (artMatch) return decodeURIComponent(artMatch[1]).trim().toLowerCase();
    const coreMatch = p.match(/^\/(?:en\/)?(glossary|services|work|about|contact)(?:\.html)?$/i);
    if (coreMatch) return coreMatch[1].toLowerCase();
    if (p === "/" || p === "/en" || p === "/en/" || p === "/index.html" || p === "/en/index.html") return "home";
    return p.replace(/^\/+|\/+$/g, "").toLowerCase();
  } catch {
    return "";
  }
}
