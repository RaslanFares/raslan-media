/**
 * Submits website URLs to Google Indexing API, Bing Webmaster Indexing API, and IndexNow.
 *
 * Modes:
 *   Default (`existing`): fetches sitemap.xml and submits all live 200 pages excluding generated articles.
 *   `--latest-articles`: fetches `/api/index-all?scope=latest-articles&limit=20` and submits latest generated articles.
 */
const args = process.argv.slice(2);
const latestMode = args.includes("--latest-articles");
const respect48h = args.includes("--respect-48h");
const forceRun = args.includes("--force");
const urlArg = args.find(a => a.startsWith("http"));
const BASE_URL = (urlArg || "https://raslanmedia.raslans.net").replace(/\/+$/, "");

const STATIC_GUIDES = new Set([
  "cinematic-production.html",
  "commercial-video-production.html",
  "professional-video-editing.html",
  "ai-video-production.html",
  "commercial-photography.html",
  "social-media-content-production.html",
  "creative-direction.html",
  "brand-campaign-production.html"
]);

export function isGeneratedArticleUrl(url) {
  const m = String(url || "").match(/\/(?:en\/)?pages\/blog\/([^/?#]+)$/);
  if (!m) return false;
  return !STATIC_GUIDES.has(m[1]);
}

async function verifyLiveUrls(candidates) {
  const liveUrls = [];
  let cursor = 0;
  await Promise.all(Array.from({ length: 15 }, async () => {
    while (true) {
      const i = cursor++;
      if (i >= candidates.length) break;
      const u = candidates[i];
      try {
        const r = await fetch(u, { method: "HEAD" });
        if (r.ok) liveUrls.push(u);
      } catch {}
    }
  }));
  return liveUrls;
}

async function main() {
  let candidates = [];
  let modeLabel = "existing-non-generated";

  if (latestMode) {
    modeLabel = "latest-30-articles-and-landings";
    const listRes = await fetch(`${BASE_URL}/api/index-all?scope=latest-articles&limit=20&landingLimit=10`);
    if (!listRes.ok) throw new Error(`Failed to fetch latest articles/landings list: HTTP ${listRes.status}`);
    const listJson = await listRes.json();
    if (respect48h && !forceRun && listJson.batchSchedule && !listJson.batchSchedule.shouldRun) {
      console.log(`Skipping: 48h cooldown active (${listJson.batchSchedule.hoursSinceLastBatch?.toFixed(1)}h elapsed, next at ${listJson.batchSchedule.nextEligibleAt})`);
      return;
    }
    candidates = listJson.urls || [];
    console.log(`Latest pages: ${listJson.articlesCount || 0} articles + ${listJson.landingsCount || 0} landings = ${listJson.pagesCount || 0} pages (URLs: ${candidates.length})`);
  } else {
    const smRes = await fetch(`${BASE_URL}/sitemap.xml`);
    if (!smRes.ok) throw new Error(`Failed to fetch sitemap: HTTP ${smRes.status}`);
    const xml = await smRes.text();
    const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
    candidates = locs.filter(u => !isGeneratedArticleUrl(u));
    console.log(`Sitemap URLs: ${locs.length} | Excluded generated articles: ${locs.length - candidates.length}`);
  }

  const liveUrls = await verifyLiveUrls(candidates);
  console.log(`Live HTTP 200 targets (${modeLabel}): ${liveUrls.length}`);
  if (!liveUrls.length) return;

  const inRes = await fetch(`${BASE_URL}/api/index-now`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ urls: liveUrls, source: `cli-${modeLabel}`, record48h: latestMode })
  });
  const inJson = await inRes.json().catch(() => ({}));
  console.log("IndexNow + Bing Webmaster:", JSON.stringify(inJson));

  let gOk = 0;
  let gFail = 0;
  for (let i = 0; i < liveUrls.length; i += 15) {
    const chunk = liveUrls.slice(i, i + 15);
    const gRes = await fetch(`${BASE_URL}/api/google-index`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ urls: chunk, type: "URL_UPDATED", logRun: true, source: `cli-${modeLabel}-google` })
    });
    const gJson = await gRes.json().catch(() => ({ results: [] }));
    const ok = (gJson.results || []).filter(r => r.success).length;
    gOk += ok;
    gFail += chunk.length - ok;
  }

  console.log(`Google Indexing API: ${gOk}/${liveUrls.length} succeeded, ${gFail} failed`);
}

if (import.meta.url === `file://${process.argv[1]?.replace(/\\/g, "/")}` || process.argv[1]?.endsWith("index-existing-pages.mjs")) {
  main().catch((err) => {
    console.error("Indexing failed:", err.message);
    process.exit(1);
  });
}
