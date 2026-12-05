// Automated Bilingual Internal Linking Engine for RASLAN MEDIA

const PILLAR_SERVICES = [
  {
    keywords: ["سينما", "فيلم", "cinema", "4k", "brand film", "documentary", "تعريفي"],
    arUrl: "/pages/blog/cinematic-production.html",
    arTitle: "الإنتاج السينمائي: كيف نحوّل رؤية علامتك التجارية إلى فيلم سينمائي 4K",
    enUrl: "/en/pages/blog/cinematic-production.html",
    enTitle: "Cinematic Production: Transforming Brand Vision Into 4K Motion Cinema"
  },
  {
    keywords: ["إعلان", "تجاري", "commercial", "ad", "tv", "حملة إعلانية", "ترويجي"],
    arUrl: "/pages/blog/commercial-video-production.html",
    arTitle: "إنتاج الفيديو الإعلاني: إعلانات مصممة لخطف الانتباه وتحقيق نتائج بيعية",
    enUrl: "/en/pages/blog/commercial-video-production.html",
    enTitle: "Commercial Video Production: Engineered for Attention & Conversion"
  },
  {
    keywords: ["مونتاج", "تلوين", "تصحيح ألوان", "editing", "color grading", "davinci", "صوت", "sound"],
    arUrl: "/pages/blog/professional-video-editing.html",
    arTitle: "المونتاج الاحترافي وتصحيح الألوان: كيف تصنع الإيقاع السينمائي المربح",
    enUrl: "/en/pages/blog/professional-video-editing.html",
    enTitle: "Professional Video Editing & Color Grading Guide"
  },
  {
    keywords: ["ذكاء اصطناعي", "ai", "vfx", "توليد", "افتراضي", "cg"],
    arUrl: "/pages/blog/ai-video-production.html",
    arTitle: "إنتاج الفيديو بالذكاء الاصطناعي: حملات إبداعية بلا حدود إنتاجية",
    enUrl: "/en/pages/blog/ai-video-production.html",
    enTitle: "AI Video Production: Limitless Commercial Visuals"
  },
  {
    keywords: ["فوتوغرافيا", "تصوير منتجات", "منتجات", "عطور", "عقار", "مطعم", "photography", "product"],
    arUrl: "/pages/blog/commercial-photography.html",
    arTitle: "التصوير التجاري الاحترافي: إبراز قيمة منتجاتك وعقاراتك بعدسة سينمائية",
    enUrl: "/en/pages/blog/commercial-photography.html",
    enTitle: "Commercial & Product Photography Guide"
  },
  {
    keywords: ["ريلز", "سوشيال", "تيك توك", "انستقرام", "انستجرام", "سناب", "reels", "tiktok", "social"],
    arUrl: "/pages/blog/social-media-content-production.html",
    arTitle: "تصوير وإنتاج محتوى السوشيال ميديا والريلز الفيروسي",
    enUrl: "/en/pages/blog/social-media-content-production.html",
    enTitle: "Social Media Content & Viral Reels Production"
  },
  {
    keywords: ["إخراج", "توجيه", "سكربت", "سيناريو", "فكرة", "creative direction", "script", "storyboard"],
    arUrl: "/pages/blog/creative-direction.html",
    arTitle: "التوجيه والإدارة الإبداعية: هندسة اللغة البصرية للعمل قبل دوران الكاميرا",
    enUrl: "/en/pages/blog/creative-direction.html",
    enTitle: "Creative Direction: Engineering Visual Language Before Cameras Roll"
  },
  {
    keywords: ["حملة", "متكاملة", "كواليس", "campaign", "launch", "بودكاست", "podcast"],
    arUrl: "/pages/blog/brand-campaign-production.html",
    arTitle: "إنتاج الحملات الإعلانية المتكاملة: فيلم رئيسي وفوتوغرافيا ومخرجات شاملة لكل قناة",
    enUrl: "/en/pages/blog/brand-campaign-production.html",
    enTitle: "Integrated Brand Campaign Production Suite"
  }
];

function findMatchingPillars(text, limit = 3) {
  const lower = String(text || "").toLowerCase();
  const scored = PILLAR_SERVICES.map(p => {
    let score = 0;
    for (const kw of p.keywords) {
      if (lower.includes(kw)) score += 3;
    }
    return { ...p, score };
  })
    .filter(p => p.score > 0)
    .sort((a, b) => b.score - a.score);

  if (scored.length >= limit) return scored.slice(0, limit);
  for (const fallback of PILLAR_SERVICES) {
    if (!scored.some(s => s.arUrl === fallback.arUrl)) {
      scored.push({ ...fallback, score: 1 });
    }
    if (scored.length >= limit) break;
  }
  return scored.slice(0, limit);
}

function getArticleTokens(article) {
  const text = `${article.title || ""} ${article.focusKeyword || ""} ${article.keywords || ""} ${article.category || ""}`.toLowerCase();
  return new Set(
    text
      .replace(/[^\p{L}\p{N}\s]/gu, " ")
      .split(/\s+/)
      .filter(w => w.length > 2)
  );
}

function calculateSimilarity(artA, artB) {
  const tokA = getArticleTokens(artA);
  const tokB = getArticleTokens(artB);
  let score = 0;
  for (const t of tokA) {
    if (tokB.has(t)) score += 3;
  }
  if (artA.category && artB.category && artA.category === artB.category) score += 2;
  return score;
}

const CITY_CLUSTER_HUBS = [
  {
    keywords: ["القاهرة", "مصر", "cairo", "egypt", "سينما", "cinema", "4k"],
    arUrl: "/landing/cinema-production-in-cairo",
    arTitle: "الإنتاج السينمائي 4K في القاهرة",
    enUrl: "/en/landing/cinema-production-in-cairo",
    enTitle: "Cinema Production in Cairo"
  },
  {
    keywords: ["الرياض", "السعودية", "riyadh", "saudi", "ksa", "إعلان", "commercial"],
    arUrl: "/landing/commercial-video-in-riyadh",
    arTitle: "تصوير الإعلانات التجارية في الرياض",
    enUrl: "/en/landing/commercial-video-in-riyadh",
    enTitle: "Commercial Video in Riyadh"
  },
  {
    keywords: ["الشيخ زايد", "أكتوبر", "عقار", "zayed", "real estate", "إعلان"],
    arUrl: "/landing/commercial-video-in-sheikh-zayed",
    arTitle: "تصوير الإعلانات والمشاريع في الشيخ زايد",
    enUrl: "/en/landing/commercial-video-in-sheikh-zayed",
    enTitle: "Commercial Video in Sheikh Zayed"
  },
  {
    keywords: ["التجمع", "ريلز", "تيك توك", "سوشيال", "reels", "social", "new cairo"],
    arUrl: "/landing/reels-production-in-new-cairo",
    arTitle: "تصوير الريلز في القاهرة الجديدة والتجمع",
    enUrl: "/en/landing/reels-production-in-new-cairo",
    enTitle: "Reels Production in New Cairo"
  },
  {
    keywords: ["جدة", "مطعم", "ضيافة", "فندق", "jeddah", "hospitality"],
    arUrl: "/landing/cinema-production-in-jeddah",
    arTitle: "الإنتاج السينمائي والضيافة في جدة",
    enUrl: "/en/landing/cinema-production-in-jeddah",
    enTitle: "Cinema Production in Jeddah"
  },
  {
    keywords: ["منتجات", "عطور", "فوتوغرافيا", "مصنع", "product", "photography"],
    arUrl: "/landing/product-photography-in-6-october",
    arTitle: "تصوير المنتجات والمصانع في 6 أكتوبر",
    enUrl: "/en/landing/product-photography-in-6-october",
    enTitle: "Product Photography in 6th of October"
  },
  {
    keywords: ["ذكاء اصطناعي", "ai", "الدمام", "الخبر", "dammam", "khobar"],
    arUrl: "/landing/ai-video-production-in-dammam",
    arTitle: "إنتاج الفيديو بالذكاء الاصطناعي في الدمام",
    enUrl: "/en/landing/ai-video-production-in-dammam",
    enTitle: "AI Video Production in Dammam"
  }
];

export function findMatchingCityHubs(text, limit = 2) {
  const lower = String(text || "").toLowerCase();
  const scored = CITY_CLUSTER_HUBS.map(h => {
    let score = 0;
    for (const kw of h.keywords) {
      if (lower.includes(kw)) score += 3;
    }
    return { ...h, score };
  })
    .filter(h => h.score > 0)
    .sort((a, b) => b.score - a.score);

  if (scored.length >= limit) return scored.slice(0, limit);
  for (const fallback of CITY_CLUSTER_HUBS) {
    if (!scored.some(s => s.arUrl === fallback.arUrl)) {
      scored.push({ ...fallback, score: 1 });
    }
    if (scored.length >= limit) break;
  }
  return scored.slice(0, limit);
}

export function findClusterContext(article, allArticles = [], isEn = false) {
  const text = `${article?.title || ""} ${article?.title_en || ""} ${article?.focusKeyword || ""} ${article?.keywords || ""} ${article?.category || ""}`;
  const pillars = findMatchingPillars(text, 2);
  const cityHubs = findMatchingCityHubs(text, 2);
  const siblings = (allArticles || [])
    .filter(a => a && a.slug && a.slug !== article?.slug && !a.redirect_to && a.status !== "draft" && a.type !== "landing")
    .filter(a => !isEn || Boolean(a.title_en))
    .map(a => ({ article: a, score: calculateSimilarity(article, a) }))
    .filter(x => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map(x => x.article);
  return { pillars, cityHubs, siblings };
}

export function linkArticleBidirectionally(targetSlug, siteData) {
  if (!siteData?.blog?.length) return 0;
  const targetIdx = siteData.blog.findIndex(a => a.slug === targetSlug);
  if (targetIdx === -1) return 0;
  const target = siteData.blog[targetIdx];

  const { pillars, cityHubs, siblings: related } = findClusterContext(target, siteData.blog, false);

  // Arabic internal link block (pillars + cluster siblings + regional landing hubs)
  if (target.content && !target.content.includes("auto-related-links")) {
    const relatedItemsAr = [
      ...pillars.map(p => `<li><a href='${p.arUrl}' style='color:#0057e7;font-weight:700;text-decoration:none;'>🎬 ${p.arTitle}</a></li>`),
      ...related.slice(0, 2).map(r => {
        const href = r.type === "landing" ? `/landing/${r.slug}` : `/pages/blog/${r.slug}`;
        return `<li><a href='${href}' style='color:#0057e7;font-weight:600;text-decoration:none;'>📄 ${r.title}</a></li>`;
      }),
      ...cityHubs.slice(0, 2).map(c => `<li><a href='${c.arUrl}' style='color:#059669;font-weight:700;text-decoration:none;'>📍 ${c.arTitle}</a></li>`)
    ].slice(0, 5);

    if (relatedItemsAr.length) {
      target.content += `\n<div class='auto-related-links card' style='padding:22px;background:#f8fafc;border-right:4px solid #0066ff;border-radius:14px;margin:28px 0;'>
  <h3 style='color:#0b1226;font-size:1.1rem;margin-bottom:12px;'><i class='fas fa-film' style='color:#0066ff;margin-left:8px;'></i> أدلة ومقالات وتغطية مدن مرتبطة في رسلان ميديا</h3>
  <ul style='margin:0;padding-right:20px;line-height:2.1;'>${relatedItemsAr.join("")}</ul>
</div>`;
    }
  }

  // English internal link block
  if (target.content_en && !target.content_en.includes("auto-related-links")) {
    const relatedItemsEn = [
      ...pillars.map(p => `<li><a href='${p.enUrl}' style='color:#0057e7;font-weight:700;text-decoration:none;'>🎬 ${p.enTitle}</a></li>`),
      ...related
        .filter(r => r.title_en)
        .slice(0, 2)
        .map(r => {
          const href = r.type === "landing" ? `/en/landing/${r.slug}` : `/en/pages/blog/${r.slug}`;
          return `<li><a href='${href}' style='color:#0057e7;font-weight:600;text-decoration:none;'>📄 ${r.title_en}</a></li>`;
        }),
      ...cityHubs.slice(0, 2).map(c => `<li><a href='${c.enUrl}' style='color:#059669;font-weight:700;text-decoration:none;'>📍 ${c.enTitle}</a></li>`)
    ].slice(0, 5);

    if (relatedItemsEn.length) {
      target.content_en += `\n<div class='auto-related-links card' style='padding:22px;background:#f8fafc;border-left:4px solid #0066ff;border-radius:14px;margin:28px 0;'>
  <h3 style='color:#0b1226;font-size:1.1rem;margin-bottom:12px;'><i class='fas fa-film' style='color:#0066ff;margin-right:8px;'></i> Related Production Guides &amp; City Hubs at RASLAN MEDIA</h3>
  <ul style='margin:0;padding-left:20px;line-height:2.1;'>${relatedItemsEn.join("")}</ul>
</div>`;
    }
  }

  let updatedCount = 1;
  // Bidirectional backlinks in both Arabic and English on related sibling articles
  const targetUrlAr = target.type === "landing" ? `/landing/${target.slug}` : `/pages/blog/${target.slug}`;
  const targetUrlEn = target.type === "landing" ? `/en/landing/${target.slug}` : `/en/pages/blog/${target.slug}`;
  for (const rel of related) {
    const relIdx = siteData.blog.findIndex(a => a.slug === rel.slug);
    if (relIdx === -1) continue;
    const relArt = siteData.blog[relIdx];
    let touched = false;
    if (relArt.content && !relArt.content.includes(target.slug)) {
      if (relArt.content.includes("auto-related-links") && relArt.content.includes("</ul>")) {
        relArt.content = relArt.content.replace(
          /<div class='auto-related-links[\s\S]*?<\/ul>/,
          m => `${m.slice(0, -5)}<li><a href='${targetUrlAr}' style='color:#0057e7;font-weight:600;text-decoration:none;'>📄 ${target.title}</a></li></ul>`
        );
        touched = true;
      }
    }
    if (relArt.content_en && target.title_en && !relArt.content_en.includes(target.slug)) {
      if (relArt.content_en.includes("auto-related-links") && relArt.content_en.includes("</ul>")) {
        relArt.content_en = relArt.content_en.replace(
          /<div class='auto-related-links[\s\S]*?<\/ul>/,
          m => `${m.slice(0, -5)}<li><a href='${targetUrlEn}' style='color:#0057e7;font-weight:600;text-decoration:none;'>📄 ${target.title_en}</a></li></ul>`
        );
        touched = true;
      }
    }
    if (touched) updatedCount++;
  }

  siteData.blog[targetIdx] = target;
  return updatedCount;
}
