import { corsHeaders, getBlobsStore } from "../config.mjs";
import { cleanEnglishSeoSlug } from "../slug.mjs";
import {
  applyEditorialPolish,
  buildArticleStage1Prompt,
  buildEnglishLandingPrompt,
  buildEnglishStagePrompts,
  buildLandingPrompt,
  callGroqWithFallback,
  getStudioVisual
} from "../prompts.mjs";

export default async function seoGenerateHandler(req, context) {
  const headers = corsHeaders();
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers });
  if (req.method !== "POST") return new Response(JSON.stringify({ error: "Method not allowed" }), { status: 405, headers });

  const apiKey = process.env.GROQ_API_KEY_GENERATE || process.env.GROQ_API_KEY;
  if (!apiKey) {
    return new Response(JSON.stringify({ success: false, message: "GROQ_API_KEY غير مضبوط" }), { status: 500, headers });
  }

  try {
    const body = await req.json();
    const { keyword, keyword_id, type = "article", cluster = "cinematic-production", bilingual = true } = body;
    if (!keyword) return new Response(JSON.stringify({ success: false, message: "الكلمة المفتاحية مطلوبة" }), { status: 400, headers });

    const seoStore = getBlobsStore("seo-data", context);
    if (keyword_id) {
      try {
        const keywords = (await seoStore.get("keywords", { type: "json" })) || [];
        const idx = keywords.findIndex(k => k.id === keyword_id);
        if (idx !== -1) {
          keywords[idx].status = "generating";
          await seoStore.setJSON("keywords", keywords);
        }
      } catch {}
    }

    const prompt = type === "landing"
      ? buildLandingPrompt(keyword)
      : buildArticleStage1Prompt(keyword, cluster);

    const generated = await callGroqWithFallback(apiKey, prompt, "ar", keyword);
    generated.type = type;
    generated.image = getStudioVisual(keyword, 0, false).url;
    generated.content = applyEditorialPolish(generated.content || "", keyword, false);

    if (bilingual) {
      try {
        const enPrompt = type === "landing"
          ? buildEnglishLandingPrompt(keyword, generated)
          : buildEnglishStagePrompts(keyword, cluster, generated).stage1;
        const enRes = await callGroqWithFallback(apiKey, enPrompt, "en", keyword);
        if (enRes) {
          generated.title_en = enRes.title_en || enRes.title || "";
          generated.metaDesc_en = enRes.metaDesc_en || enRes.metaDesc || "";
          generated.excerpt_en = enRes.excerpt_en || enRes.excerpt || "";
          generated.focusKeyword_en = enRes.focusKeyword_en || enRes.focusKeyword || "";
          generated.content_en = applyEditorialPolish(enRes.content_en || enRes.content || "", keyword, true);
          generated.faq_en = enRes.faq_en || enRes.faq || [];
          generated.sections_en = enRes.sections_en || enRes.sections || [];
        }
      } catch {}
    }

    generated.slug = cleanEnglishSeoSlug(generated.slug, keyword, cluster || type, generated.title_en);

    return new Response(JSON.stringify({
      success: true,
      article: generated,
      model: "openai/gpt-oss-120b"
    }), { headers });
  } catch (err) {
    return new Response(JSON.stringify({ success: false, message: err.message }), { status: 500, headers });
  }
}
