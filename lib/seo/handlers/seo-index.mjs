import { SITE_URL, STATIC_BLOG_SLUGS, corsHeaders, getBlobsStore } from "../config.mjs";
import {
  notifyAllSearchEngines,
  submitUrlsToBingWebmaster,
  submitUrlsToGoogleIndexing,
  submitUrlsToIndexNow,
  submitUrlsToYandexWebmaster
} from "../indexing.mjs";
import { PROGRAMMATIC_CITIES, PROGRAMMATIC_SERVICES } from "./seo-sitemap.mjs";
import { WATCH_VIDEOS } from "../videos-catalog.mjs";

const CORE_ROOT_PAGES = ["", "about.html", "services.html", "work.html", "blog.html", "glossary.html", "contact.html"];

/**
 * Collects all existing website page URLs while excluding AI-generated blog articles.
 */
export function collectExistingNonGeneratedUrls(blogItems = []) {
  const seen = new Set();
  const urls = [];
  const counts = {
    core: 0,
    staticGuides: 0,
    programmaticLandings: 0,
    customLandings: 0,
    excludedGeneratedArticles: 0
  };

  const pushUnique = (u, bucket) => {
    if (!u || seen.has(u)) return;
    seen.add(u);
    urls.push(u);
    if (bucket) counts[bucket] += 1;
  };

  for (const p of CORE_ROOT_PAGES) {
    pushUnique(`${SITE_URL}/${p}`, "core");
    pushUnique(`${SITE_URL}/en/${p}`, "core");
  }

  for (const slug of STATIC_BLOG_SLUGS) {
    pushUnique(`${SITE_URL}/pages/blog/${slug}.html`, "staticGuides");
    pushUnique(`${SITE_URL}/en/pages/blog/${slug}.html`, "staticGuides");
  }

  for (const v of WATCH_VIDEOS) {
    pushUnique(`${SITE_URL}/videos/${v.slug}.html`, "staticGuides");
    pushUnique(`${SITE_URL}/en/videos/${v.slug}.html`, "staticGuides");
  }

  for (const svc of PROGRAMMATIC_SERVICES) {
    for (const city of PROGRAMMATIC_CITIES) {
      pushUnique(`${SITE_URL}/landing/${svc}-in-${city}`, "programmaticLandings");
      pushUnique(`${SITE_URL}/en/landing/${svc}-in-${city}`, "programmaticLandings");
    }
  }

  for (const item of blogItems || []) {
    if (!item?.slug || item.redirect_to || item.status === "draft") continue;
    if (STATIC_BLOG_SLUGS.includes(item.slug)) continue;
    if (item.type === "landing") {
      pushUnique(`${SITE_URL}/landing/${item.slug}`, "customLandings");
      if (item.content_en || item.title_en) {
        pushUnique(`${SITE_URL}/en/landing/${item.slug}`, "customLandings");
      }
    } else {
      counts.excludedGeneratedArticles += 1;
      if (item.content_en || item.title_en) counts.excludedGeneratedArticles += 1;
    }
  }

  return { urls, counts: { ...counts, total: urls.length } };
}

/**
 * Collects the newest N AI-generated blog articles (default 20) plus M landing pages
 * (default 10: newest custom landings topped up by programmatic city landings = up to 30 pages).
 */
export function collectLatestGeneratedArticleUrls(blogItems = [], limit = 20, landingLimit = 10) {
  const safeArticleLimit = Math.max(1, Math.min(Number(limit) || 20, 50));
  const safeLandingLimit = Math.max(0, Math.min(Number(landingLimit ?? 10), 50));

  const sortByNewest = (a, b) => {
    const ta = Date.parse(a.published_at || a.updated_at || a.date || "") || 0;
    const tb = Date.parse(b.published_at || b.updated_at || b.date || "") || 0;
    if (tb !== ta) return tb - ta;
    return (b.id || 0) - (a.id || 0);
  };

  const validItems = (blogItems || []).filter(item =>
    item?.slug &&
    !item.redirect_to &&
    item.status !== "draft" &&
    !STATIC_BLOG_SLUGS.includes(item.slug)
  );

  const generatedArticles = validItems
    .filter(item => item.type !== "landing")
    .sort(sortByNewest);

  const customLandings = validItems
    .filter(item => item.type === "landing")
    .sort(sortByNewest);

  const pickedArticles = generatedArticles.slice(0, safeArticleLimit);
  const pickedCustomLandings = customLandings.slice(0, safeLandingLimit);
  const remainingLandingSlots = Math.max(0, safeLandingLimit - pickedCustomLandings.length);

  const pickedProgrammaticLandings = [];
  if (remainingLandingSlots > 0) {
    for (const city of PROGRAMMATIC_CITIES) {
      for (const svc of PROGRAMMATIC_SERVICES) {
        if (pickedProgrammaticLandings.length >= remainingLandingSlots) break;
        pickedProgrammaticLandings.push(`${svc}-in-${city}`);
      }
      if (pickedProgrammaticLandings.length >= remainingLandingSlots) break;
    }
  }

  const seen = new Set();
  const urls = [];
  const pushUrl = (u) => {
    if (!u || seen.has(u)) return;
    seen.add(u);
    urls.push(u);
  };

  for (const item of pickedArticles) {
    pushUrl(`${SITE_URL}/pages/blog/${item.slug}`);
    if (item.content_en || item.title_en) {
      pushUrl(`${SITE_URL}/en/pages/blog/${item.slug}`);
    }
  }

  for (const item of pickedCustomLandings) {
    pushUrl(`${SITE_URL}/landing/${item.slug}`);
    if (item.content_en || item.title_en) {
      pushUrl(`${SITE_URL}/en/landing/${item.slug}`);
    }
  }

  for (const slug of pickedProgrammaticLandings) {
    pushUrl(`${SITE_URL}/landing/${slug}`);
    pushUrl(`${SITE_URL}/en/landing/${slug}`);
  }

  const landingsCount = pickedCustomLandings.length + pickedProgrammaticLandings.length;
  const pagesCount = pickedArticles.length + landingsCount;

  return {
    urls,
    articlesCount: pickedArticles.length,
    landingsCount,
    pagesCount,
    totalGeneratedArticles: generatedArticles.length,
    totalCustomLandings: customLandings.length,
    counts: {
      total: urls.length,
      articles: pickedArticles.length,
      landings: landingsCount,
      pages: pagesCount,
      totalGeneratedArticles: generatedArticles.length
    }
  };
}

export const BATCH_REINDEX_INTERVAL_HOURS = 48;
export const BATCH_REINDEX_JITTER_HOURS = 1;

/**
 * Checks whether the 48-hour 30-page batch reindex window has elapsed.
 */
export function shouldRunBatchReindex({
  lastBatchReindexAt = null,
  nowMs = Date.now(),
  intervalHours = BATCH_REINDEX_INTERVAL_HOURS,
  jitterHours = BATCH_REINDEX_JITTER_HOURS
} = {}) {
  if (!lastBatchReindexAt) {
    return {
      shouldRun: true,
      hoursSinceLastBatch: Infinity,
      nextEligibleAt: new Date(nowMs).toISOString(),
      reason: "no-previous-48h-batch"
    };
  }
  const prevMs = new Date(lastBatchReindexAt).getTime();
  if (Number.isNaN(prevMs)) {
    return {
      shouldRun: true,
      hoursSinceLastBatch: Infinity,
      nextEligibleAt: new Date(nowMs).toISOString(),
      reason: "invalid-timestamp"
    };
  }
  const hoursElapsed = (nowMs - prevMs) / (1000 * 60 * 60);
  const threshold = Math.max(1, intervalHours - jitterHours);
  return {
    shouldRun: hoursElapsed >= threshold,
    hoursSinceLastBatch: hoursElapsed,
    nextEligibleAt: new Date(prevMs + intervalHours * 60 * 60 * 1000).toISOString(),
    reason: hoursElapsed >= threshold ? "interval-elapsed" : "within-48h-cooldown"
  };
}

async function appendIndexLog(seoStore, { urls, results, source }) {
  if (!seoStore || !urls?.length) return;
  try {
    let indexLog = (await seoStore.get("index-log", { type: "json" })) || [];
    indexLog.push({
      timestamp: new Date().toISOString(),
      urls_count: urls.length,
      urls: urls.slice(0, 25),
      results,
      services_count: results.length,
      successful: results.filter(r => r.success || r.ok).length,
      success: results.some(r => r.success || r.ok),
      source
    });
    if (indexLog.length > 100) indexLog = indexLog.slice(-100);
    await seoStore.setJSON("index-log", indexLog);
  } catch {}
}

export async function seoIndexAllHandler(req, context) {
  const headers = corsHeaders();
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers });

  if (req.method === "GET") {
    try {
      const reqUrl = new URL(req.url, SITE_URL);
      const scope = reqUrl.searchParams.get("scope");
      if (scope !== "existing" && scope !== "latest-articles") {
        return new Response(JSON.stringify({ error: "Unsupported GET query; use ?scope=existing or ?scope=latest-articles" }), { status: 400, headers });
      }
      let blogItems = [];
      let lastBatchReindexAt = null;
      try {
        const siteStore = getBlobsStore("site-data", context);
        const siteData = (await siteStore.get("content", { type: "json" })) || { blog: [] };
        blogItems = siteData.blog || [];
      } catch {}
      try {
        const seoStore = getBlobsStore("seo-data", context);
        lastBatchReindexAt = await seoStore.get("last-batch-reindex-at", { type: "json" });
      } catch {}
      const collected = scope === "latest-articles"
        ? collectLatestGeneratedArticleUrls(
            blogItems,
            reqUrl.searchParams.get("limit") || 20,
            reqUrl.searchParams.get("landingLimit") ?? 10
          )
        : collectExistingNonGeneratedUrls(blogItems);
      const batchSchedule = {
        lastBatchReindexAt,
        ...shouldRunBatchReindex({ lastBatchReindexAt })
      };
      return new Response(JSON.stringify({ success: true, scope, batchSchedule, ...collected }), { headers });
    } catch (err) {
      return new Response(JSON.stringify({ success: false, message: err.message }), { status: 500, headers });
    }
  }

  if (req.method !== "POST") return new Response(JSON.stringify({ error: "Method not allowed" }), { status: 405, headers });

  try {
    const body = await req.json();
    const urls = Array.isArray(body?.urls) ? body.urls : [];
    if (!urls.length) return new Response(JSON.stringify({ success: false, message: "URLs required" }), { status: 400, headers });

    const seoStore = getBlobsStore("seo-data", context);
    const report = await notifyAllSearchEngines(urls, seoStore, body.source || "manual");
    return new Response(JSON.stringify({
      success: report.results.some(r => r.success),
      submitted_urls_count: report.urls.length,
      ...report
    }), { headers });
  } catch (err) {
    return new Response(JSON.stringify({ success: false, message: err.message }), { status: 500, headers });
  }
}

export async function seoIndexNowHandler(req, context) {
  const headers = corsHeaders();
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers });
  if (req.method !== "POST") return new Response(JSON.stringify({ error: "Method not allowed" }), { status: 405, headers });

  try {
    const body = await req.json();
    const urls = [...new Set((Array.isArray(body?.urls) ? body.urls : []).filter(Boolean))];
    if (!urls.length) return new Response(JSON.stringify({ success: false, message: "URLs required" }), { status: 400, headers });

    let seoStore = null;
    try {
      seoStore = getBlobsStore("seo-data", context);
    } catch {}

    const [inRes, bingWmRes, yandexRes] = await Promise.all([
      submitUrlsToIndexNow(urls),
      submitUrlsToBingWebmaster(urls),
      submitUrlsToYandexWebmaster(urls, seoStore)
    ]);
    const results = [
      ...inRes.map(r => ({ ...r, submitted: r.ok ? urls.length : 0 })),
      {
        service: "Bing Webmaster API",
        status: bingWmRes.status,
        ok: bingWmRes.ok,
        submitted: bingWmRes.submitted || 0,
        quotaExceeded: Boolean(bingWmRes.quotaExceeded),
        error: bingWmRes.error || bingWmRes.detail
      },
      ...yandexRes
    ];

    if (seoStore && !body?.skipLog) {
      await appendIndexLog(seoStore, {
        urls,
        results,
        source: body?.source || "index-now"
      });
    }

    if (seoStore && (body?.record48h || /latest-(?:20|30)|48h/i.test(body?.source || ""))) {
      try {
        await seoStore.setJSON("last-batch-reindex-at", new Date().toISOString());
      } catch {}
    }

    return new Response(JSON.stringify({
      success: results.some(r => r.ok),
      submitted_urls_count: urls.length,
      bing_submitted: bingWmRes.submitted || 0,
      bing_quota_exceeded: Boolean(bingWmRes.quotaExceeded),
      results
    }), { headers });
  } catch (err) {
    return new Response(JSON.stringify({ success: false, message: err.message }), { status: 500, headers });
  }
}

export async function seoGoogleIndexHandler(req, context) {
  const headers = corsHeaders();
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers });
  if (req.method !== "POST") return new Response(JSON.stringify({ error: "Method not allowed" }), { status: 405, headers });

  try {
    const body = await req.json();
    const urls = [...new Set((Array.isArray(body?.urls) ? body.urls : []).filter(Boolean))];
    if (!urls.length) return new Response(JSON.stringify({ success: false, message: "URLs required" }), { status: 400, headers });

    const results = await submitUrlsToGoogleIndexing(urls, body.type || "URL_UPDATED");
    const succeededCount = results.filter(r => r.success).length;
    const failedCount = results.length - succeededCount;

    if (body?.logRun) {
      try {
        const seoStore = getBlobsStore("seo-data", context);
        await appendIndexLog(seoStore, {
          urls,
          results: results.map(r => ({ service: "Google Indexing API", ...r })),
          source: body?.source || "google-index"
        });
      } catch {}
    }

    return new Response(JSON.stringify({
      success: results.every(r => r.success),
      submitted_urls_count: urls.length,
      succeeded_count: succeededCount,
      failed_count: failedCount,
      results
    }), { headers });
  } catch (err) {
    return new Response(JSON.stringify({ success: false, message: err.message }), { status: 500, headers });
  }
}
