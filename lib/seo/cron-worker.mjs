import {
  BRAND_NAME_AR,
  SITE_URL,
  getBlobsStore
} from "./config.mjs";
import { cleanEnglishSeoSlug, detectFrancoSlug, healSlugToEnglish } from "./slug.mjs";
import { linkArticleBidirectionally } from "./internal-links.mjs";
import { notifyAllSearchEngines } from "./indexing.mjs";
import { collectLatestGeneratedArticleUrls, shouldRunBatchReindex } from "./handlers/seo-index.mjs";
import {
  applyEditorialPolish,
  buildArticleStage1Prompt,
  buildArticleStage2Prompt,
  buildArticleStage3Prompt,
  buildArticleStage4Prompt,
  buildArticleStage5Prompt,
  buildEnglishLandingPrompt,
  buildEnglishStagePrompts,
  buildLandingPrompt,
  callGroqWithFallback,
  detectMarket,
  getStudioVisual,
  groqFetch,
  parseGroqJson
} from "./prompts.mjs";

export const LANDING_INTERVAL_HOURS = 24;
export const LANDING_JITTER_HOURS = 0.5; // 30m jitter tolerance so daily 24h schedule never skips a day
export const LANDING_INFLIGHT_LOCK_MINUTES = 45;

export function shouldRunLandingPage({
  lastLandingPublishedAt = null,
  lastLandingStartedAt = null,
  nowMs = Date.now(),
  intervalHours = LANDING_INTERVAL_HOURS,
  jitterHours = LANDING_JITTER_HOURS,
  inFlightMinutes = LANDING_INFLIGHT_LOCK_MINUTES
} = {}) {
  if (lastLandingStartedAt) {
    const startedMs = new Date(lastLandingStartedAt).getTime();
    if (!Number.isNaN(startedMs)) {
      const minsSinceStart = (nowMs - startedMs) / (1000 * 60);
      if (minsSinceStart >= 0 && minsSinceStart < inFlightMinutes) {
        const lastPubMs = lastLandingPublishedAt ? new Date(lastLandingPublishedAt).getTime() : NaN;
        return {
          shouldRun: false,
          hoursSinceLastLanding: Number.isNaN(lastPubMs) ? 999 : (nowMs - lastPubMs) / (1000 * 60 * 60),
          reason: "in_flight_lock"
        };
      }
    }
  }

  if (!lastLandingPublishedAt) {
    return { shouldRun: true, hoursSinceLastLanding: 999, reason: "never_published" };
  }

  const lastMs = new Date(lastLandingPublishedAt).getTime();
  if (Number.isNaN(lastMs)) {
    return { shouldRun: true, hoursSinceLastLanding: 999, reason: "invalid_timestamp" };
  }

  const hoursSinceLastLanding = (nowMs - lastMs) / (1000 * 60 * 60);
  const thresholdHours = Math.max(1, intervalHours - jitterHours);
  return {
    shouldRun: hoursSinceLastLanding >= thresholdHours,
    hoursSinceLastLanding,
    thresholdHours,
    reason: hoursSinceLastLanding >= thresholdHours ? "interval_elapsed" : "cooldown_active"
  };
}

function pickContentType() {
  return "article";
}

let runDeadline = 0;

async function safeStageSleep(ms, label) {
  const timeLeft = runDeadline ? runDeadline - Date.now() : Infinity;
  if (timeLeft < 45000) return;
  const actual = Math.min(ms, Math.max(0, timeLeft - 45000));
  if (actual > 0) {
    console.log(`⏳ [${label}] Pausing ${Math.round(actual / 1000)}s (Groq TPM replenishment)...`);
    await new Promise(r => setTimeout(r, actual));
  }
}

const MEDIA_LANDING_TARGETS = [
  // Egypt Media Production
  { kw: "شركة ميديا برودكشن وتصوير إعلانات سينمائية في الشيخ زايد", cluster: "cinematic-production", market: "egypt" },
  { kw: "تصوير فيديوهات ريلز وتيك توك احترافية في التجمع الخامس", cluster: "social-media-content-production", market: "egypt" },
  { kw: "شركة تصوير منتجات وإعلانات تجارية في القاهرة الجديدة", cluster: "commercial-photography", market: "egypt" },
  { kw: "استوديو تصوير بودكاست ومحتوى مرئي في 6 أكتوبر", cluster: "brand-campaign-production", market: "egypt" },
  { kw: "إنتاج أفلام تعريفية وتصوير شركات في المعادي", cluster: "cinematic-production", market: "egypt" },
  { kw: "تصوير إعلانات عقارية ومعمارية 4K في القاهرة", cluster: "commercial-video-production", market: "egypt" },
  { kw: "إنتاج فيديو إعلاني بالذكاء الاصطناعي في مصر", cluster: "ai-video-production", market: "egypt" },
  { kw: "شركة مونتاج فيديو وتصحيح ألوان سينمائي في القاهرة", cluster: "professional-video-editing", market: "egypt" },
  { kw: "تصوير مطاعم وأطعمة ومنيو احترافي في الزمالك والمعادي", cluster: "commercial-photography", market: "egypt" },
  { kw: "شركة إنتاج إعلامي وتصوير حملات في الإسكندرية", cluster: "brand-campaign-production", market: "egypt" },
  // Saudi Media Production
  { kw: "شركة إنتاج إعلامي وتصوير إعلانات تجارية في الرياض", cluster: "commercial-video-production", market: "saudi" },
  { kw: "تصوير ريلز وفيديوهات تسويقية للمتاجر في جدة", cluster: "social-media-content-production", market: "saudi" },
  { kw: "شركة إنتاج أفلام تعريفية للمشاريع والمصانع في الرياض", cluster: "cinematic-production", market: "saudi" },
  { kw: "تصوير منتجات وعطور احترافي في جدة والرياض", cluster: "commercial-photography", market: "saudi" },
  { kw: "إنتاج إعلانات فيديو بالذكاء الاصطناعي في السعودية", cluster: "ai-video-production", market: "saudi" },
  { kw: "شركة ميديا برودكشن ومونتاج سينمائي في الدمام والخبر", cluster: "professional-video-editing", market: "saudi" }
];

export async function discoverMediaKeywords(apiKey, existingKeywords = [], seoStore = null) {
  const existingList = existingKeywords.slice(-25).map(k => k.keyword).join("، ");
  let scOpportunities = "";
  if (seoStore) {
    try {
      const sc = await seoStore.get("search-console-data", { type: "json" });
      if (sc?.opportunities?.length) {
        scOpportunities = sc.opportunities
          .slice(0, 10)
          .map(o => `"${o.keyword}" (ظهور: ${o.impressions}, ترتيب: ${o.position})`)
          .join("\n");
      }
    } catch {}
  }

  try {
    const res = await groqFetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Authorization": `Bearer ${apiKey}` },
      body: JSON.stringify({
        model: "openai/gpt-oss-120b",
        reasoning_effort: "low",
        messages: [
          {
            role: "system",
            content: "أنت خبير SEO متخصص حصرياً في قطاع الإنتاج الإعلامي والسينمائي والتصوير التجاري في مصر والسعودية. أعد JSON فقط."
          },
          {
            role: "user",
            content: `أنت تعمل لصالح استوديو «${BRAND_NAME_AR}» (${SITE_URL}).
الخدمات المتوفرة حصراً:
1. الإنتاج السينمائي والأفلام التعريفية للشركات 4K
2. تصوير وإنتاج الإعلانات التجارية
3. المونتاج الاحترافي وتصحيح الألوان DaVinci
4. إنتاج الفيديو والإعلانات بالذكاء الاصطناعي
5. التصوير التجاري وتصوير المنتجات والعقارات والمطاعم
6. تصوير وإنتاج الريلز ومحتوى السوشيال ميديا وتيك توك
7. التوجيه الإبداعي وكتابة السكربتات الإعلانية
8. إنتاج الحملات المتكاملة واستوديو البودكاست

${scOpportunities ? `فرص Google Search Console:\n${scOpportunities}\n` : ""}
الكلمات الموجودة بالفعل (لا تكررها): ${existingList}

اقترح 10 كلمات مفتاحية طويلة الذيل (4 كلمات فأكثر) ذات نية شراء وتعاقد واضحة:
- 5 كلمات للسوق المصري (القاهرة، الشيخ زايد، التجمع الخامس، 6 أكتوبر، الإسكندرية)
- 5 كلمات للسوق السعودي (الرياض، جدة، الدمام، الخبر، مكة)

أعد JSON فقط بالشكل:
{
  "keywords": [
    {"keyword": "...", "keyword_en": "...", "volume": "high|medium", "difficulty": "low|medium", "cluster": "cinematic-production|commercial-video-production|professional-video-editing|ai-video-production|commercial-photography|social-media-content-production|creative-direction|brand-campaign-production", "market": "egypt|saudi", "lang": "ar"}
  ]
}`
          }
        ],
        max_tokens: 1800,
        temperature: 0.75,
        response_format: { type: "json_object" }
      })
    }, { deadlineMs: runDeadline });

    if (!res.ok) return [];
    const data = await res.json();
    const parsed = parseGroqJson(data.choices?.[0]?.message?.content);
    return Array.isArray(parsed?.keywords) ? parsed.keywords : [];
  } catch (err) {
    console.warn("⚠️ Keyword discovery error:", err.message);
    return [];
  }
}

async function generateBilingualContent(apiKey, keyword, cluster, type = "article") {
  const stageDelayMs = parseInt(process.env.SEO_STAGE_DELAY_MS || "65000", 10);

  if (type === "landing") {
    console.log(`🎯 [Landing Page] Generating Arabic landing page for "${keyword}"...`);
    const landing = await callGroqWithFallback(apiKey, buildLandingPrompt(keyword), "ar", keyword, runDeadline);
    landing.image = getStudioVisual(keyword, 0, false).url;

    await safeStageSleep(stageDelayMs, "Landing EN");
    try {
      console.log(`🎯 [Landing Page] Generating English counterpart for "${keyword}"...`);
      const enRes = await callGroqWithFallback(apiKey, buildEnglishLandingPrompt(keyword, landing), "en", keyword, runDeadline);
      if (enRes) {
        landing.title_en = (enRes.title_en || enRes.title || "").trim();
        landing.metaDesc_en = (enRes.metaDesc_en || enRes.metaDesc || "").trim();
        landing.excerpt_en = (enRes.excerpt_en || enRes.excerpt || "").trim();
        landing.focusKeyword_en = (enRes.focusKeyword_en || enRes.focusKeyword || "").trim();
        landing.content_en = enRes.content_en || enRes.content || "";
        landing.faq_en = Array.isArray(enRes.faq_en) ? enRes.faq_en : (Array.isArray(enRes.faq) ? enRes.faq : []);
        landing.sections_en = enRes.sections_en || enRes.sections || [];
      }
    } catch (e) {
      console.warn("⚠️ English landing counterpart skipped:", e.message);
    }

    landing.slug = cleanEnglishSeoSlug(landing.slug, keyword, "landing", landing.title_en);
    return landing;
  }

  // Full 5-stage Arabic + 5-stage English Article
  const part1 = await callGroqWithFallback(apiKey, buildArticleStage1Prompt(keyword, cluster), "ar", keyword, runDeadline);
  part1.image = getStudioVisual(keyword, 0, false).url;

  const arBuilders = [
    () => buildArticleStage2Prompt(keyword, part1),
    () => buildArticleStage3Prompt(keyword, part1),
    () => buildArticleStage4Prompt(keyword, part1),
    () => buildArticleStage5Prompt(keyword, part1)
  ];

  for (let i = 0; i < arBuilders.length; i++) {
    await safeStageSleep(stageDelayMs, `Stage ${i + 1}/5 - AR`);
    try {
      const part = await callGroqWithFallback(apiKey, arBuilders[i](), "ar", keyword, runDeadline);
      if (part?.content) part1.content = `${part1.content || ""}\n${part.content}`;
      if (Array.isArray(part?.faq) && part.faq.length) part1.faq = part.faq;
    } catch (err) {
      console.warn(`⚠️ [Stage ${i + 2}/5 - AR] skipped:`, err.message);
    }
  }

  part1.content = applyEditorialPolish(part1.content, keyword, false);

  // English 5-stage counterpart
  try {
    await safeStageSleep(stageDelayMs, "AR->EN Transition");
    const enPrompts = buildEnglishStagePrompts(keyword, cluster, part1);
    const en1 = await callGroqWithFallback(apiKey, enPrompts.stage1, "en", keyword, runDeadline);
    if (en1 && (en1.title_en || en1.content_en)) {
      part1.title_en = en1.title_en || en1.title || "";
      part1.metaDesc_en = en1.metaDesc_en || en1.metaDesc || "";
      part1.excerpt_en = en1.excerpt_en || en1.excerpt || "";
      part1.focusKeyword_en = en1.focusKeyword_en || en1.focusKeyword || "";
      part1.sections_en = en1.sections_en || [];
      let enContent = en1.content_en || en1.content || "";

      for (const [idx, key] of ["stage2", "stage3", "stage4", "stage5"].entries()) {
        await safeStageSleep(stageDelayMs, `Stage ${idx + 1}/5 - EN`);
        try {
          const enPart = await callGroqWithFallback(apiKey, enPrompts[key], "en", keyword, runDeadline);
          if (enPart?.content_en || enPart?.content) {
            enContent += `\n${enPart.content_en || enPart.content}`;
          }
          if (Array.isArray(enPart?.faq_en) && enPart.faq_en.length) {
            part1.faq_en = enPart.faq_en;
          }
        } catch (err) {
          console.warn(`⚠️ [Stage ${idx + 2}/5 - EN] skipped:`, err.message);
        }
      }
      part1.content_en = applyEditorialPolish(enContent, keyword, true);
    }
  } catch (err) {
    console.warn("⚠️ English counterpart skipped:", err.message);
  }

  part1.slug = cleanEnglishSeoSlug(part1.slug, keyword, cluster, part1.title_en);
  return part1;
}

const CTR_BOOST_COOLDOWN_MS = 14 * 86400000;

async function runStrikingDistanceCtrBoost({ apiKey, seoStore, siteStore, now, deadlineMs }) {
  if (!apiKey || Date.now() > deadlineMs - 120000) return null;
  try {
    const gscData = (await seoStore.get("search-console-data", { type: "json" })) || null;
    const candidates = Array.isArray(gscData?.striking_distance_pages) ? gscData.striking_distance_pages : [];
    if (!candidates.length) return null;

    const siteData = (await siteStore.get("content", { type: "json" })) || { blog: [] };
    const articles = siteData.blog || [];
    const nowMs = Date.now();

    let picked = null;
    let pickedIdx = -1;
    for (const cand of candidates) {
      const idx = articles.findIndex(a => a && a.slug === cand.slug && !a.redirect_to && a.status !== "draft");
      if (idx === -1) continue;
      const art = articles[idx];
      const lastBoost = art.last_ctr_boost_at ? new Date(art.last_ctr_boost_at).getTime() : 0;
      if (lastBoost && !Number.isNaN(lastBoost) && nowMs - lastBoost < CTR_BOOST_COOLDOWN_MS) continue;
      picked = cand;
      pickedIdx = idx;
      break;
    }
    if (!picked || pickedIdx === -1) return null;

    const target = articles[pickedIdx];
    const isEn = Boolean(picked.isEn && target.title_en);
    const curTitle = isEn ? target.title_en : target.title;
    const curDesc = isEn ? (target.metaDesc_en || target.excerpt_en || "") : (target.metaDesc || target.excerpt || "");

    const prompt = isEn
      ? `You are an elite Cinema & Commercial SEO copywriter for RASLAN MEDIA.
This article currently ranks at Google position ${picked.position} for query "${picked.keyword}" (${picked.impressions} impressions, only ${picked.ctr}% CTR).
Current Title: "${curTitle}"
Current Description: "${curDesc}"
Return strictly valid JSON ONLY:
{
  "title": "Compelling 48-58 char SEO title naturally featuring '${picked.keyword}' + high-CTR value",
  "metaDesc": "Persuasive 130-152 char meta description answering intent and urging action",
  "faq": { "q": "Direct question containing '${picked.keyword}'", "a": "Concise 2-sentence expert answer for RASLAN MEDIA" }
}`
      : `أنت خبير سيو وإعلانات سينمائية لاستوديو رسلان ميديا.
هذا المقال يحتل حالياً الترتيب ${picked.position} في جوجل على عبارة "${picked.keyword}" (${picked.impressions} ظهور، ونسبة نقر ${picked.ctr}% فقط).
العنوان الحالي: "${curTitle}"
الوصف الحالي: "${curDesc}"
أعد JSON صالحاً فقط بهذا الشكل دون أي نص إضافي:
{
  "title": "عنوان سيو جذاب بين 45 و58 حرفاً يدمج '${picked.keyword}' ويحفز النقر",
  "metaDesc": "وصف ميتا مقنع بين 125 و152 حرفاً يجيب نية الباحث ويشجعه على الدخول",
  "faq": { "q": "سؤال مباشر يتضمن '${picked.keyword}'", "a": "إجابة احترافية موجزة من سطرين باسم رسلان ميديا" }
}`;

    const raw = await groqFetch(apiKey, prompt, 1000);
    const parsed = parseGroqJson(raw);
    if (!parsed?.title || !parsed?.metaDesc) return null;

    if (isEn) {
      target.title_en = parsed.title.trim().slice(0, 68);
      target.metaDesc_en = parsed.metaDesc.trim().slice(0, 160);
      if (parsed.faq?.q && parsed.faq?.a) {
        target.faq_en = Array.isArray(target.faq_en) ? target.faq_en : [];
        if (!target.faq_en.some(f => f.q === parsed.faq.q)) {
          target.faq_en.push({ q: parsed.faq.q, a: parsed.faq.a });
        }
      }
    } else {
      target.title = parsed.title.trim().slice(0, 68);
      target.metaDesc = parsed.metaDesc.trim().slice(0, 160);
      if (parsed.faq?.q && parsed.faq?.a) {
        target.faq = Array.isArray(target.faq) ? target.faq : [];
        if (!target.faq.some(f => f.q === parsed.faq.q)) {
          target.faq.push({ q: parsed.faq.q, a: parsed.faq.a });
        }
      }
    }

    target.updated_at = now;
    target.last_ctr_boost_at = now;
    target.last_ctr_keyword = picked.keyword;
    siteData.blog[pickedIdx] = target;
    await siteStore.setJSON("content", siteData);

    const routePrefix = target.type === "landing" ? "/landing" : "/pages/blog";
    const urls = [`${SITE_URL}${isEn ? "/en" : ""}${routePrefix}/${target.slug}`];
    await notifyAllSearchEngines(urls, seoStore, "ctr-boost");

    await sendTelegramAlert(
      `📈 *تحسين تلقائي لمقال قريب من الصفحة الأولى (CTR Boost)*\n\n` +
      `🔎 *الكلمة المستهدفة:* ${picked.keyword} (الترتيب ${picked.position} · ${picked.impressions} ظهور)\n` +
      `📝 *العنوان الجديد:* ${isEn ? target.title_en : target.title}\n` +
      `🌐 ${urls[0]}`
    );

    return {
      slug: target.slug,
      keyword: picked.keyword,
      position: picked.position,
      impressions: picked.impressions,
      type: "ctr-boost",
      status: "success"
    };
  } catch (err) {
    console.warn("⚠️ Striking Distance CTR boost skipped:", err.message);
    return null;
  }
}

async function sendTelegramAlert(text) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) return { ok: false, error: "Telegram credentials missing" };
  try {
    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text, parse_mode: "Markdown" })
    });
    return { ok: res.ok, status: res.status };
  } catch (err) {
    return { ok: false, error: err.message };
  }
}

export async function runSeoCronWorker(req, context = {}) {
  const nowMs = typeof context?.nowMs === "number" ? context.nowMs : Date.now();
  runDeadline = Date.now() + 23 * 60 * 1000;
  const now = new Date(nowMs).toISOString();

  const seoStore = getBlobsStore("seo-data", context);
  const siteStore = getBlobsStore("site-data", context);
  const GROQ_API_KEY = process.env.GROQ_API_KEY_CRON || process.env.GROQ_API_KEY_GENERATE || process.env.GROQ_API_KEY;

  if (!GROQ_API_KEY) {
    return new Response(JSON.stringify({ success: false, message: "GROQ_API_KEY is not configured" }), {
      status: 500,
      headers: { "Content-Type": "application/json" }
    });
  }

  console.log("🚀 RASLAN MEDIA SEO Cron started at:", now);
  const results = [];

  try {
    let keywords = (await seoStore.get("keywords", { type: "json" })) || [];
    let siteData = (await siteStore.get("content", { type: "json" })) || { portfolio: [], blog: [] };
    if (!siteData.blog) siteData.blog = [];

    // 1. Recover any stuck "generating" keywords
    let recovered = 0;
    for (const k of keywords) {
      if (k.status === "generating") {
        const found = siteData.blog.find(a => a.id === k.article_id || (a.focusKeyword && a.focusKeyword.trim() === k.keyword.trim()));
        if (found) {
          k.status = "published";
          k.article_slug = found.slug;
          k.article_id = found.id;
        } else {
          k.status = "pending";
          delete k.last_error;
        }
        recovered++;
      }
    }
    if (recovered > 0) await seoStore.setJSON("keywords", keywords);

    // 2. Keep pending ARTICLE buffer >= 5 via GSC, DataForSEO, or AI discovery (landing targets are handled independently)
    const pendingCount = keywords.filter(k => k.status === "pending" && k.type !== "landing").length;
    if (pendingCount < 5) {
      // 2a. GSC opportunities
      try {
        const gscRes = await fetch(`${SITE_URL}/api/gsc-opportunities`);
        if (gscRes.ok) {
          const gscData = await gscRes.json();
          const fresh = (gscData.opportunities || []).filter(o => !o.alreadyTargeted).slice(0, 3);
          if (fresh.length) {
            const maxId = keywords.reduce((m, k) => Math.max(m, k.id || 0), 0);
            fresh.forEach((opp, i) => {
              keywords.push({
                id: maxId + i + 1,
                keyword: opp.keyword,
                keyword_en: "",
                volume: opp.impressions > 100 ? "high" : "medium",
                difficulty: opp.position < 10 ? "low" : "medium",
                cluster: "cinematic-production",
                type: "article",
                lang: "ar",
                market: detectMarket(opp.keyword),
                status: "pending",
                priority: 0,
                created_at: now,
                source: "gsc-smart"
              });
            });
          }
        }
      } catch {}

      // 2b. DataForSEO media keywords if still < 5
      if (keywords.filter(k => k.status === "pending").length < 5 && process.env.DATAFORSEO_LOGIN && process.env.DATAFORSEO_PASSWORD) {
        try {
          const dfRes = await fetch(`${SITE_URL}/api/dataforseo`);
          if (dfRes.ok) {
            keywords = (await seoStore.get("keywords", { type: "json" })) || keywords;
          }
        } catch {}
      }

      // 2c. AI discovery fallback
      if (keywords.filter(k => k.status === "pending").length < 5) {
        const discovered = await discoverMediaKeywords(GROQ_API_KEY, keywords, seoStore);
        if (Array.isArray(discovered) && discovered.length) {
          const maxId2 = keywords.reduce((m, k) => Math.max(m, k.id || 0), 0);
          discovered.forEach((kw, i) => {
            if (!kw?.keyword || keywords.some(e => e.keyword.trim().toLowerCase() === kw.keyword.trim().toLowerCase())) return;
            keywords.push({
              id: maxId2 + i + 1,
              keyword: kw.keyword.trim(),
              keyword_en: kw.keyword_en || "",
              volume: kw.volume || "medium",
              difficulty: kw.difficulty || "medium",
              cluster: kw.cluster || "cinematic-production",
              type: kw.type === "landing" ? pickContentType() : (kw.type || pickContentType()),
              lang: kw.lang || "ar",
              market: kw.market || detectMarket(kw.keyword),
              status: "pending",
              priority: keywords.length + i + 1,
              created_at: now,
              source: "ai-discovered"
            });
          });
        }
      }
      await seoStore.setJSON("keywords", keywords);
    }

    // 3. Select 1 Article (every 5h) + 1 Landing Page strictly every 24h
    const runCount = ((await seoStore.get("cron-run-count", { type: "json" })) || 0) + 1;
    await seoStore.setJSON("cron-run-count", runCount);

    const lastLandingAt = await seoStore.get("last-landing-published-at", { type: "json" });
    const lastLandingStartedAt = await seoStore.get("last-landing-started-at", { type: "json" });
    const landingSchedule = shouldRunLandingPage({
      lastLandingPublishedAt: lastLandingAt,
      lastLandingStartedAt,
      nowMs
    });
    console.log(`⏱️ Landing schedule check: shouldRun=${landingSchedule.shouldRun} (${landingSchedule.reason}, elapsed=${landingSchedule.hoursSinceLastLanding.toFixed(2)}h / 24h)`);

    const pendingArticle = keywords
      .filter(k => k.status === "pending" && k.type !== "landing")
      .sort((a, b) => (a.priority ?? 999) - (b.priority ?? 999))[0];

    let selectedLanding = null;

    if (landingSchedule.shouldRun) {
      let pendingLanding = keywords
        .filter(k => k.status === "pending" && k.type === "landing")
        .sort((a, b) => (a.priority ?? 999) - (b.priority ?? 999))[0];

      if (!pendingLanding) {
        const existingKwSet = new Set(keywords.map(k => (k.keyword || "").trim().toLowerCase()));
        const existingTitles = new Set(siteData.blog.map(b => (b.title || "").trim().toLowerCase()));
        let target = MEDIA_LANDING_TARGETS.find(t =>
          !existingKwSet.has(t.kw.toLowerCase()) && !existingTitles.has(t.kw.toLowerCase())
        );

        if (!target) {
          try {
            const discRes = await groqFetch("https://api.groq.com/openai/v1/chat/completions", {
              method: "POST",
              headers: { "Content-Type": "application/json", "Authorization": `Bearer ${GROQ_API_KEY}` },
              body: JSON.stringify({
                model: "openai/gpt-oss-120b",
                reasoning_effort: "low",
                messages: [
                  { role: "system", content: "Propose 1 brand-new commercial Arabic landing keyword for RASLAN MEDIA (media/video/cinema/reels/podcast production) with a city in Egypt or Saudi Arabia. Return JSON: {\"keyword\":\"...\",\"cluster\":\"...\",\"market\":\"egypt|saudi\"}" },
                  { role: "user", content: `Avoid existing targets: ${Array.from(existingKwSet).slice(-20).join(", ")}` }
                ],
                response_format: { type: "json_object" },
                max_tokens: 250
              })
            }, { deadlineMs: runDeadline });
            if (discRes.ok) {
              const dJson = await discRes.json();
              const dParsed = parseGroqJson(dJson.choices?.[0]?.message?.content);
              if (dParsed?.keyword && !existingKwSet.has(dParsed.keyword.toLowerCase())) {
                target = { kw: dParsed.keyword.trim(), cluster: dParsed.cluster || "cinematic-production", market: dParsed.market || "egypt" };
              }
            }
          } catch {}
        }

        if (target) {
          const maxId = keywords.reduce((m, k) => Math.max(m, k.id || 0), 0);
          pendingLanding = {
            id: maxId + 1,
            keyword: target.kw,
            keyword_en: "",
            volume: "high",
            difficulty: "medium",
            cluster: target.cluster,
            type: "landing",
            lang: "ar",
            market: target.market,
            status: "pending",
            priority: 1,
            created_at: now,
            source: "cron-auto-landing"
          };
          keywords.push(pendingLanding);
          await seoStore.setJSON("keywords", keywords);
        }
      }

      if (pendingLanding) {
        selectedLanding = pendingLanding;
      }
    }

    const chosenTarget = selectCronTarget({
      shouldRunLanding: landingSchedule.shouldRun,
      pendingArticle,
      pendingLanding: selectedLanding
    });
    if (chosenTarget?.type === "landing") {
      await seoStore.setJSON("last-landing-started-at", now);
    }
    const pending = chosenTarget ? [chosenTarget] : [];

    if (!pending.length) {
      return new Response(JSON.stringify({ success: true, message: "لا توجد كلمات مفتاحية قيد الانتظار", action: "none" }), {
        headers: { "Content-Type": "application/json" }
      });
    }

    // 4. Generate, publish, link, and index
    const stageDelayMs = parseInt(process.env.SEO_STAGE_DELAY_MS || "65000", 10);
    for (const kw of pending) {
      const kwIdx = keywords.findIndex(k => k.id === kw.id);
      try {
        keywords[kwIdx].status = "generating";
        await seoStore.setJSON("keywords", keywords);

        const type = kw.type || "article";
        const generated = await generateBilingualContent(GROQ_API_KEY, kw.keyword, kw.cluster, type);

        siteData = (await siteStore.get("content", { type: "json" })) || siteData;
        if (!siteData.blog) siteData.blog = [];

        let finalSlug = cleanEnglishSeoSlug(generated.slug, kw.keyword, kw.cluster || type, generated.title_en);
        let existingIdx = siteData.blog.findIndex(a => a.slug === finalSlug);
        if (existingIdx !== -1) {
          const existingFocus = (siteData.blog[existingIdx].focusKeyword || "").trim().toLowerCase();
          const newFocus = (generated.focusKeyword || kw.keyword || "").trim().toLowerCase();
          if (existingFocus && newFocus && existingFocus !== newFocus) {
            let suffix = 2;
            while (siteData.blog.some(a => a.slug === `${finalSlug}-${suffix}`)) suffix++;
            finalSlug = `${finalSlug}-${suffix}`;
            existingIdx = -1;
          }
        }

        const maxId = siteData.blog.reduce((m, a) => Math.max(m, a.id || 0), 0);
        const articleData = {
          id: existingIdx !== -1 ? siteData.blog[existingIdx].id : maxId + 1,
          title: generated.title || kw.keyword,
          slug: finalSlug,
          category: generated.category || (type === "landing" ? "صفحات هبوط" : kw.cluster || "إنتاج سينمائي"),
          type,
          excerpt: generated.excerpt || "",
          date: now.split("T")[0],
          focusKeyword: generated.focusKeyword || kw.keyword,
          keywords: generated.keywords || "",
          metaDesc: generated.metaDesc || "",
          content: generated.content || "",
          image: generated.image || getStudioVisual(kw.keyword, 0, false).url,
          ogTitle: generated.title || kw.keyword,
          ogDesc: generated.metaDesc || generated.excerpt || "",
          faq: generated.faq || [],
          sections: generated.sections || [],
          source: "ai-cron",
          published_at: now,
          updated_at: now,
          title_en: generated.title_en || "",
          metaDesc_en: generated.metaDesc_en || "",
          excerpt_en: generated.excerpt_en || "",
          content_en: generated.content_en || "",
          faq_en: generated.faq_en || [],
          sections_en: generated.sections_en || [],
          focusKeyword_en: generated.focusKeyword_en || ""
        };

        if (existingIdx !== -1) siteData.blog[existingIdx] = articleData;
        else siteData.blog.push(articleData);

        try {
          linkArticleBidirectionally(finalSlug, siteData);
        } catch {}

        await siteStore.setJSON("content", siteData);

        keywords[kwIdx].status = "published";
        keywords[kwIdx].published_at = now;
        keywords[kwIdx].article_slug = finalSlug;
        keywords[kwIdx].article_id = articleData.id;
        await seoStore.setJSON("keywords", keywords);

        if (type === "landing") {
          await seoStore.setJSON("last-landing-published-at", now);
          await seoStore.setJSON("last-landing-started-at", null);
        } else {
          await seoStore.setJSON("last-article-published-at", now);
        }

        const hasEn = Boolean(articleData.content_en && articleData.title_en);
        const urlsToIndex = type === "landing"
          ? [`${SITE_URL}/landing/${finalSlug}`, ...(hasEn ? [`${SITE_URL}/en/landing/${finalSlug}`] : [])]
          : [`${SITE_URL}/pages/blog/${finalSlug}`, ...(hasEn ? [`${SITE_URL}/en/pages/blog/${finalSlug}`] : [])];

        const indexingReport = await notifyAllSearchEngines(urlsToIndex, seoStore, "cron");

        const gSummary = indexingReport.summary.google;
        const inSummary = indexingReport.summary.indexNow;
        const bSummary = indexingReport.summary.bingWebmaster;
        const ySummary = indexingReport.summary.yandexWebmaster;

        const tgMsg =
          `${type === "landing" ? "🎯 *تم نشر صفحة هبوط جديدة (كل 24 ساعة)*" : "🎬 *تم نشر مقال جديد في رسلان ميديا*"}\n\n` +
          `📌 *العنوان:* ${articleData.title}\n` +
          (hasEn ? `🇬🇧 *English:* ${articleData.title_en}\n` : "") +
          `🔗 *Slug:* \`${finalSlug}\`\n\n` +
          `🌐 *الرابط العربي:*\n${urlsToIndex[0]}\n` +
          (hasEn ? `🌐 *English URL:*\n${urlsToIndex[1]}\n` : "") +
          `\n📡 *نتائج الأرشفة الحقيقية:*\n` +
          `• Google Indexing API: ${gSummary.ok ? "✅" : "⚠️"} (${gSummary.codes || "N/A"})\n` +
          `• IndexNow: ${inSummary.ok ? "✅" : "⚠️"}\n` +
          `• Bing Webmaster: ${bSummary.ok ? "✅" : "⚠️"} (HTTP ${bSummary.status || 0})\n` +
          `• Yandex Webmaster: ${ySummary.ok ? "✅" : "⚠️"}`;

        await sendTelegramAlert(tgMsg);

        results.push({
          keyword: kw.keyword,
          title: articleData.title,
          slug: finalSlug,
          type,
          status: "success",
          indexing: indexingReport.summary
        });

        if (pending.indexOf(kw) < pending.length - 1 && stageDelayMs > 0) {
          await safeStageSleep(stageDelayMs, "Inter-Item Cooldown");
        }
      } catch (err) {
        console.error(`❌ Failed for "${kw.keyword}":`, err.message);
        if (kwIdx !== -1) {
          keywords[kwIdx].status = "pending";
          keywords[kwIdx].last_error = err.message;
          await seoStore.setJSON("keywords", keywords);
        }
        if ((kw.type || "article") === "landing") {
          await seoStore.setJSON("last-landing-started-at", null);
        }
        results.push({ keyword: kw.keyword, type: kw.type || "article", status: "error", error: err.message });
      }
    }

    // 4b. Striking Distance CTR Boost (refreshes max 1 pos 4-18 page with low CTR every 14d)
    const boostResult = await runStrikingDistanceCtrBoost({
      apiKey: GROQ_API_KEY,
      seoStore,
      siteStore,
      now,
      deadlineMs: runDeadline
    });
    if (boostResult) {
      results.push({
        keyword: boostResult.keyword,
        title: `CTR Boost (pos ${boostResult.position})`,
        slug: boostResult.slug,
        type: "ctr-boost",
        status: "success"
      });
    }

    // 4c. Automated 48h 30-page batch reindex backup (latest 20 articles + 10 landings)
    if (runDeadline - Date.now() > 45_000) {
      try {
        const lastBatchReindexAt = await seoStore.get("last-batch-reindex-at", { type: "json" });
        const batchGate = shouldRunBatchReindex({ lastBatchReindexAt, nowMs: Date.now() });
        if (batchGate.shouldRun) {
          const freshSiteData = (await siteStore.get("content", { type: "json" })) || siteData;
          const batchInfo = collectLatestGeneratedArticleUrls(freshSiteData.blog || [], 20, 10);
          if (batchInfo.urls.length) {
            await notifyAllSearchEngines(batchInfo.urls, seoStore, "cron-48h-latest-30");
            await seoStore.setJSON("last-batch-reindex-at", new Date().toISOString());
            results.push({
              keyword: `48h Batch Reindex (${batchInfo.articlesCount} articles + ${batchInfo.landingsCount} landings)`,
              title: `${batchInfo.pagesCount} pages (${batchInfo.urls.length} URLs)`,
              slug: "batch-reindex-48h",
              type: "batch-reindex-48h",
              status: "success"
            });
          }
        }
      } catch (err) {
        console.warn("⚠️ 48h batch reindex skipped:", err.message);
      }
    }

    // 5. Append to cron-log
    try {
      let cronLog = (await seoStore.get("cron-log", { type: "json" })) || [];
      for (const r of results) {
        cronLog.push({
          timestamp: now,
          keyword: r.keyword,
          article_title: r.title || null,
          article_slug: r.slug || null,
          type: r.type,
          status: r.status,
          error: r.error || null
        });
      }
      if (cronLog.length > 100) cronLog = cronLog.slice(-100);
      await seoStore.setJSON("cron-log", cronLog);
    } catch {}

    return new Response(JSON.stringify({
      success: true,
      message: `تمت معالجة ${results.filter(r => r.status === "success").length} عناصر بنجاح`,
      results,
      remaining_keywords: keywords.filter(k => k.status === "pending").length
    }), { headers: { "Content-Type": "application/json" } });
  } catch (err) {
    console.error("❌ Fatal cron error:", err.message);
    return new Response(JSON.stringify({ success: false, message: err.message }), {
      status: 500,
      headers: { "Content-Type": "application/json" }
    });
  }
}

/**
 * Selects strictly at most ONE item per cron run so articles (5h) and landing pages (24h)
 * are never co-published in the same cycle.
 */
export function selectCronTarget({ shouldRunLanding, pendingArticle, pendingLanding }) {
  if (shouldRunLanding) {
    return pendingLanding || pendingArticle || null;
  }
  return pendingArticle || null;
}
