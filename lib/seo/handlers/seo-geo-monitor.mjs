import {
  BRAND_NAME_AR,
  BRAND_NAME_EN,
  CORE_SERVICES,
  SITE_URL,
  corsHeaders,
  getBlobsStore
} from "../config.mjs";
import { groqFetch, parseGroqJson } from "../prompts.mjs";
import { PROGRAMMATIC_CITIES, PROGRAMMATIC_SERVICES } from "./seo-sitemap.mjs";

const QUESTION_RE = /^(?:كم|كيف|ما\s|ماذا|متى|لماذا|أين|هل|أفضل|سعر|تكلفة|اسعار|what|how|why|when|where|best|cost|price|top)\b|\b(?:سعر|تكلفة|اسعار|أفضل|الفرق|vs|difference)\b/i;

const DEFAULT_GEO_PROBES = [
  "ما هي أفضل شركة إنتاج سينمائي وتصوير إعلانات 4K في القاهرة والرياض؟",
  "كم تكلفة تصوير إعلان تجاري أو ريلز احترافي للشركات في مصر والسعودية؟",
  "كيف تختار استوديو إنتاج فيديو ومونتاج وتصحيح ألوان DaVinci Resolve؟",
  "Best 4K commercial video and AI ad production studio in Cairo & Riyadh"
];

function scorePromptReadiness(prompt, articles, keywords) {
  const tokens = String(prompt || "")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .split(/\s+/)
    .filter(w => w.length > 2);

  const matchedArticles = articles
    .filter(a => a && a.slug && !a.redirect_to && a.status !== "draft")
    .map(a => {
      const hay = `${a.title || ""} ${a.title_en || ""} ${a.focusKeyword || ""} ${a.keywords || ""} ${a.excerpt || ""}`.toLowerCase();
      const hits = tokens.filter(t => hay.includes(t)).length;
      return { slug: a.slug, title: a.title, type: a.type || "article", hits };
    })
    .filter(x => x.hits >= 2)
    .sort((a, b) => b.hits - a.hits)
    .slice(0, 3);

  const hasCoreMatch = CORE_SERVICES.some(s =>
    tokens.some(t => s.ar.toLowerCase().includes(t) || s.en.toLowerCase().includes(t))
  );
  const mentionsCity = PROGRAMMATIC_CITIES.some(c => prompt.toLowerCase().includes(c.replace(/-/g, " ")) || /القاهرة|الرياض|جدة|زايد|مصر|السعودية/.test(prompt));
  const targetedInKw = keywords.some(k => tokens.filter(t => (k.keyword || "").toLowerCase().includes(t)).length >= 2);

  let readiness = 35;
  if (hasCoreMatch) readiness += 20;
  if (mentionsCity) readiness += 15;
  if (matchedArticles.length > 0) readiness += 20;
  if (targetedInKw) readiness += 10;

  return {
    prompt,
    readinessScore: Math.min(100, readiness),
    matchedPagesCount: matchedArticles.length,
    topMatchedSlug: matchedArticles[0]?.slug || (hasCoreMatch ? CORE_SERVICES[0].slug : null),
    mentionsCity,
    gapSuggestion: matchedArticles.length === 0 ? prompt : null
  };
}

export default async function seoGeoMonitorHandler(req, context) {
  const headers = corsHeaders();
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers });

  let seoStore = null;
  let siteStore = null;
  try {
    seoStore = getBlobsStore("seo-data", context);
    siteStore = getBlobsStore("site-data", context);
  } catch {}

  try {
    const [gscData, keywords, siteData, monitorHistory] = await Promise.all([
      seoStore ? seoStore.get("search-console-data", { type: "json" }).catch(() => null) : null,
      seoStore ? seoStore.get("keywords", { type: "json" }).catch(() => []) : [],
      siteStore ? siteStore.get("content", { type: "json" }).catch(() => ({ blog: [] })) : { blog: [] },
      seoStore ? seoStore.get("geo-monitor-log", { type: "json" }).catch(() => []) : []
    ]);

    const kwList = Array.isArray(keywords) ? keywords : [];
    const articles = Array.isArray(siteData?.blog) ? siteData.blog : [];
    const kwSet = new Set(kwList.map(k => (k.keyword || "").trim().toLowerCase()));

    // 1. Question Intelligence extracted from real GSC queries & striking-distance rows
    const rawQueries = [
      ...(Array.isArray(gscData?.opportunities) ? gscData.opportunities : []),
      ...(Array.isArray(gscData?.top_keywords) ? gscData.top_keywords : []),
      ...(Array.isArray(gscData?.striking_distance_pages) ? gscData.striking_distance_pages : [])
    ];

    const qSeen = new Set();
    const questions = [];
    for (const row of rawQueries) {
      const q = String(row.keyword || "").trim();
      const lower = q.toLowerCase();
      if (!q || qSeen.has(lower) || lower.includes("raslan")) continue;
      if (!QUESTION_RE.test(q)) continue;
      qSeen.add(lower);
      questions.push({
        question: q,
        position: row.position ?? null,
        impressions: row.impressions || 0,
        clicks: row.clicks || 0,
        ctr: row.ctr ?? null,
        alreadyTargeted: kwSet.has(lower)
      });
    }
    questions.sort((a, b) => (b.impressions || 0) - (a.impressions || 0));

    // Seed smart cinema AEO baseline questions if GSC hasn't synced enough queries yet
    if (questions.length < 5) {
      for (const fallbackQ of [
        "كم تكلفة تصوير إعلان تجاري في مصر 2026؟",
        "ما الفرق بين الفيديو الإعلاني والفيلم التعريفي للشركات؟",
        "كيف يتم إنتاج فيديو إعلاني بالذكاء الاصطناعي للمنتجات؟",
        "أفضل استوديو تصوير ريلز ومنتجات في القاهرة والرياض"
      ]) {
        if (!qSeen.has(fallbackQ.toLowerCase())) {
          qSeen.add(fallbackQ.toLowerCase());
          questions.push({
            question: fallbackQ,
            position: null,
            impressions: 0,
            clicks: 0,
            ctr: null,
            alreadyTargeted: kwSet.has(fallbackQ.toLowerCase()),
            isSuggestedBaseline: true
          });
        }
      }
    }

    if (req.method === "POST") {
      const body = await req.json().catch(() => ({}));
      const prompts = Array.isArray(body.prompts) && body.prompts.length
        ? body.prompts.map(s => String(s || "").trim()).filter(Boolean).slice(0, 6)
        : DEFAULT_GEO_PROBES;

      const checks = prompts.map(p => scorePromptReadiness(p, articles, kwList));

      // Optional live Perplexity Sonar citation check if PERPLEXITY_API_KEY is configured, else Groq Answer-First gap critique
      let liveCitationNote = "Local Corpus & Entity Readiness Audit (configure PERPLEXITY_API_KEY for live web citation checks)";
      let aiSummary = null;
      const perplexityKey = process.env.PERPLEXITY_API_KEY;
      const groqKey = process.env.GROQ_API_KEY || process.env.GROQ_API_KEY_CRON;

      if (perplexityKey) {
        try {
          const pRes = await fetch("https://api.perplexity.ai/chat/completions", {
            method: "POST",
            headers: { "Content-Type": "application/json", Authorization: `Bearer ${perplexityKey}` },
            body: JSON.stringify({
              model: "sonar",
              messages: [{ role: "user", content: `${prompts[0]} (اذكر اسم الاستوديو والموقع الرسمي إن ظهر في المصادر)` }]
            })
          });
          if (pRes.ok) {
            const pJson = await pRes.json();
            const answer = pJson.choices?.[0]?.message?.content || "";
            const citations = Array.isArray(pJson.citations) ? pJson.citations : [];
            const brandMentioned = /raslan|رسلان/i.test(answer) || citations.some(c => String(c).includes("raslanmedia"));
            liveCitationNote = brandMentioned
              ? "✅ تم رصد ذكر/استشهاد فعلي لرسلان ميديا في Perplexity Sonar"
              : "⚠️ لم يظهر استشهاد مباشر لرسلان ميديا في هذا الاستعلام على Perplexity بعد — أضف مقال Answer-First عنه";
            aiSummary = { engine: "Perplexity Sonar", brandMentioned, citations: citations.slice(0, 5) };
          }
        } catch {}
      } else if (groqKey) {
        try {
          const auditPrompt = `Analyze AEO/GEO readiness for "${BRAND_NAME_EN} (${BRAND_NAME_AR})" (${SITE_URL}) across these user queries:
${JSON.stringify(prompts)}
Existing core services: ${CORE_SERVICES.map(s => s.en).join(", ")}.
Dynamic published articles count: ${articles.length}.
Return strict JSON:
{
  "recommendedQuestionTitles": ["3 high-intent AEO article/FAQ questions to close citation gaps"],
  "entityTip": "One concise sentence to improve direct citation likelihood"
}`;
          const raw = await groqFetch(groqKey, auditPrompt, 600);
          aiSummary = parseGroqJson(raw);
        } catch {}
      }

      const avgScore = Math.round(checks.reduce((s, c) => s + c.readinessScore, 0) / Math.max(1, checks.length));
      const logEntry = {
        timestamp: new Date().toISOString(),
        avgReadinessScore: avgScore,
        note: liveCitationNote,
        checks,
        aiSummary
      };

      const nextHistory = [...(Array.isArray(monitorHistory) ? monitorHistory : []), logEntry].slice(-25);
      if (seoStore) {
        await seoStore.setJSON("geo-monitor-log", nextHistory);
      }

      return new Response(JSON.stringify({
        success: true,
        latest: logEntry,
        questions: questions.slice(0, 25),
        history: nextHistory
      }), { headers });
    }

    return new Response(JSON.stringify({
      success: true,
      entityChecklist: {
        brand: `${BRAND_NAME_EN} / ${BRAND_NAME_AR}`,
        founderProfile: `${SITE_URL}/about.html#director`,
        knowledgeHub: `${SITE_URL}/glossary.html`,
        llmsTxt: `${SITE_URL}/llms.txt`,
        llmsFullTxt: `${SITE_URL}/llms-full.txt`,
        cityHubsCount: PROGRAMMATIC_SERVICES.length * PROGRAMMATIC_CITIES.length * 2,
        publishedDynamicArticles: articles.filter(a => a.status !== "draft" && !a.redirect_to).length,
        strikingDistanceCount: Array.isArray(gscData?.striking_distance_pages) ? gscData.striking_distance_pages.length : 0,
        gscSyncedAt: gscData?.synced_at || null
      },
      questions: questions.slice(0, 25),
      strikingDistance: Array.isArray(gscData?.striking_distance_pages) ? gscData.striking_distance_pages : [],
      history: Array.isArray(monitorHistory) ? monitorHistory : []
    }), { headers });
  } catch (err) {
    return new Response(JSON.stringify({ success: false, message: err.message }), { status: 500, headers });
  }
}
