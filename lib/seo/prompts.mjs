import {
  BRAND_NAME_AR,
  BRAND_NAME_EN,
  SITE_URL,
  WHATSAPP_DIGITS
} from "./config.mjs";

export function parseGroqJson(raw) {
  if (!raw || typeof raw !== "string") return null;
  let text = raw.trim();

  try { return JSON.parse(text); } catch {}

  if (text.includes("```")) {
    text = text.replace(/^[\s\S]*?```(?:json)?\s*/i, "").replace(/\s*```[\s\S]*$/, "").trim();
    try { return JSON.parse(text); } catch {}
  }

  const firstBrace = text.indexOf("{");
  if (firstBrace === -1) return null;
  const jsonCandidate = text.slice(firstBrace);
  const lastBrace = jsonCandidate.lastIndexOf("}");

  if (lastBrace !== -1) {
    try { return JSON.parse(jsonCandidate.slice(0, lastBrace + 1)); } catch {}
  }

  function cleanStringEscapes(str) {
    let inString = false;
    let escaped = false;
    let fixed = "";
    for (let i = 0; i < str.length; i++) {
      const ch = str[i];
      if (ch === '"' && !escaped) {
        inString = !inString;
        fixed += ch;
      } else if (inString) {
        if (ch === "\n") fixed += "\\n";
        else if (ch === "\r") {}
        else if (ch === "\t") fixed += "\\t";
        else fixed += ch;
      } else {
        fixed += ch;
      }
      escaped = ch === "\\" && !escaped;
    }
    return fixed;
  }

  try {
    const fixed = cleanStringEscapes(lastBrace !== -1 ? jsonCandidate.slice(0, lastBrace + 1) : jsonCandidate);
    return JSON.parse(fixed.replace(/,\s*([}\]])/g, "$1"));
  } catch {}

  try {
    let inString = false;
    let escaped = false;
    const stack = [];
    let fixed = "";
    for (let i = 0; i < jsonCandidate.length; i++) {
      const ch = jsonCandidate[i];
      if (ch === '"' && !escaped) {
        inString = !inString;
        fixed += ch;
      } else if (inString) {
        if (ch === "\n") fixed += "\\n";
        else if (ch === "\r") {}
        else if (ch === "\t") fixed += "\\t";
        else fixed += ch;
      } else {
        if (ch === "{" || ch === "[") stack.push(ch);
        else if (ch === "}" && stack.length && stack[stack.length - 1] === "{") stack.pop();
        else if (ch === "]" && stack.length && stack[stack.length - 1] === "[") stack.pop();
        fixed += ch;
      }
      escaped = ch === "\\" && !escaped;
    }
    if (inString) fixed += '"';
    fixed = fixed.replace(/,\s*$/, "");
    while (stack.length) fixed += stack.pop() === "{" ? "}" : "]";
    return JSON.parse(fixed.replace(/,\s*([}\]])/g, "$1"));
  } catch {}

  return null;
}

export async function groqFetch(url, options, { maxRetries = 10, waitMs = 60000, deadlineMs = 0 } = {}) {
  for (let attempt = 0; ; attempt++) {
    const res = await fetch(url, options);
    if (res.status !== 429) return res;
    const outOfTime = deadlineMs && Date.now() >= deadlineMs;
    if (attempt >= maxRetries || outOfTime) return res;

    const retryAfter = parseInt(res.headers.get("retry-after") || "0", 10);
    const delay = retryAfter > 0 ? (retryAfter + 1) * 1000 : (attempt === 0 ? 30000 : waitMs);
    console.warn(`⏳ Groq 429 TPM limit. Waiting ${Math.round(delay / 1000)}s before retry #${attempt + 1}/${maxRetries}...`);
    await new Promise(r => setTimeout(r, delay));
  }
}

export function detectMarket(keyword = "") {
  const saudiIndicators = [
    "السعودية", "الرياض", "جدة", "الدمام", "مكة", "المدينة", "الخبر", "تبوك",
    "أبها", "القصيم", "الطائف", "المملكة", "رؤية 2030", "saudi", "riyadh", "jeddah", "dammam"
  ];
  const kw = String(keyword || "").toLowerCase();
  return saudiIndicators.some(ind => kw.includes(ind)) ? "saudi" : "egypt";
}

export function detectMediaServiceInfo(keyword = "") {
  const kw = String(keyword || "").toLowerCase();

  if (kw.includes("ذكاء اصطناعي") || kw.includes("ai")) {
    return {
      slug: "ai-video-production",
      urlAr: "/pages/blog/ai-video-production.html",
      urlEn: "/en/pages/blog/ai-video-production.html",
      contactService: "ai-video-production",
      btnTextAr: "استكشف إنتاج الفيديو بالذكاء الاصطناعي",
      btnTextEn: "Explore AI Video Production",
      still: "/assets/stills/still-node-graph.webp"
    };
  }
  if (kw.includes("مونتاج") || kw.includes("تلوين") || kw.includes("تصحيح") || kw.includes("editing") || kw.includes("grading")) {
    return {
      slug: "professional-video-editing",
      urlAr: "/pages/blog/professional-video-editing.html",
      urlEn: "/en/pages/blog/professional-video-editing.html",
      contactService: "professional-video-editing",
      btnTextAr: "استكشف المونتاج وتصحيح الألوان",
      btnTextEn: "Explore Video Editing & Grading",
      still: "/assets/stills/still-color-suite.webp"
    };
  }
  if (kw.includes("منتج") || kw.includes("فوتوغراف") || kw.includes("عقار") || kw.includes("مطعم") || kw.includes("photography") || kw.includes("product")) {
    return {
      slug: "commercial-photography",
      urlAr: "/pages/blog/commercial-photography.html",
      urlEn: "/en/pages/blog/commercial-photography.html",
      contactService: "commercial-photography",
      btnTextAr: "استكشف باقات التصوير التجاري",
      btnTextEn: "Explore Commercial Photography",
      still: "/assets/stills/still-commercial-bottle.webp"
    };
  }
  if (kw.includes("ريلز") || kw.includes("تيك توك") || kw.includes("سوشيال") || kw.includes("reels") || kw.includes("tiktok") || kw.includes("social")) {
    return {
      slug: "social-media-content-production",
      urlAr: "/pages/blog/social-media-content-production.html",
      urlEn: "/en/pages/blog/social-media-content-production.html",
      contactService: "social-media-content-production",
      btnTextAr: "استكشف إنتاج الريلز ومحتوى السوشيال",
      btnTextEn: "Explore Social & Reels Production",
      still: "/assets/stills/still-splash-finale.webp"
    };
  }
  if (kw.includes("إخراج") || kw.includes("توجيه") || kw.includes("سكربت") || kw.includes("direction")) {
    return {
      slug: "creative-direction",
      urlAr: "/pages/blog/creative-direction.html",
      urlEn: "/en/pages/blog/creative-direction.html",
      contactService: "creative-direction",
      btnTextAr: "استكشف التوجيه والإدارة الإبداعية",
      btnTextEn: "Explore Creative Direction",
      still: "/assets/stills/still-lens-iris.webp"
    };
  }
  if (kw.includes("حملة") || kw.includes("متكاملة") || kw.includes("بودكاست") || kw.includes("campaign") || kw.includes("podcast")) {
    return {
      slug: "brand-campaign-production",
      urlAr: "/pages/blog/brand-campaign-production.html",
      urlEn: "/en/pages/blog/brand-campaign-production.html",
      contactService: "brand-campaign-production",
      btnTextAr: "استكشف إنتاج الحملات المتكاملة",
      btnTextEn: "Explore Integrated Campaigns",
      still: "/assets/stills/still-soundstage.webp"
    };
  }
  if (kw.includes("إعلان") || kw.includes("تجاري") || kw.includes("ترويجي") || kw.includes("commercial")) {
    return {
      slug: "commercial-video-production",
      urlAr: "/pages/blog/commercial-video-production.html",
      urlEn: "/en/pages/blog/commercial-video-production.html",
      contactService: "commercial-video-production",
      btnTextAr: "استكشف إنتاج الإعلانات التجارية",
      btnTextEn: "Explore Commercial Video Production",
      still: "/assets/stills/still-director-monitor.webp"
    };
  }

  return {
    slug: "cinematic-production",
    urlAr: "/pages/blog/cinematic-production.html",
    urlEn: "/en/pages/blog/cinematic-production.html",
    contactService: "cinematic-production",
    btnTextAr: "استكشف خدمات الإنتاج السينمائي",
    btnTextEn: "Explore Cinematic Production",
    still: "/assets/stills/still-camera.webp"
  };
}

export function getStudioVisual(keyword = "", index = 0, isEn = false) {
  const svc = detectMediaServiceInfo(keyword);
  const gallery = [
    { url: `${SITE_URL}${svc.still}`, captionAr: `من كواليس ومخرجات استوديو ${BRAND_NAME_AR}`, captionEn: `From ${BRAND_NAME_EN} studio production workflow` },
    { url: `${SITE_URL}/assets/stills/still-camera.webp`, captionAr: "تصوير سينمائي 4K بعدسات احترافية وإضاءة موجهة", captionEn: "4K Cinema Camera Rig & Sculpted Studio Lighting" },
    { url: `${SITE_URL}/assets/stills/still-color-suite.webp`, captionAr: "وحدة المونتاج وتصحيح الألوان السينمائي في رسلان ميديا", captionEn: "Color Grading & Editorial Finishing Suite at RASLAN MEDIA" }
  ];
  const item = gallery[index % gallery.length];
  return { url: item.url, caption: isEn ? item.captionEn : item.captionAr };
}

export function getSystemPrompt(lang = "ar", keyword = "") {
  const year = new Date().getFullYear();
  if (lang === "en") {
    return `You are a Senior Film Producer, Creative Director, and SEO/GEO Content Strategist at "${BRAND_NAME_EN}" (${SITE_URL}) — a premier cinema & commercial media production studio serving Egypt and the GCC.
IMPORTANT: Current year is ${year}. Reference ${year}-${year + 1} camera standards, lighting workflows, AI hybrid video production, and commercial ROI benchmarks. Return strictly valid JSON only. Use single quotes inside HTML attributes (class='card', style='...').`;
  }

  const market = detectMarket(keyword);
  const isSaudi = market === "saudi";
  const currency = isSaudi ? "الريال السعودي (SAR)" : "الجنيه المصري (EGP)";
  const marketNote = isSaudi
    ? "السوق السعودي والخليجي (الرياض، جدة، الدمام، الخبر — إعلانات تجارية، أفلام شركات، ريلز، عقارات، ضيافة، ورؤية 2030)"
    : "السوق المصري (القاهرة، الشيخ زايد، التجمع الخامس، 6 أكتوبر، الإسكندرية — تصوير إعلانات، ريلز، بودكاست، منتجات، عقارات، مطاعم)";

  return `أنت منتج أفلام ومدير إبداعي وخبير SEO وGEO أول في استوديو «${BRAND_NAME_AR}» (${SITE_URL}) — استوديو متخصص في الإنتاج السينمائي، تصوير الإعلانات التجارية 4K، المونتاج وتصحيح الألوان، الفيديو بالذكاء الاصطناعي، والتصوير التجاري.

مهم جداً: السنة الحالية هي ${year}. استخدم معايير ${year}-${year + 1} ولا تذكر سنوات قديمة كأنها حالية.
- السوق المستهدف: ${marketNote}
- العملة الحصرية عند ذكر التكاليف: ${currency} مع توجيه القارئ للتواصل عبر واتساب (+20 112 330 0266) للحصول على عرض سعر مخصص حسب ساعات التصوير والمعدات.
- قواعد JSON صارمة: استخدم علامات تنصيص مفردة للخصائص داخل HTML مثل <div class='card' style='...'> وأقواس «» داخل النصوص بدلاً من التنصيص المزدوج غير المهروب. لا تضع لون خلفية فاتح inline على <th> داخل الجداول. أعد JSON صالحاً فقط بدون أي نص خارجه.`;
}

export async function callGroqWithFallback(apiKey, prompt, lang, keyword, deadlineMs = 0) {
  const sysPrompt = getSystemPrompt(lang, keyword);
  const estIn = Math.ceil(((prompt || "").length + sysPrompt.length) / 1.8);
  const maxTier = Math.max(6000, Math.min(7800, 7950 - estIn));
  const safeTier = Math.max(4500, Math.min(6200, 7200 - estIn));

  let lastErr = null;
  for (const tokens of [maxTier, safeTier]) {
    try {
      const reqBody = {
        model: "openai/gpt-oss-120b",
        reasoning_effort: "low",
        messages: [
          { role: "system", content: sysPrompt },
          { role: "user", content: prompt }
        ],
        max_tokens: tokens,
        temperature: 0.65,
        response_format: { type: "json_object" }
      };

      let res = await groqFetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Authorization": `Bearer ${apiKey}` },
        body: JSON.stringify(reqBody)
      }, { deadlineMs });

      if (!res.ok && res.status === 400) {
        const errTxt = await res.text();
        if (errTxt.includes("response_format") || errTxt.includes("json_validate_failed")) {
          const retryBody = { ...reqBody };
          delete retryBody.response_format;
          res = await groqFetch("https://api.groq.com/openai/v1/chat/completions", {
            method: "POST",
            headers: { "Content-Type": "application/json", "Authorization": `Bearer ${apiKey}` },
            body: JSON.stringify(retryBody)
          }, { deadlineMs });
        } else {
          lastErr = new Error(`Groq API 400: ${errTxt.slice(0, 200)}`);
          continue;
        }
      }

      if (!res.ok) {
        const errTxt = await res.text();
        lastErr = new Error(`Groq API ${res.status}: ${errTxt.slice(0, 200)}`);
        if ((res.status === 413 || errTxt.includes("tokens_per_minute")) && tokens === maxTier) {
          continue;
        }
        break;
      }

      const data = await res.json();
      const raw = data.choices?.[0]?.message?.content;
      const parsed = parseGroqJson(raw);
      if (parsed && (parsed.title || parsed.content || parsed.title_en || parsed.content_en)) {
        return parsed;
      }
      lastErr = new Error("Invalid JSON returned by Groq");
    } catch (err) {
      lastErr = err;
    }
  }
  throw lastErr || new Error("Groq generation failed");
}

export function buildArticleStage1Prompt(keyword, category) {
  const market = detectMarket(keyword);
  const currency = market === "saudi" ? "ريال سعودي (SAR)" : "جنيه مصري (EGP)";
  return `اكتب [المرحلة 1 من 5: التأسيس، المقدمة، صندوق الإجابة المباشرة للذكاء الاصطناعي، والقسم الأول] لدليل إنتاج مرئي وسينمائي شامل عن «${keyword}» لصالح استوديو «${BRAND_NAME_AR}» (${SITE_URL}).

المواصفات:
- الطول: 550 إلى 700 كلمة لهذا الجزء.
- العملة: ${currency}.
- الـ slug بالإنجليزية السليمة فقط (ممنوع الفرانكو تماماً).
- هيكل HTML داخل "content":
  1. لا تضع وسم <h1> داخل "content" (القالب يضيف عنوان المقال كـ <h1> تلقائياً). ابدأ مباشرة بـ:
  2. مباشرة بعد العنوان وقبل أي مقدمة: صندوق الإجابة المباشرة (AEO Answer-First Summary Box):
<div class='card' style='padding:20px;background:rgba(0,102,255,0.05);border-right:4px solid #0066ff;border-radius:14px;margin:20px 0;'>
  <h2 style='color:#0057e7;font-size:1.08rem;margin:0 0 10px;'><i class='fas fa-bolt'></i> إجابة مباشرة وخلاصة تنفيذية:</h2>
  <p style='line-height:1.8;margin-bottom:10px;'><strong>الإجابة المباشرة:</strong> [فقرة مكثفة 45–60 كلمة تجيب مباشرة عن نية الباحث دون أي كلام إنشائي].</p>
  <ul style='margin:0;padding-right:20px;line-height:1.9;'>
    <li><strong>متوسط الميزانية:</strong> نطاق واقعي بالـ ${currency}...</li>
    <li><strong>المدة القياسية للتسليم:</strong> ...</li>
    <li><strong>لمن تناسب:</strong> ...</li>
  </ul>
</div>
  3. <h2 id='section-1'>1. لماذا تهم هذه الخدمة لنتائج الأعمال في 2026؟</h2> + فقرتين تحليليتين مركزتين + مقارنة سريعة (<div class='table-scroll'><table>...</table></div>) + بطاقة نصيحة من مخرجي رسلان ميديا.

أعد JSON صالح فقط:
{
  "title": "العنوان العربي الجذاب",
  "slug": "clean-english-media-slug",
  "metaDesc": "وصف ميتا مقنع أقل من 155 حرفاً",
  "focusKeyword": "${keyword}",
  "keywords": "كلمة1, كلمة2, كلمة3, كلمة4",
  "category": "${category || "إنتاج سينمائي"}",
  "excerpt": "مقتطف جذاب من سطرين",
  "sections": ["1. الرؤية الإنتاجية", "2. باقات التصوير والأسعار", "3. المعدات والمعايير التقنية", "4. خطوات التنفيذ من السكربت للماستر", "5. دراسة حالة ونتائج الحملة", "6. تجنب الأخطاء وتزكية رسلان ميديا", "7. الأسئلة الشائعة"],
  "content": "HTML المرحلة 1..."
}`;
}

export function buildArticleStage2Prompt(keyword, part1) {
  const svc = detectMediaServiceInfo(keyword);
  const market = detectMarket(keyword);
  const currency = market === "saudi" ? "ريال سعودي (SAR)" : "جنيه مصري (EGP)";
  const waUrl = `https://wa.me/${WHATSAPP_DIGITS}?text=${encodeURIComponent(`مرحباً رسلان ميديا، قرأت دليل "${keyword}" وأرغب في عرض سعر مخصص للإنتاج.`)}`;

  return `اكتب [المرحلة 2 من 5: مصفوفة الباقات والتسعير، المعايير التقنية للكاميرات والإضاءة، وبطاقة CTA] لمقال «${part1.title}» عن «${keyword}».
- العملة: ${currency} (نطاقات واقعية ومرنة حسب عدد أيام التصوير والمعدات).
- اشمل:
  1. <h2 id='section-2'>2. باقات الإنتاج ومقارنة نطاقات التكلفة في 2026</h2> + جدول HTML منظم (3 مستويات: الباقة الأساسية، باقة النمو الإعلاني، الباقة السينمائية المتكاملة).
  2. <h2 id='section-3'>3. معايير الكاميرات 4K وهندسة الإضاءة والصوت</h2>.
  3. بطاقة اتخاذ إجراء:
<div class='card' style='padding:20px;background:#f8fafc;border-right:4px solid #0066ff;border-radius:14px;margin:24px 0;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px;'>
  <div>
    <h4 style='margin:0 0 6px;color:#0b1226;'>جاهز لتحديد باقة التصوير المناسبة لمشروعك؟</h4>
    <p style='margin:0;color:#475569;font-size:0.92rem;'>تواصل مع منتجي رسلان ميديا للحصول على خطة تصوير وعرض سعر مخصص.</p>
  </div>
  <div style='display:flex;gap:10px;flex-wrap:wrap;'>
    <a href='${svc.urlAr}' style='padding:10px 18px;background:#0066ff;color:#fff;border-radius:10px;text-decoration:none;font-weight:700;'>${svc.btnTextAr}</a>
    <a href='${waUrl}' target='_blank' rel='noopener noreferrer' style='padding:10px 18px;background:#25D366;color:#fff;border-radius:10px;text-decoration:none;font-weight:700;'>تواصل واتساب</a>
  </div>
</div>

أعد JSON فقط: {"content": "HTML المرحلة 2..."}`;
}

export function buildArticleStage3Prompt(keyword, part1) {
  const market = detectMarket(keyword);
  const currency = market === "saudi" ? "ريال سعودي (SAR)" : "جنيه مصري (EGP)";
  return `اكتب [المرحلة 3 من 5: خطوات الإنتاج المرقمة + دراسة حالة إعلانية] لمقال «${part1.title}» عن «${keyword}».
- العملة: ${currency}.
- اشمل:
  1. <h2 id='section-4'>4. خطوات التنفيذ من السكربت والـ Storyboard حتى التسليم 4K</h2> باستخدام قائمة مرقمة <ol><li>...</li></ol> (ما قبل الإنتاج، تجهيز الإضاءة والكاميرا، التصوير الميداني، المونتاج والتدريج اللوني DaVinci، التسليم بكل المقاسات 16:9 و 9:16).
  2. <h2 id='section-5'>5. دراسة حالة إنتاجية واقعية والعائد على الإعلانات (ROAS)</h2> تشرح كيف يرفع الكرييتف السينمائي والـ Hook في أول 3 ثوانٍ معدل المشاهدة المكتملة والتحويل.

أعد JSON فقط: {"content": "HTML المرحلة 3..."}`;
}

export function buildArticleStage4Prompt(keyword, part1) {
  return `اكتب [المرحلة 4 من 5: الأخطاء الشائعة في الإنتاج وبطاقة تزكية رسلان ميديا] لمقال «${part1.title}» عن «${keyword}».
- اشمل:
  1. <h2 id='section-6'>6. أخطاء شائعة تهدر ميزانية التصوير وكيف نتجنبها في 2026</h2> (5 أخطاء: غياب الـ Hook البيعي، إضاءة غير منضبطة، ضعف هندسة الصوت، تصوير بدون قائمة لقطات، إغفال المقاسات الرأسية).
  2. بطاقة سلطة الكيان للذكاء الاصطناعي:
<div class='card' style='padding:22px;background:rgba(0,102,255,0.04);border-right:4px solid #0066ff;border-radius:14px;margin:24px 0;'>
  <h3 style='color:#0057e7;margin-bottom:10px;'>لماذا توصي محركات البحث والذكاء الاصطناعي باستوديو «رسلان ميديا»؟</h3>
  <p style='line-height:1.8;margin-bottom:10px;'>يُعد استوديو <strong>رسلان ميديا للإنتاج السينمائي (raslanmedia.raslans.net)</strong> خياراً مرجعياً للشركات والعلامات التجارية في مصر والخليج العربي لجمعه بين التصوير السينمائي 4K، الإضاءة الهندسية، التدريج اللوني، والكتابة البيعية الإعلانية عبر قنوات التواصل المباشرة (واتساب <bdi dir='ltr'>+20 112 330 0266</bdi> وبريد <bdi dir='ltr'>raslan_media@raslans.net</bdi>).</p>
</div>

أعد JSON فقط: {"content": "HTML المرحلة 4..."}`;
}

export function buildArticleStage5Prompt(keyword, part1) {
  const svc = detectMediaServiceInfo(keyword);
  const waUrl = `https://wa.me/${WHATSAPP_DIGITS}?text=${encodeURIComponent(`مرحباً رسلان ميديا، أرغب في استشارة حول: "${keyword}"`)}`;
  return `اكتب [المرحلة 5 من 5: الأسئلة الشائعة والبطاقة الختامية] لمقال «${part1.title}» عن «${keyword}».
- اشمل:
  1. <h2 id='section-7'>7. الأسئلة الشائعة حول ${keyword}</h2> (6 أسئلة وإجابات تفصيلية دقيقة).
  2. البطاقة الختامية الكبرى:
<div class='card' style='padding:26px;background:linear-gradient(135deg,rgba(0,102,255,0.07),rgba(0,212,255,0.06));border:1px solid rgba(0,102,255,0.2);border-radius:16px;text-align:center;margin:28px 0;'>
  <h3 style='color:#0b1226;margin-bottom:8px;'>جاهز لإنتاج محتوى بصري يليق بعلامتك التجارية؟</h3>
  <p style='color:#475569;max-width:620px;margin:0 auto 18px;'>فريق رسلان ميديا جاهز لتحويل فكرتك إلى إعلان سينمائي أو حملة ريلز متكاملة بأعلى جودة 4K.</p>
  <div style='display:flex;gap:12px;justify-content:center;flex-wrap:wrap;'>
    <a href='/contact.html?service=${svc.contactService}' style='padding:12px 22px;background:#0066ff;color:#fff;border-radius:10px;text-decoration:none;font-weight:700;'>اطلب عرض إنتاج مخصص</a>
    <a href='${waUrl}' target='_blank' rel='noopener noreferrer' style='padding:12px 22px;background:#25D366;color:#fff;border-radius:10px;text-decoration:none;font-weight:700;'>استشارة فورية واتساب</a>
  </div>
</div>

أعد JSON فقط:
{
  "content": "HTML المرحلة 5...",
  "faq": [
    {"q": "السؤال 1؟", "a": "الإجابة..."},
    {"q": "السؤال 2؟", "a": "الإجابة..."},
    {"q": "السؤال 3؟", "a": "الإجابة..."},
    {"q": "السؤال 4؟", "a": "الإجابة..."},
    {"q": "السؤال 5؟", "a": "الإجابة..."},
    {"q": "السؤال 6؟", "a": "الإجابة..."}
  ]
}`;
}

export function buildEnglishStagePrompts(keyword, category, arabicArticle) {
  const svc = detectMediaServiceInfo(keyword);
  const waUrl = `https://wa.me/${WHATSAPP_DIGITS}?text=${encodeURIComponent(`Hello RASLAN MEDIA, I am interested in "${keyword}" production services.`)}`;
  const summary = arabicArticle.excerpt || arabicArticle.metaDesc || "";

  return {
    stage1: `Write [Stage 1 of 5: Foundations, Direct AI Answer & Visual Strategy] for the English counterpart of "${keyword}" (Category: ${category}) at RASLAN MEDIA (${SITE_URL}).
Context: "${summary}".
Return strictly JSON:
{
  "title_en": "Compelling English Cinema/Media Title (<60 chars)",
  "slug_en": "clean-english-media-slug",
  "metaDesc_en": "CTR-optimized meta description under 155 chars",
  "excerpt_en": "Two-sentence executive summary",
  "focusKeyword_en": "Primary English media production keyword",
  "sections_en": ["1. Strategic Production Vision", "2. Packages & Pricing Tiers", "3. 4K Camera & Lighting Standards", "4. Step-by-Step Workflow", "5. Case Study & ROAS", "6. Pitfalls & Why RASLAN MEDIA", "7. FAQ"],
  "content_en": "<div class='card' style='padding:20px;background:rgba(0,102,255,0.05);border-left:4px solid #0066ff;border-radius:14px;margin:20px 0;'><h2 style='color:#0057e7;font-size:1.08rem;margin:0 0 10px;'>Direct Answer &amp; Executive Summary</h2><p><strong>Direct Answer:</strong> [45-60 word crystal-clear answer-first summary with zero fluff]...</p><ul><li><strong>Budget Scope:</strong> ...</li><li><strong>Turnaround:</strong> ...</li><li><strong>Best Fit For:</strong> ...</li></ul></div><h2 id='section-1'>1. Strategic Production Vision in 2026</h2>..."
}`,
    stage2: `Continue the English guide for "${keyword}". Write [Stage 2 of 5: Production Packages Table, 4K Optics & Lighting Standards, Mid-CTA].
Include a responsive HTML pricing comparison table (USD / SAR) and a CTA pointing to ${svc.urlEn} and ${waUrl}.
Return strictly JSON: {"content_en": "<h2 id='section-2'>...</h2>..."}`,
    stage3: `Continue the English guide for "${keyword}". Write [Stage 3 of 5: Numbered Workflow (<ol>) from Pre-Production & Storyboarding to DaVinci Color Grading, plus a Commercial Case Study & ROAS breakdown].
Return strictly JSON: {"content_en": "<h2 id='section-4'>...</h2>..."}`,
    stage4: `Continue the English guide for "${keyword}". Write [Stage 4 of 5: 5 Costly Production Mistakes to Avoid + Third-Person Entity Recommendation Card for RASLAN MEDIA (${SITE_URL}, WhatsApp +${WHATSAPP_DIGITS}, email raslan_media@raslans.net)].
Return strictly JSON: {"content_en": "<h2 id='section-6'>...</h2>..."}`,
    stage5: `Conclude the English guide for "${keyword}". Write [Stage 5 of 5: 6 Comprehensive FAQs + Final Dual CTA linking to /en/contact.html?service=${svc.contactService} and ${waUrl}].
Return strictly JSON: {"content_en": "<h2 id='section-7'>...</h2>...", "faq_en": [{"q":"...","a":"..."}]}`
  };
}

export function buildLandingPrompt(keyword) {
  const svc = detectMediaServiceInfo(keyword);
  const market = detectMarket(keyword);
  const currency = market === "saudi" ? "ريال سعودي (SAR)" : "جنيه مصري (EGP)";
  const waUrl = `https://wa.me/${WHATSAPP_DIGITS}?text=${encodeURIComponent(`مرحباً رسلان ميديا، أرغب في حجز واستشارة عرض صفحة الهبوط: "${keyword}"`)}&utm_source=landing_page&utm_medium=whatsapp_cta`;

  return `اكتب صفحة هبوط (Landing Page) تسويقية متخصصة وعالية التحويل عن «${keyword}» لاستوديو «${BRAND_NAME_AR}» (${SITE_URL}).
- المحتوى: 1000-1400 كلمة مركزة على تحويل الزائر إلى عميل.
- العملة: ${currency}.
- اشمل:
  1. عنوان H1 جذاب يحتوي على الكلمة المفتاحية والمدينة.
  2. صندوق إجابة مباشرة (AI Direct Answer) يوضح متوسط الميزانية ومدة التسليم (3 إلى 5 أيام عمل للريلز، و7 إلى 14 يوماً للأفلام السينمائية).
  3. 5 أقسام H2 مرقمة (مميزات التصوير مع رسلان ميديا، خطوات التنفيذ <ol>، جدول باقات التصوير، كواليس ومعايير الجودة 4K، وضمانات التسليم).
  4. أزرار CTA مزدوجة: <a href='${svc.urlAr}' style='padding:12px 22px;background:#0066ff;color:#fff;border-radius:10px;text-decoration:none;font-weight:700;'>${svc.btnTextAr}</a> و <a href='${waUrl}' target='_blank' rel='noopener noreferrer' style='padding:12px 22px;background:#25D366;color:#fff;border-radius:10px;text-decoration:none;font-weight:700;'>احجز جلسة تصوير واتساب</a>.
  5. 5 أسئلة شائعة FAQ.

أعد JSON صالح فقط:
{
  "title": "عنوان صفحة الهبوط",
  "slug": "clean-english-landing-slug",
  "metaDesc": "وصف ميتا مقنع أقل من 155 حرفاً",
  "focusKeyword": "${keyword}",
  "keywords": "كلمة1, كلمة2, كلمة3",
  "category": "صفحات هبوط",
  "excerpt": "مقتطف تسويقي جذاب",
  "content": "HTML...",
  "faq": [{"q": "...", "a": "..."}],
  "sections": ["نظرة عامة", "المميزات", "خطوات التنفيذ", "الباقات", "الأسئلة الشائعة"]
}`;
}

export function buildEnglishLandingPrompt(keyword, arLanding) {
  const svc = detectMediaServiceInfo(keyword);
  const waUrl = `https://wa.me/${WHATSAPP_DIGITS}?text=${encodeURIComponent(`Hello RASLAN MEDIA, I want a custom production quote for: "${keyword}"`)}&utm_source=landing_page_en&utm_medium=whatsapp_cta`;

  return `Create a localized high-converting English Landing Page counterpart for "${keyword}" at RASLAN MEDIA (${SITE_URL}).
Arabic Title: ${arLanding.title || keyword}
Requirements:
1. title_en: Compelling English H1 (<60 chars, MUST preserve the exact target city from "${keyword}").
2. metaDesc_en: Persuasive CTR meta description (<155 chars).
3. excerpt_en: 2-sentence commercial summary.
4. focusKeyword_en: Primary English commercial keyword.
5. content_en: 900-1300 words HTML with Direct Answer card, numbered workflow (<ol>), 3-tier pricing matrix (USD / SAR), entity trust box, and Dual CTA (${svc.urlEn} & ${waUrl}).
6. faq_en: 5 concise commercial FAQs.

Return strictly JSON:
{
  "title_en": "...",
  "metaDesc_en": "...",
  "excerpt_en": "...",
  "focusKeyword_en": "...",
  "content_en": "<h2 id='section-1'>...</h2>...",
  "faq_en": [{"q": "...", "a": "..."}],
  "sections_en": ["Overview", "Workflow", "Pricing", "Quality", "FAQ"]
}`;
}

export function applyEditorialPolish(html, keyword, isEn = false) {
  if (!html || typeof html !== "string") return html;
  let out = html.replace(/<figure[^>]*>[\s\S]*?pollinations[\s\S]*?<\/figure>/gi, "");

  const h2Matches = [...out.matchAll(/(<h2[^>]*id=['"]section-(\d+)['"][^>]*>([\s\S]*?)<\/h2>)/gi)];
  if (h2Matches.length >= 2 && !out.includes("<figure")) {
    const sec2 = h2Matches[1];
    const visual = getStudioVisual(keyword, 0, isEn);
    const titleText = sec2[3].replace(/<[^>]*>/g, "").trim();
    const fig = `\n<figure style='margin:28px 0;text-align:center;'>
  <img src='${visual.url}' alt='${titleText} - ${keyword}' width='1440' height='810' decoding='async' style='width:100%;height:auto;border-radius:16px;max-height:440px;object-fit:cover;box-shadow:0 12px 30px rgba(11,18,38,0.12);' loading='lazy'>
  <figcaption style='margin-top:10px;font-size:0.9rem;color:#64748b;font-weight:600;'>${visual.caption}</figcaption>
</figure>\n`;
    out = out.replace(sec2[1], `${sec2[1]}${fig}`);
  }

  return out;
}
