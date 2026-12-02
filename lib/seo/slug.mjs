// Clean English SEO Slug Generator & Franco-Slug Sanitizer for RASLAN MEDIA

const FRANCO_WORDS = [
  "afdal", "ahsan", "sharikat", "shirka", "sharikah", "sharika", "shirket",
  "tasweer", "taswir", "tasweem", "tasmeem", "montaj", "montage",
  "intaj", "entag", "mar2i", "mari", "sinamai", "cinema2i", "i3lan", "i3lanat", "elanat", "e3lanat",
  "fii", "fy", "alshaykh", "ash-shaykh", "shaikh", "el-sheikh", "zaid",
  "taklefa", "taklifa", "se3r", "saar", "as3ar", "boudkast", "bodkast",
  "riad", "ryadh", "qahira", "al-qahira", "masr", "kayfiat", "kayfiyat", "kaifiat",
  "tareeqat", "tareeqa", "faeda", "faedat", "fayda", "faydat", "fawaed", "fawaid",
  "lilsharikat", "al-sharikat", "mo7tawa", "mohtawa", "montajat"
];

export function cleanEnglishSeoSlug(rawSlug = "", keyword = "", category = "", titleEn = "") {
  if (titleEn && typeof titleEn === "string" && titleEn.trim().length > 3) {
    const slugFromTitle = titleEn
      .toLowerCase()
      .replace(/['’"]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/-+/g, "-")
      .replace(/^-+|-+$/g, "");
    const stopWords = new Set(["a", "an", "the", "in", "for", "of", "and", "to", "with", "at", "by", "on", "from", "how", "what", "is", "are", "raslan", "media"]);
    const tokens = slugFromTitle.split("-").filter(t => !stopWords.has(t) && t.length > 1);
    const hasFranco = /(?:afdal|sharikat|tasweer|intaj|montaj|i3lanat)/.test(slugFromTitle);
    const hasArabizi = /[a-z][23578]|[23578][a-z]/.test(slugFromTitle);
    if (tokens.length >= 2 && !hasFranco && !hasArabizi) {
      return tokens.slice(0, 6).join("-");
    }
  }

  let s = (rawSlug || "").toLowerCase().trim();
  s = s.replace(/['’"]/g, "").replace(/[^a-z0-9-]+/g, "-").replace(/-+/g, "-").replace(/^-+|-+$/g, "");

  const hasArabiziNumbers = /[a-z][23578]|[23578][a-z]/.test(s);
  const hasFrancoWords = FRANCO_WORDS.some(fw => s.includes(fw));

  if (s && !hasArabiziNumbers && !hasFrancoWords && s.length >= 4 && !/^[0-9-]+$/.test(s)) {
    const sTokens = s.split("-").filter(t => t.length > 1 && !["a", "the", "in", "for", "of"].includes(t));
    if (sTokens.length >= 2) {
      return sTokens.slice(0, 6).join("-");
    }
  }

  const phraseMap = [
    [/(ميديا برودكشن|إنتاج إعلامي|انتاج اعلامي|شركة إنتاج إعلامي|شركة ميديا برودكشن)/gi, "media-production"],
    [/(إنتاج سينمائي|انتاج سينمائي|تصوير سينمائي|أفلام تعريفية)/gi, "cinematic-production"],
    [/(إعلان تجاري|إعلانات تجارية|اعلانات تجارية|فيديو إعلاني|فيديو اعلاني)/gi, "commercial-video"],
    [/(تصوير منتجات|تصوير المنتجات|تصوير فوتوغرافي|تصوير تجاري)/gi, "commercial-product-photography"],
    [/(تصوير ريلز|فيديوهات ريلز|ريلز|تيك توك)/gi, "reels-short-video"],
    [/(تصوير بودكاست|استوديو بودكاست|بودكاست)/gi, "podcast-studio"],
    [/(مونتاج فيديو|مونتاج|تصحيح ألوان|تصحيح الوان)/gi, "video-editing-color-grading"],
    [/(فيديو بالذكاء الاصطناعي|ذكاء اصطناعي|ai video)/gi, "ai-video-production"],
    [/(إخراج إبداعي|توجيه إبداعي|سكربت|سيناريو)/gi, "creative-direction"],
    [/(تصوير عقارات|فيديو عقاري|معماري)/gi, "real-estate-video"],
    [/(تصوير مطاعم|مطاعم|أطعمة)/gi, "restaurant-food-shoot"],
    [/(الشيخ زايد|alshaykh-zaid|sheikh-zaid)/gi, "sheikh-zayed"],
    [/(التجمع الخامس|القاهرة الجديدة)/gi, "new-cairo"],
    [/(6 أكتوبر|السادس من أكتوبر)/gi, "6th-october"],
    [/(مدينة نصر)/gi, "nasr-city"],
    [/(المعادي)/gi, "maadi"],
    [/(القاهرة)/gi, "cairo"],
    [/(الإسكندرية)/gi, "alexandria"],
    [/(الرياض)/gi, "riyadh"],
    [/(جدة)/gi, "jeddah"],
    [/(الدمام)/gi, "dammam"],
    [/(الخبر)/gi, "khobar"],
    [/(السعودية|saudi|ksa)/gi, "saudi-arabia"],
    [/(مصر|masr|egypt)/gi, "egypt"],
    [/(أفضل|افضل|احسن)/gi, "best"],
    [/(شركة|استوديو)/gi, "studio"],
    [/(أسعار|اسعار|تكلفة|سعر|باقات)/gi, "pricing"]
  ];

  let targetText = `${s} ${keyword}`;
  for (const [pattern, replacement] of phraseMap) {
    targetText = targetText.replace(pattern, ` ${replacement} `);
  }

  const tokens = targetText.toLowerCase().match(/[a-z0-9]+/g) || [];
  const stopWords = new Set(["in", "for", "and", "to", "of", "the", "with", "at", "by", "fii", "fy", "al", "el"]);
  const uniqueTokens = [];
  for (const t of tokens) {
    if (t.length <= 1 || /[23578]/.test(t)) continue;
    if (FRANCO_WORDS.includes(t)) continue;
    if (stopWords.has(t)) continue;
    if (!uniqueTokens.includes(t)) uniqueTokens.push(t);
  }

  if (uniqueTokens.length >= 2) {
    return uniqueTokens.slice(0, 6).join("-");
  }

  const cleanCat = (category || "media-production").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "media-production";
  return `${cleanCat}-guide-2026`;
}

export function detectFrancoSlug(slug = "") {
  if (!slug || typeof slug !== "string") return false;
  const s = slug.toLowerCase();
  const francoRegex = new RegExp(`\\b(?:${FRANCO_WORDS.join("|")})\\b`, "i");
  const arabiziNumRegex = /[a-z][23578]|[23578][a-z]/i;
  return francoRegex.test(s) || arabiziNumRegex.test(s);
}

export function healSlugToEnglish(rawSlug = "", title = "", category = "", titleEn = "") {
  if (titleEn && typeof titleEn === "string" && titleEn.trim().length > 3) {
    const slugFromTitle = cleanEnglishSeoSlug("", "", "", titleEn);
    if (slugFromTitle && !detectFrancoSlug(slugFromTitle)) {
      return slugFromTitle;
    }
  }
  return cleanEnglishSeoSlug(rawSlug, title, category, titleEn);
}
