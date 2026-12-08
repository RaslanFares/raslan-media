import { handleWeb } from "./_bridge.js";
import { runSeoCronWorker } from "../lib/seo/cron-worker.mjs";
import adminAuthHandler from "../lib/seo/handlers/admin-auth.mjs";
import dataHandler from "../lib/seo/handlers/data.mjs";
import seoArticleHandler from "../lib/seo/handlers/seo-article.mjs";
import seoCronTriggerHandler from "../lib/seo/handlers/seo-cron-trigger.mjs";
import seoDataHandler from "../lib/seo/handlers/seo-data.mjs";
import seoDataforseoHandler from "../lib/seo/handlers/seo-dataforseo.mjs";
import seoGenerateHandler from "../lib/seo/handlers/seo-generate.mjs";
import seoGscOpportunitiesHandler from "../lib/seo/handlers/seo-gsc-opportunities.mjs";
import seoGeoMonitorHandler from "../lib/seo/handlers/seo-geo-monitor.mjs";
import { seoGoogleIndexHandler, seoIndexAllHandler, seoIndexNowHandler } from "../lib/seo/handlers/seo-index.mjs";
import seoKeywordsHandler from "../lib/seo/handlers/seo-keywords.mjs";
import seoLandingHandler from "../lib/seo/handlers/seo-landing.mjs";
import seoLlmsHandler from "../lib/seo/handlers/seo-llms.mjs";
import seoPublishHandler from "../lib/seo/handlers/seo-publish.mjs";
import seoRssHandler from "../lib/seo/handlers/seo-rss.mjs";
import seoSearchConsoleHandler from "../lib/seo/handlers/seo-search-console.mjs";
import seoSitemapHandler from "../lib/seo/handlers/seo-sitemap.mjs";
import seoTrackHandler from "../lib/seo/handlers/seo-track.mjs";
import seoVideoSitemapHandler from "../lib/seo/handlers/seo-video-sitemap.mjs";

const routes = {
  "admin-auth": handleWeb(adminAuthHandler),
  "data": handleWeb(dataHandler),
  "seo-data": handleWeb(seoDataHandler),
  "seo-keywords": handleWeb(seoKeywordsHandler),
  "seo-generate": handleWeb(seoGenerateHandler),
  "seo-publish": handleWeb(seoPublishHandler),
  "seo-article": handleWeb(seoArticleHandler),
  "seo-landing": handleWeb(seoLandingHandler),
  "seo-llms": handleWeb(seoLlmsHandler),
  "seo-sitemap": handleWeb(seoSitemapHandler),
  "seo-video-sitemap": handleWeb(seoVideoSitemapHandler),
  "seo-rss": handleWeb(seoRssHandler),
  "seo-indexnow": handleWeb(seoIndexNowHandler),
  "seo-google-index": handleWeb(seoGoogleIndexHandler),
  "seo-index-all": handleWeb(seoIndexAllHandler),
  "seo-search-console": handleWeb(seoSearchConsoleHandler),
  "seo-gsc-opportunities": handleWeb(seoGscOpportunitiesHandler),
  "seo-geo-monitor": handleWeb(seoGeoMonitorHandler),
  "seo-dataforseo": handleWeb(seoDataforseoHandler),
  "seo-cron-trigger": handleWeb(seoCronTriggerHandler),
  "seo-cron-worker": handleWeb(runSeoCronWorker),
  "seo-track": handleWeb(seoTrackHandler)
};

const aliases = {
  "keywords": "seo-keywords",
  "generate": "seo-generate",
  "publish": "seo-publish",
  "index-now": "seo-indexnow",
  "google-index": "seo-google-index",
  "index-all": "seo-index-all",
  "gsc-opportunities": "seo-gsc-opportunities",
  "geo-monitor": "seo-geo-monitor",
  "search-console": "seo-search-console",
  "dataforseo": "seo-dataforseo",
  "cron-trigger": "seo-cron-trigger",
  "track": "seo-track"
};

export default async function dispatcher(req, res) {
  const host = req.headers?.["x-forwarded-host"] || req.headers?.host || "localhost";
  const proto = req.headers?.["x-forwarded-proto"] || "https";
  const fullUrl = req.url?.startsWith("http") ? req.url : `${proto}://${host}${req.url}`;
  const url = new URL(fullUrl);

  let fnName = url.searchParams.get("_fn") || "";
  if (!fnName) {
    const segments = url.pathname.replace(/^\/(?:api|\.netlify\/functions)\/?/, "").split("/");
    fnName = segments[0] || "";
  }
  if (aliases[fnName]) fnName = aliases[fnName];

  const handler = routes[fnName];
  if (handler) return handler(req, res);

  if (res && typeof res.status === "function") {
    res.status(404).json({ error: `Function "${fnName}" not found` });
  } else {
    return new Response(JSON.stringify({ error: `Function "${fnName}" not found` }), {
      status: 404,
      headers: { "Content-Type": "application/json" }
    });
  }
}
