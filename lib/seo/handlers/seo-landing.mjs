import {
  BRAND_NAME_AR,
  BRAND_NAME_EN,
  SITE_URL,
  WHATSAPP_DIGITS,
  getBlobsStore
} from "../config.mjs";
import { renderBilingualShell } from "./seo-article.mjs";

const SERVICE_DETAILS = {
  "cinema-production": {
    slug: "cinema-production",
    ar: "الإنتاج السينمائي والأفلام التعريفية 4K",
    en: "Cinematic 4K Production",
    guideAr: "/pages/blog/cinematic-production.html",
    guideEn: "/en/pages/blog/cinematic-production.html",
    egRangeAr: "28,000 – 95,000 ج.م حسب أيام التصوير والمواقع",
    egRangeEn: "28,000 – 95,000 EGP depending on shoot days & locations",
    saRangeAr: "12,000 – 45,000 ر.س شاملة الإخراج والتلوين 4K",
    saRangeEn: "12,000 – 45,000 SAR including direction & 4K grading",
    timelineAr: "7 إلى 14 يوم عمل",
    timelineEn: "7 to 14 business days",
    gearAr: "كاميرات سينما 4K RAW، عدسات Prime، رافعات وإضاءة متعددة النقاط، وتلوين DaVinci HDR",
    gearEn: "4K RAW cinema cameras, prime optics, motorized grip, multi-point lighting & DaVinci HDR grading",
    keywords: ["سينما", "فيلم", "4k", "تعريفي", "cinema", "brand film"]
  },
  "commercial-video": {
    slug: "commercial-video",
    ar: "تصوير وإنتاج الإعلانات التجارية",
    en: "Commercial Video Production",
    guideAr: "/pages/blog/commercial-video-production.html",
    guideEn: "/en/pages/blog/commercial-video-production.html",
    egRangeAr: "18,000 – 70,000 ج.م شاملة السكربت والتسليم المتعدد",
    egRangeEn: "18,000 – 70,000 EGP including scripting & multi-aspect exports",
    saRangeAr: "8,500 – 32,000 ر.س مع هوك بيعي ونسخ الإعلانات الممولة",
    saRangeEn: "8,500 – 32,000 SAR with conversion hooks & paid-ad cutdowns",
    timelineAr: "5 إلى 10 أيام عمل",
    timelineEn: "5 to 10 business days",
    gearAr: "خطاف بصري لأول 3 ثوانٍ، إضاءة تجارية عالية التباين، ومكساج صوت إعلاني",
    gearEn: "3-second visual hook direction, high-contrast commercial lighting & broadcast sound mix",
    keywords: ["إعلان", "تجاري", "commercial", "ad", "حملة"]
  },
  "reels-production": {
    slug: "reels-production",
    ar: "تصوير ريلز ومحتوى السوشيال ميديا",
    en: "Reels & Social Content Production",
    guideAr: "/pages/blog/social-media-content-production.html",
    guideEn: "/en/pages/blog/social-media-content-production.html",
    egRangeAr: "9,500 – 28,000 ج.م لباقات الريلز الشهرية",
    egRangeEn: "9,500 – 28,000 EGP for monthly Reels retainers",
    saRangeAr: "4,500 – 14,000 ر.س لحزم الريلز والتيك توك وسناب",
    saRangeEn: "4,500 – 14,000 SAR for Reels, TikTok & Snapchat bundles",
    timelineAr: "3 إلى 5 أيام عمل",
    timelineEn: "3 to 5 business days",
    gearAr: "تصوير طولي 9:16 أصلي، مونتاج إيقاعي سريع، وترجمة نصية متزامنة لرفع المشاهدة",
    gearEn: "Native 9:16 framing, kinetic retention cuts & synced captions engineered for completion",
    keywords: ["ريلز", "سوشيال", "reels", "tiktok", "social"]
  },
  "product-photography": {
    slug: "product-photography",
    ar: "التصوير التجاري وتصوير المنتجات",
    en: "Commercial & Product Photography",
    guideAr: "/pages/blog/commercial-photography.html",
    guideEn: "/en/pages/blog/commercial-photography.html",
    egRangeAr: "6,000 – 22,000 ج.م لجلسات المنتجات والعقارات",
    egRangeEn: "6,000 – 22,000 EGP for product & commercial shoots",
    saRangeAr: "3,500 – 11,000 ر.س مع تنقيح الألوان الاحترافي",
    saRangeEn: "3,500 – 11,000 SAR with high-end studio retouching",
    timelineAr: "2 إلى 4 أيام عمل",
    timelineEn: "2 to 4 business days",
    gearAr: "عدسات ماكرو، إضاءة فلاش استوديو معايرة اللون، ومعالجة فوتوشوب دقيقة للخامات",
    gearEn: "Macro optics, color-calibrated studio strobes & pixel-level material retouching",
    keywords: ["تصوير", "منتجات", "فوتوغرافيا", "photography", "product"]
  },
  "podcast-studio": {
    slug: "podcast-studio",
    ar: "استوديو تصوير البودكاست واللقاءات",
    en: "Podcast & Studio Video Production",
    guideAr: "/pages/blog/brand-campaign-production.html",
    guideEn: "/en/pages/blog/brand-campaign-production.html",
    egRangeAr: "4,500 – 16,000 ج.م للحلقة أو الباقة الموسمية",
    egRangeEn: "4,500 – 16,000 EGP per episode or seasonal pack",
    saRangeAr: "2,800 – 9,500 ر.س شاملة التصوير متعدد الزوايا ومقاطع الريلز",
    saRangeEn: "2,800 – 9,500 SAR including multi-cam capture & Reels cuts",
    timelineAr: "48 إلى 72 ساعة",
    timelineEn: "48 to 72 hours",
    gearAr: "3 كاميرات 4K متزامنة، ميكروفونات Shure/Rode معزولة، وإضاءة استوديو دافئة قابلة للتخصيص",
    gearEn: "Multi-cam 4K angles, broadcast dynamic microphones & customizable warm key studio lighting",
    keywords: ["بودكاست", "حلقات", "podcast", "حملة"]
  },
  "video-editing": {
    slug: "video-editing",
    ar: "المونتاج الاحترافي وتصحيح الألوان",
    en: "Professional Video Editing & Color Grading",
    guideAr: "/pages/blog/professional-video-editing.html",
    guideEn: "/en/pages/blog/professional-video-editing.html",
    egRangeAr: "3,500 – 15,000 ج.م حسب طول المادة ومستوى الجرافيكس",
    egRangeEn: "3,500 – 15,000 EGP by runtime & motion complexity",
    saRangeAr: "1,800 – 7,500 ر.س شاملة التلوين السينمائي وهندسة الصوت",
    saRangeEn: "1,800 – 7,500 SAR with cinema grading & sound mix",
    timelineAr: "2 إلى 5 أيام عمل",
    timelineEn: "2 to 5 business days",
    gearAr: "مونتاج إيقاعي، تلوين لوني احترافي عبر DaVinci Resolve، ومؤثرات بصرية وصوتية مخصصة",
    gearEn: "Narrative pacing, DaVinci Resolve color science, custom SFX design & clean title animation",
    keywords: ["مونتاج", "تلوين", "editing", "color grading", "davinci"]
  },
  "ai-video-production": {
    slug: "ai-video-production",
    ar: "إنتاج الفيديو والإعلانات بالذكاء الاصطناعي",
    en: "AI Commercial Video Production",
    guideAr: "/pages/blog/ai-video-production.html",
    guideEn: "/en/pages/blog/ai-video-production.html",
    egRangeAr: "8,000 – 30,000 ج.م للإعلانات الهجينة والخيالية",
    egRangeEn: "8,000 – 30,000 EGP for hybrid & generative campaigns",
    saRangeAr: "4,000 – 15,000 ر.س مع دمج الهوية الحقيقية للمنتج",
    saRangeEn: "4,000 – 15,000 SAR preserving authentic product fidelity",
    timelineAr: "4 إلى 7 أيام عمل",
    timelineEn: "4 to 7 business days",
    gearAr: "نماذج توليد فيديو سينمائي، دمج واقعي للمنتج واللوجو، وترقية الدقة حتى 4K",
    gearEn: "Cinema generative video pipelines, real product compositing & native 4K upscaling",
    keywords: ["ذكاء اصطناعي", "ai", "vfx", "توليد"]
  }
};

const CITY_PROFILES = {
  cairo: {
    slug: "cairo",
    ar: "القاهرة",
    en: "Cairo",
    country: "EG",
    currency: "EGP",
    districtsAr: "الزمالك، المعادي، وسط البلد، ومصر الجديدة",
    districtsEn: "Zamalek, Maadi, Downtown Cairo, and Heliopolis",
    sectorsAr: "الشركات الكبرى، المطاعم التراثية والحديثة، العلامات التجارية، والمقرات الإدارية",
    sectorsEn: "corporate headquarters, heritage & modern F&B brands, and commercial retail",
    logisticsAr: "انطلاق فوري لفريق التصوير من استوديوهاتنا بالقاهرة بدون تكاليف انتقال إضافية، مع معاينة مجانية لمواقع التصوير في قلب العاصمة.",
    logisticsEn: "Zero inter-city mobilization fees across Central Cairo, with complimentary pre-shoot location scouting and controlled lighting setups for heritage or modern interiors."
  },
  "sheikh-zayed": {
    slug: "sheikh-zayed",
    ar: "الشيخ زايد",
    en: "Sheikh Zayed",
    country: "EG",
    currency: "EGP",
    districtsAr: "أركان بلازا، بيفرلي هيلز، سوديك ويست، والقرية الذكية",
    districtsEn: "Arkan Plaza, Beverly Hills, SODIC West, and Smart Village",
    sectorsAr: "المطورون العقاريون، العيادات الطبية الفاخرة، ومراكز التسوق والضيافة بغرب القاهرة",
    sectorsEn: "luxury real estate developers, aesthetic clinics, tech campuses, and upscale hospitality",
    logisticsAr: "خبرة ميدانية في تصاريح التصوير داخل الكمبوندات والمراكز التجارية بالشيخ زايد، مع استغلال إضاءة الغروب الذهبية للواجهات المعمارية.",
    logisticsEn: "Experienced coordination with gated compound and plaza security teams in West Cairo, timed for golden-hour architectural cinematography."
  },
  "new-cairo": {
    slug: "new-cairo",
    ar: "القاهرة الجديدة والتجمع",
    en: "New Cairo",
    country: "EG",
    currency: "EGP",
    districtsAr: "التجمع الخامس، شارع التسعين الشمالي والجنوبي، مدينتي، والرحاب",
    districtsEn: "Fifth Settlement, 90th Street, Madinaty, Al Rehab, and New Capital",
    sectorsAr: "شركات التطوير العقاري بالعاصمة الإدارية، التجمعات التجارية الحديثة، والمستشفيات التخصصية",
    sectorsEn: "New Capital real estate developments, modern business hubs, and medical centers",
    logisticsAr: "نغطي مواقع التصوير بشارع التسعين والعاصمة الإدارية بمعدات إضاءة متنقلة وأنظمة تثبيت عالية الدقة للقطات الخارجية والداخلية.",
    logisticsEn: "Full mobile grip & battery-powered LED rigs covering 90th Street and New Administrative Capital developments for rapid multi-location schedules."
  },
  "6-october": {
    slug: "6-october",
    ar: "6 أكتوبر",
    en: "6th of October",
    country: "EG",
    currency: "EGP",
    districtsAr: "المنطقة الصناعية، محور 26 يوليو، مول العرب، وحدائق أكتوبر",
    districtsEn: "October Industrial Zone, 26th of July Axis, Mall of Arabia, and Hadayek October",
    sectorsAr: "المصانع وخطوط الإنتاج، شركات الأغذية والمشروبات، والاستثمار العقاري والصناعي",
    sectorsEn: "manufacturing plants, FMCG production lines, industrial exporters, and commercial projects",
    logisticsAr: "تجهيزات خاصة لتصوير خطوط الإنتاج داخل المصانع مع مراعاة معايير السلامة المهنية وتصوير المنتجات على خلفيات نظيفة.",
    logisticsEn: "Industrial-grade camera & protective lighting workflows tailored for active factory floors, logistics hubs, and tabletop product sets."
  },
  alexandria: {
    slug: "alexandria",
    ar: "الإسكندرية",
    en: "Alexandria",
    country: "EG",
    currency: "EGP",
    districtsAr: "الكورنيش، سان ستيفانو، سموحة، كفر عبده، وبرج العرب",
    districtsEn: "Alexandria Corniche, San Stefano, Smouha, Kafr Abdo, and Borg El Arab",
    sectorsAr: "الفنادق الساحلية، المطاعم البحرية، شركات الشحن والموانئ، والمشاريع العقارية",
    sectorsEn: "coastal hospitality, maritime & logistics enterprises, retail brands, and beachfront developments",
    logisticsAr: "تخطيط مرن لحركة الرياح والإضاءة الساحلية على الكورنيش مع انتقال الفريق الكامل ومعدات 4K في يوم تصوير مركز واحد.",
    logisticsEn: "Coastal daylight calibration, wind-shielded audio capture, and single-day multi-scene shoots spanning Corniche venues and Borg El Arab facilities."
  },
  riyadh: {
    slug: "riyadh",
    ar: "الرياض",
    en: "Riyadh",
    country: "SA",
    currency: "SAR",
    districtsAr: "العليا، الملقا، حطين، مركز الملك عبدالله المالي (كافد)، وبوليفارد رياض سيتي",
    districtsEn: "Al Olaya, Al Malqa, Hittin, KAFD, and Boulevard Riyadh City",
    sectorsAr: "الشركات السعودية، المؤتمرات والمعارض، العلامات الفاخرة، وتطبيقات التجارة والضيافة",
    sectorsEn: "Saudi enterprises, exhibitions & summits, luxury retail, hospitality, and fintech apps",
    logisticsAr: "إنتاج متكامل مهيأ لسوق الرياض يتوافق مع ذائقة الجمهور السعودي، وتصاميم 9:16 المخصصة لحملات سناب شات وتيك توك وإنستغرام.",
    logisticsEn: "Production pipelines engineered specifically for Riyadh enterprise quality benchmarks, including native 9:16 exports tailored for Snapchat, TikTok, and X campaigns."
  },
  jeddah: {
    slug: "jeddah",
    ar: "جدة",
    en: "Jeddah",
    country: "SA",
    currency: "SAR",
    districtsAr: "الكورنيش، الروضة، التحلية، أبحر الشمالية، وجدة التاريخية",
    districtsEn: "Jeddah Corniche, Al Rawdah, Tahlia Street, Obhur, and Al-Balad",
    sectorsAr: "المنتجعات السياحية، الكافيهات والمطاعم الراقية، المتاجر المتخصصة، ومشاريع البحر الأحمر",
    sectorsEn: "Red Sea hospitality resorts, upscale dining & coffee concepts, boutique retail, and tourism",
    logisticsAr: "معالجة بصرية دافئة وألوان سينمائية نابضة تناسب قطاع الضيافة والسياحة والمنتجات التجارية على ساحل البحر الأحمر.",
    logisticsEn: "Warm coastal color science and agile hospitality crews designed around Tahlia retail activations, resorts, and luxury lifestyle shoots."
  },
  dammam: {
    slug: "dammam",
    ar: "الدمام والخبر",
    en: "Dammam & Khobar",
    country: "SA",
    currency: "SAR",
    districtsAr: "كورنيش الخبر، حي الراكة، وادي الظهران للتقنية، والجبيل الصناعية",
    districtsEn: "Khobar Corniche, Al Rakah, Dhahran Techno Valley, and Jubail Industrial City",
    sectorsAr: "شركات الطاقة والمقاولات B2B، المجمعات الطبية، والمنشآت الصناعية بالمنطقة الشرقية",
    sectorsEn: "Eastern Province B2B energy & engineering firms, medical groups, and industrial contractors",
    logisticsAr: "أفلام تعريفية احترافية للشركات الهندسية والطبية والصناعية بالشرقية مع تعليق صوتي عربي وإنجليزي ثنائي اللغة.",
    logisticsEn: "Bilingual corporate and industrial documentaries built for Eastern Province engineering leaders, HSE compliance sites, and healthcare groups."
  }
};

export default async function seoLandingHandler(req, context) {
  const url = new URL(req.url, SITE_URL);
  const isEn = url.searchParams.get("lang") === "en" || url.pathname.startsWith("/en/");
  const rawSlug = url.searchParams.get("slug") || url.pathname.replace(/^\/?(?:api\/index|en\/landing|landing)\/?/, "").replace(/\/$/, "");
  let slug = rawSlug;
  try { slug = decodeURIComponent(rawSlug); } catch {}
  if (!slug) return new Response("Not Found", { status: 404 });

  // 1. Check programmatic {service}-in-{city}
  const match = slug.match(/^(.+)-in-(.+)$/);
  const svc = match ? SERVICE_DETAILS[match[1]] : null;
  const city = match ? CITY_PROFILES[match[2]] : null;

  if (svc && city) {
    const isEgypt = city.country === "EG";
    const priceRange = isEgypt ? (isEn ? svc.egRangeEn : svc.egRangeAr) : (isEn ? svc.saRangeEn : svc.saRangeAr);
    const districts = isEn ? city.districtsEn : city.districtsAr;
    const sectors = isEn ? city.sectorsEn : city.sectorsAr;
    const logistics = isEn ? city.logisticsEn : city.logisticsAr;
    const timeline = isEn ? svc.timelineEn : svc.timelineAr;
    const gear = isEn ? svc.gearEn : svc.gearAr;

    const title = isEn ? `${svc.en} in ${city.en}` : `${svc.ar} في ${city.ar}`;
    const metaDesc = isEn
      ? `${svc.en} in ${city.en} (${districts}) by RASLAN MEDIA. ${timeline} delivery, ${priceRange}.`
      : `${svc.ar} في ${city.ar} (${districts}) من رسلان ميديا — تسليم خلال ${timeline}، بميزانيات تبدأ من ${priceRange}.`;
    const arUrl = `${SITE_URL}/landing/${slug}`;
    const enUrl = `${SITE_URL}/en/landing/${slug}`;
    const waUrl = `https://wa.me/${WHATSAPP_DIGITS}?text=${encodeURIComponent(isEn ? `Hello RASLAN MEDIA, I want a quote for ${svc.en} in ${city.en}` : `مرحباً رسلان ميديا، أرغب في عرض سعر لخدمة ${svc.ar} في ${city.ar}`)}`;

    // Fetch up to 3 related live articles from Blobs so city hubs feed fresh topical links
    let liveRelatedHtml = "";
    try {
      const store = getBlobsStore("site-data", context);
      const siteData = (await store.get("content", { type: "json" })) || { blog: [] };
      const matchedPosts = (siteData.blog || [])
        .filter(a => a && a.slug && !a.redirect_to && a.status !== "draft" && a.type !== "landing")
        .filter(a => {
          const hay = `${a.title || ""} ${a.focusKeyword || ""} ${a.keywords || ""}`.toLowerCase();
          return svc.keywords.some(k => hay.includes(k));
        })
        .slice(0, 3);
      if (matchedPosts.length) {
        const items = matchedPosts
          .map(p => {
            const label = isEn ? (p.title_en || p.title) : p.title;
            const href = isEn ? `/en/pages/blog/${p.slug}` : `/pages/blog/${p.slug}`;
            return `<li><a href='${href}' style='color:#0057e7;font-weight:600;text-decoration:none;'>📄 ${label}</a></li>`;
          })
          .join("");
        liveRelatedHtml = `<div class='card' style='margin-top:24px;'>
          <h3>${isEn ? `Latest ${svc.en} Guides` : `أحدث مقالات ${svc.ar}`}</h3>
          <ul style='margin:10px 0 0;padding-${isEn ? "left" : "right"}:20px;line-height:2;'>${items}</ul>
        </div>`;
      }
    } catch {}

    const otherCityLinks = Object.values(CITY_PROFILES)
      .filter(c => c.slug !== city.slug)
      .slice(0, 4)
      .map(c => `<a href='${isEn ? `/en/landing/${svc.slug}-in-${c.slug}` : `/landing/${svc.slug}-in-${c.slug}`}' style='padding:8px 14px;border-radius:999px;background:#f1f5f9;color:#0f172a;text-decoration:none;font-weight:600;font-size:0.88rem;'>${isEn ? `${svc.en} in ${c.en}` : `${svc.ar} في ${c.ar}`}</a>`)
      .join("");

    const faqs = isEn
      ? [
          { q: `Which districts in ${city.en} does your crew cover?`, a: `We cover all business and residential hubs across ${city.en}, including ${city.districtsEn}, both inside studio sets and on-location at your premises.` },
          { q: `What is the estimated budget and turnaround for ${svc.en} in ${city.en}?`, a: `Projects in ${city.en} typically range between ${svc.egRangeEn === priceRange ? svc.egRangeEn : svc.saRangeEn}, with final delivery in ${svc.timelineEn}.` },
          { q: `Which industries do you specialize in across ${city.en}?`, a: `Our portfolio in ${city.en} focuses on ${city.sectorsEn}, using ${svc.gearEn}.` }
        ]
      : [
          { q: `ما هي المناطق التي يغطيها فريق رسلان ميديا في ${city.ar}؟`, a: `نغطي كافة الأحياء والمناطق الحيوية في ${city.ar} بما يشمل ${city.districtsAr}، سواء بالتصوير الميداني في مقرك أو داخل الاستوديو.` },
          { q: `كم تبلغ التكلفة التقريبية ومدة تسليم ${svc.ar} في ${city.ar}؟`, a: `تتراوح الميزانيات الاسترشادية في ${city.ar} عادةً بين ${priceRange}، مع التزام تام بتسليم النسخ النهائية خلال ${timeline}.` },
          { q: `ما أبرز القطاعات التي تخدمونها في ${city.ar}؟`, a: `نعمل بكثافة في ${city.ar} مع ${city.sectorsAr}، معتمدين على ${gear}.` }
        ];

    const bodyHtml = isEn
      ? `<div class='card' style='background:rgba(0,102,255,0.05);border-left:4px solid #0066ff;'>
           <h3 style='color:#0057e7;margin-bottom:8px;'><i class='fas fa-bolt'></i> ${city.en} Production Brief — Turnaround &amp; Scope</h3>
           <p style='margin:0;'><strong>Delivery:</strong> ${timeline} &nbsp;|&nbsp; <strong>Estimated Scope:</strong> ${priceRange} &nbsp;|&nbsp; <strong>Zones:</strong> ${districts}</p>
         </div>
         <h2>1. Specialized ${svc.en} Across ${city.en}</h2>
         <p>${BRAND_NAME_EN} serves ${sectors} throughout ${districts}. ${logistics}</p>
         <h2>2. Equipment, Workflow &amp; Quality Guarantees</h2>
         <p><strong>Core Spec:</strong> ${gear}.</p>
         <ol>
           <li>Conversion brief, hook scripting &amp; ${city.en} location scheduling</li>
           <li>On-site cinema camera capture, multi-point lighting &amp; art direction</li>
           <li>Editorial assembly, DaVinci Resolve color grading &amp; spatial audio mastering</li>
           <li>Multi-platform delivery (4K 16:9 master + vertical 9:16 Reels cutdowns)</li>
         </ol>
         <div class='card' style='display:flex;gap:12px;flex-wrap:wrap;justify-content:center;background:#f8fafc;'>
           <a href='${svc.guideEn}' style='background:#0066ff;color:#fff;'>Read the full ${svc.en} guide →</a>
           <a href='${waUrl}' target='_blank' rel='noopener noreferrer' style='background:#22c55e;color:#fff;'><i class='fab fa-whatsapp'></i> Book Shoot in ${city.en}</a>
         </div>
         ${liveRelatedHtml}
         <div class='card' style='margin-top:24px;'>
           <h3>Explore ${svc.en} in Other Cities</h3>
           <div style='display:flex;gap:10px;flex-wrap:wrap;margin-top:12px;'>${otherCityLinks}</div>
         </div>`
      : `<div class='card' style='background:rgba(0,102,255,0.05);border-right:4px solid #0066ff;'>
           <h3 style='color:#0057e7;margin-bottom:8px;'><i class='fas fa-bolt'></i> ملخص خدمة ${svc.ar} في ${city.ar}</h3>
           <p style='margin:0;'><strong>مدة التسليم:</strong> ${timeline} &nbsp;|&nbsp; <strong>النطاق الاسترشادي:</strong> ${priceRange} &nbsp;|&nbsp; <strong>المناطق:</strong> ${districts}</p>
         </div>
         <h2>1. لماذا رسلان ميديا لخدمة ${svc.ar} في ${city.ar}؟</h2>
         <p>نخدم ${sectors} في أنحاء ${districts}. ${logistics}</p>
         <h2>2. المعدات ومراحل التنفيذ في ${city.ar}</h2>
         <p><strong>المعيار التقني:</strong> ${gear}.</p>
         <ol>
           <li>دراسة الجمهور المستهدف في ${city.ar} وكتابة السكربت والـ Hook البيعي</li>
           <li>تنفيذ التصوير الميداني في موقعك أو بالاستوديو بإضاءة ومعدات 4K</li>
           <li>المونتاج السريع وتصحيح الألوان السينمائي عبر DaVinci Resolve وهندسة الصوت</li>
           <li>تسليم النسخ العرضية والطولية جاهزة للحملات الإعلانية الممولة</li>
         </ol>
         <div class='card' style='display:flex;gap:12px;flex-wrap:wrap;justify-content:center;background:#f8fafc;'>
           <a href='${svc.guideAr}' style='background:#0066ff;color:#fff;'>اقرأ الدليل الكامل للخدمة ←</a>
           <a href='${waUrl}' target='_blank' rel='noopener noreferrer' style='background:#22c55e;color:#fff;'><i class='fab fa-whatsapp'></i> احجز تصويرك في ${city.ar} الآن</a>
         </div>
         ${liveRelatedHtml}
         <div class='card' style='margin-top:24px;'>
           <h3>تغطية ${svc.ar} في مدن أخرى</h3>
           <div style='display:flex;gap:10px;flex-wrap:wrap;margin-top:12px;'>${otherCityLinks}</div>
         </div>`;

    const schemaGraph = [
      {
        "@type": "LocalBusiness",
        name: isEn ? `${BRAND_NAME_EN} — ${city.en}` : `${BRAND_NAME_AR} — ${city.ar}`,
        url: isEn ? enUrl : arUrl,
        image: `${SITE_URL}/assets/brand/og-cover.webp`,
        telephone: `+${WHATSAPP_DIGITS}`,
        priceRange: "$$",
        address: {
          "@type": "PostalAddress",
          addressLocality: isEn ? city.en : city.ar,
          addressCountry: city.country
        },
        areaServed: [isEn ? city.en : city.ar, ...districts.split(/[،,]/).map(s => s.trim()).filter(Boolean)]
      },
      {
        "@type": "Service",
        name: isEn ? `${svc.en} in ${city.en}` : `${svc.ar} في ${city.ar}`,
        provider: { "@id": `${SITE_URL}/#organization` },
        areaServed: isEn ? city.en : city.ar,
        offers: {
          "@type": "Offer",
          priceCurrency: city.currency,
          description: priceRange,
          availability: "https://schema.org/InStock"
        }
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: isEn ? "Home" : "الرئيسية", item: `${SITE_URL}${isEn ? "/en/" : "/"}` },
          { "@type": "ListItem", position: 2, name: isEn ? "Services" : "الخدمات", item: `${SITE_URL}${isEn ? "/en/services.html" : "/services.html"}` },
          { "@type": "ListItem", position: 3, name: title }
        ]
      },
      { "@type": "FAQPage", mainEntity: faqs.map(f => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }
    ];

    const html = renderBilingualShell({
      isEn,
      title,
      metaDesc,
      keywords: `${svc.ar}, ${svc.en}, ${city.ar}, ${city.en}`,
      canonicalUrl: isEn ? enUrl : arUrl,
      arUrl,
      enUrl,
      switchUrl: isEn ? `/landing/${slug}` : `/en/landing/${slug}`,
      badgeText: isEn ? `${svc.en} · ${city.en}` : `${svc.ar} · ${city.ar}`,
      leadText: metaDesc,
      bodyHtml,
      faqList: faqs,
      schemaGraph,
      breadcrumbSectionLabel: isEn ? "Services" : "الخدمات",
      breadcrumbSectionHref: isEn ? "/en/services.html" : "/services.html",
      isLanding: true,
      robotsDirective: "noindex, follow"
    });

    return new Response(html, {
      status: 200,
      headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "public, max-age=3600, s-maxage=86400" }
    });
  }

  // 2. Custom 24h AI-generated landing page from Netlify Blobs
  try {
    const store = getBlobsStore("site-data", context);
    const siteData = (await store.get("content", { type: "json" })) || { blog: [] };
    const landing = (siteData.blog || []).find(a => a?.slug?.toLowerCase() === slug.toLowerCase());
    if (!landing) return new Response("Not Found", { status: 404 });

    const title = isEn ? (landing.title_en || landing.title) : landing.title;
    const metaDesc = isEn ? (landing.metaDesc_en || landing.excerpt_en || landing.metaDesc || "") : (landing.metaDesc || landing.excerpt || "");
    const content = isEn ? (landing.content_en || landing.content || "") : (landing.content || "");
    const faqs = isEn ? (landing.faq_en?.length ? landing.faq_en : landing.faq || []) : (landing.faq || []);
    const arUrl = `${SITE_URL}/landing/${landing.slug}`;
    const enUrl = `${SITE_URL}/en/landing/${landing.slug}`;

    const schemaGraph = [
      { "@type": "WebPage", name: title, url: isEn ? enUrl : arUrl, description: metaDesc },
      { "@type": "Service", name: title, provider: { "@id": `${SITE_URL}/#organization` } }
    ];
    if (faqs.length) {
      schemaGraph.push({
        "@type": "FAQPage",
        mainEntity: faqs.map(f => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } }))
      });
    }

    const html = renderBilingualShell({
      isEn,
      title,
      metaDesc,
      keywords: landing.keywords || landing.focusKeyword || "",
      canonicalUrl: isEn ? enUrl : arUrl,
      arUrl,
      enUrl,
      switchUrl: isEn ? `/landing/${landing.slug}` : `/en/landing/${landing.slug}`,
      badgeText: isEn ? "Featured Production Service" : "صفحة خدمة مخصصة · رسلان ميديا",
      leadText: isEn ? (landing.excerpt_en || landing.excerpt || "") : (landing.excerpt || ""),
      heroImage: landing.image || `${SITE_URL}/assets/stills/still-camera.webp`,
      bodyHtml: content,
      faqList: faqs,
      schemaGraph,
      breadcrumbSectionLabel: isEn ? "Services" : "الخدمات",
      breadcrumbSectionHref: isEn ? "/en/services.html" : "/services.html",
      isLanding: true,
      robotsDirective: "noindex, follow"
    });

    return new Response(html, {
      status: 200,
      headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "public, max-age=300, s-maxage=3600" }
    });
  } catch {
    return new Response("Internal Error", { status: 500 });
  }
}
