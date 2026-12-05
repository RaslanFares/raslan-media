import { corsHeaders, getBlobsStore } from "../config.mjs";

const MAX_TRACKED_PAGES = 1000;

/**
 * Extracts a canonical tracking key (slug or page identifier) from raw slug or path.
 * Returns empty string for invalid or non-trackable paths.
 */
export function normalizeTrackKey(rawSlug = "", rawPath = "") {
  const cleanSlug = String(rawSlug || "").trim().toLowerCase();
  if (cleanSlug) {
    return cleanSlug.replace(/^\/+|\/+$/g, "").replace(/\.html$/i, "");
  }

  const pathname = String(rawPath || "").split(/[?#]/)[0].trim();
  if (!pathname) return "";

  const articleMatch = pathname.match(/\/(?:en\/)?(?:pages\/blog|landing)\/([^/]+?)(?:\.html)?$/i);
  if (articleMatch) {
    try {
      return decodeURIComponent(articleMatch[1]).trim().toLowerCase();
    } catch {
      return articleMatch[1].trim().toLowerCase();
    }
  }

  if (/^\/(?:en\/)?glossary(?:\.html)?$/i.test(pathname)) {
    return "glossary";
  }

  const pageMatch = pathname.match(/^\/(?:en\/)?(services|work|about|contact)(?:\.html)?$/i);
  if (pageMatch) {
    return pageMatch[1].toLowerCase();
  }

  if (pathname === "/" || pathname === "/en" || pathname === "/en/" || pathname === "/index.html" || pathname === "/en/index.html") {
    return "home";
  }

  return "";
}

/**
 * Pure reducer applying a single tracked visit to the stats dictionary.
 */
export function applyTrackHit(currentStats = {}, event = {}) {
  const key = normalizeTrackKey(event.slug, event.path);
  if (!key) return { stats: { ...currentStats }, key: "", updated: false };

  const stats = { ...currentStats };
  const existing = stats[key] || {
    slug: key,
    type: event.type || "article",
    path: event.path || "",
    views: 0,
    arViews: 0,
    enViews: 0,
    aiViews: 0,
    aiBreakdown: {},
    lastViewedAt: null
  };

  const isEn = Boolean(event.isEn || /^\/en(?:\/|$)/i.test(String(event.path || "")));
  const aiEngine = String(event.aiEngine || "").trim().toLowerCase();
  const nextBreakdown = { ...(existing.aiBreakdown || {}) };
  if (aiEngine) {
    nextBreakdown[aiEngine] = (nextBreakdown[aiEngine] || 0) + 1;
  }

  stats[key] = {
    slug: key,
    type: existing.type || event.type || "article",
    path: event.path || existing.path || "",
    views: (existing.views || 0) + 1,
    arViews: (existing.arViews || 0) + (isEn ? 0 : 1),
    enViews: (existing.enViews || 0) + (isEn ? 1 : 0),
    aiViews: (existing.aiViews || 0) + (aiEngine ? 1 : 0),
    aiBreakdown: nextBreakdown,
    lastViewedAt: event.now || new Date().toISOString()
  };

  // Prune oldest least-viewed entries only if exceeding bound
  const keys = Object.keys(stats);
  if (keys.length > MAX_TRACKED_PAGES) {
    keys
      .sort((a, b) => (stats[b].views || 0) - (stats[a].views || 0))
      .slice(MAX_TRACKED_PAGES)
      .forEach((k) => { delete stats[k]; });
  }

  return { stats, key, updated: true, entry: stats[key] };
}

export function summarizeTrackStats(stats = {}) {
  let totalViews = 0;
  let totalArViews = 0;
  let totalEnViews = 0;
  let totalAiViews = 0;
  const entries = Object.values(stats || {});
  for (const item of entries) {
    totalViews += Number(item?.views || 0);
    totalArViews += Number(item?.arViews || 0);
    totalEnViews += Number(item?.enViews || 0);
    totalAiViews += Number(item?.aiViews || 0);
  }
  return {
    totalViews,
    totalArViews,
    totalEnViews,
    totalAiViews,
    trackedPages: entries.length
  };
}

export default async function seoTrackHandler(req, context) {
  const headers = corsHeaders({ "Cache-Control": "no-store" });
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers });

  if (req.method === "GET") {
    try {
      const seoStore = getBlobsStore("seo-data", context);
      const stats = (await seoStore.get("article-stats", { type: "json" })) || {};
      return new Response(JSON.stringify({
        success: true,
        stats,
        totals: summarizeTrackStats(stats)
      }), { headers });
    } catch (err) {
      return new Response(JSON.stringify({
        success: false,
        stats: {},
        totals: summarizeTrackStats({}),
        message: err.message
      }), { status: 200, headers });
    }
  }

  if (req.method !== "POST") {
    return new Response(JSON.stringify({ success: false, message: "Method not allowed" }), { status: 405, headers });
  }

  try {
    let body = {};
    try {
      body = await req.json();
    } catch {
      body = {};
    }

    const seoStore = getBlobsStore("seo-data", context);
    const current = (await seoStore.get("article-stats", { type: "json" })) || {};
    const { stats, key, updated, entry } = applyTrackHit(current, {
      slug: body.slug,
      path: body.path,
      type: body.type,
      isEn: body.isEn,
      aiEngine: body.aiEngine
    });

    if (!updated) {
      return new Response(JSON.stringify({ success: false, tracked: false, message: "Unrecognized page path/slug" }), {
        status: 400,
        headers
      });
    }

    await seoStore.setJSON("article-stats", stats);
    return new Response(JSON.stringify({
      success: true,
      tracked: true,
      key,
      entry,
      totals: summarizeTrackStats(stats)
    }), { headers });
  } catch (err) {
    return new Response(JSON.stringify({
      success: false,
      tracked: false,
      message: err.message
    }), { status: 200, headers });
  }
}
