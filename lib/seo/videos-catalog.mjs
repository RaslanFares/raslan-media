import { SITE_URL } from "./config.mjs";

/**
 * Shared catalog of dedicated RASLAN MEDIA Video Watch Pages.
 * Each entry corresponds 1:1 to a dedicated `/videos/<slug>.html` & `/en/videos/<slug>.html`
 * watch page plus `/video-sitemap.xml` and `VideoObject` structured data.
 */
export const WATCH_VIDEOS = [
  {
    slug: "capital-link-4k",
    youtubeId: "xdzrMQathzw",
    youtubeWatchUrl: "https://www.youtube.com/watch?v=xdzrMQathzw",
    embedUrl: "https://www.youtube-nocookie.com/embed/xdzrMQathzw?rel=0",
    thumbnailUrl: "https://i.ytimg.com/vi/xdzrMQathzw/hqdefault.jpg",
    durationIso: "PT46S",
    durationSeconds: 46,
    uploadDate: "2026-11-29T08:40:31-08:00",
    isShort: false,
    aspectLabel: "16:9 · 4K Cinema",
    badge: { ar: "العمل الرئيسي · إعلان عقاري 4K", en: "FLAGSHIP · 4K COMMERCIAL" },
    title: {
      ar: "إعلان تجاري سينمائي لشركة Capital Link للتطوير العقاري 4K — رسلان ميديا",
      en: "Capital Link Real Estate 4K Cinema Commercial — RASLAN MEDIA"
    },
    shortTitle: {
      ar: "إعلان Capital Link للتطوير العقاري 4K",
      en: "Capital Link Real Estate 4K Commercial"
    },
    description: {
      ar: "إعلان عقاري سينمائي بدقة 4K من إخراج وتصوير وتصحيح ألوان استوديو رسلان ميديا لصالح شركة Capital Link للتطوير العقاري — تكوين معماري متوازن وحركة كاميرا سينمائية.",
      en: "Full 4K architectural commercial film directed, shot, and color graded by RASLAN MEDIA for Capital Link Real Estate — sculpted golden-hour light, stabilized motion passes, and commercial storytelling."
    },
    highlights: {
      ar: [
        "تصوير سينمائي بدقة 4K RAW لإبراز الكتل المعمارية والواجهات الحديثة.",
        "حركات كاميرا مستقرة (Gimbal & Slider) مع إضاءة طبيعية في الساعة الذهبية.",
        "تصحيح ألوان سينمائي احترافي على DaVinci Resolve وهندسة صوت متكاملة."
      ],
      en: [
        "4K RAW architectural acquisition highlighting luxury facades and interior volumes.",
        "Stabilized motion control passes timed to golden-hour key light.",
        "Custom DaVinci Resolve commercial color grade and cinema sound mix."
      ]
    },
    specs: {
      ar: ["الدقة: 4K UHD 16:9", "تدرج الألوان: DaVinci Resolve", "المدة: 46 ثانية", "القطاع: التطوير العقاري الفاخر"],
      en: ["Resolution: 4K UHD 16:9", "Color: DaVinci Resolve", "Duration: 46s", "Sector: Luxury Real Estate"]
    },
    relatedServiceUrl: { ar: "/pages/blog/cinematic-production.html", en: "/en/pages/blog/cinematic-production.html" }
  },
  {
    slug: "koshary-hend-commercial",
    youtubeId: "Nx7BgVZ8_BY",
    youtubeWatchUrl: "https://www.youtube.com/watch?v=Nx7BgVZ8_BY",
    embedUrl: "https://www.youtube-nocookie.com/embed/Nx7BgVZ8_BY?rel=0",
    thumbnailUrl: "https://i.ytimg.com/vi/Nx7BgVZ8_BY/hqdefault.jpg",
    durationIso: "PT1M57S",
    durationSeconds: 117,
    uploadDate: "2026-11-29T08:38:09-08:00",
    isShort: false,
    aspectLabel: "16:9 · Commercial",
    badge: { ar: "إنتاج عميل · تصوير أطعمة ومطاعم", en: "CLIENT COMMERCIAL · FOOD CINEMA" },
    title: {
      ar: "تصوير إعلان سينمائي لمطعم كشري هند — رسلان ميديا",
      en: "Koshary Hend Cinema Food Commercial — RASLAN MEDIA"
    },
    shortTitle: {
      ar: "إعلان مطعم كشري هند السينمائي",
      en: "Koshary Hend Cinema Commercial"
    },
    description: {
      ar: "إعلان تجاري سينمائي لمطعم كشري هند من تنفيذ استوديو رسلان ميديا — لقطات ماكرو شهية للمكونات، إيقاع مونتاج سريع، وتصميم مؤثرات صوتية تفتح الشهية.",
      en: "High-energy food commercial produced by RASLAN MEDIA for Koshary Hend — crisp macro textures, dynamic lighting, appetite-driven foley sound design, and rhythmic pacing."
    },
    highlights: {
      ar: [
        "عدسات ماكرو فائقة القرب لإبراز ملمس المكونات والبخار والإضاءة الدافئة.",
        "إيقاع مونتاج حيوي مصمم خصيصاً لرفع معدل الاحتفاظ والمبيعات.",
        "هندسة مؤثرات صوتية (Foley & Sound Design) تعزز التأثير البصري والحسي."
      ],
      en: [
        "Macro cinema lenses capturing rich food textures and warm appetizing steam.",
        "Fast-cut editorial rhythm engineered to hold attention across digital ads.",
        "Layered kitchen foley and punchy commercial sound design."
      ]
    },
    specs: {
      ar: ["التصوير: عدسات Macro 4K", "الإخراج: تجاري ومأكولات", "المدة: 1:57 دقيقة", "المنصات: يوتيوب والسوشيال ميديا"],
      en: ["Optics: 4K Macro Lenses", "Genre: Food & Hospitality Ad", "Duration: 1m 57s", "Delivery: Multi-Platform"]
    },
    relatedServiceUrl: { ar: "/pages/blog/commercial-video-production.html", en: "/en/pages/blog/commercial-video-production.html" }
  },
  {
    slug: "commercial-bts-short",
    youtubeId: "GcUfFNkDR0g",
    youtubeWatchUrl: "https://www.youtube.com/shorts/GcUfFNkDR0g",
    embedUrl: "https://www.youtube-nocookie.com/embed/GcUfFNkDR0g?rel=0",
    thumbnailUrl: "https://i.ytimg.com/vi/GcUfFNkDR0g/hq2.jpg",
    durationIso: "PT25S",
    durationSeconds: 25,
    uploadDate: "2026-11-29T08:48:26-08:00",
    isShort: true,
    aspectLabel: "9:16 · Vertical BTS",
    badge: { ar: "كواليس الإنتاج · 9:16 Shorts", en: "BEHIND THE SCENES · 9:16" },
    title: {
      ar: "كواليس تصوير الإعلانات التجارية وتأثير الكادر الاحترافي — رسلان ميديا",
      en: "Commercial Production Behind-the-Scenes (9:16 Shorts) — RASLAN MEDIA"
    },
    shortTitle: {
      ar: "كواليس تصوير الإعلانات التجارية",
      en: "Commercial Production Behind-the-Scenes"
    },
    description: {
      ar: "مقطع رأسي 9:16 يستعرض كواليس تجهيز الكاميرا والإضاءة داخل موقع تصوير رسلان ميديا وكيف تصنع اللقطة الاحترافية إعلاناً يخطف العين ويرفع المبيعات.",
      en: "Vertical 9:16 studio production breakdown showing camera prep, sculpted set lighting, and director framing inside RASLAN MEDIA's commercial shoots."
    },
    highlights: {
      ar: [
        "استعراض إعداد الكاميرا والإضاءة الاحترافية في موقع التصوير التجاري.",
        "تصوير رأسي 9:16 مخصص لـ Reels وTikTok وYouTube Shorts.",
        "توضيح الفرق العملي بين التصوير العادي والإخراج التجاري الموجه للمبيعات."
      ],
      en: [
        "Live look inside set lighting and lens calibration during a commercial shoot.",
        "Native 9:16 vertical composition for Reels, TikTok, and YouTube Shorts.",
        "Shows how intentional cinematography lifts scroll-stopping ad performance."
      ]
    },
    specs: {
      ar: ["النسبة: 9:16 رأسي", "النوع: كواليس وإنتاج إعلاني", "المدة: 25 ثانية", "النسخ: Shorts / Reels"],
      en: ["Aspect: 9:16 Vertical", "Type: Commercial BTS", "Duration: 25s", "Formats: Shorts / Reels"]
    },
    relatedServiceUrl: { ar: "/pages/blog/social-media-content-production.html", en: "/en/pages/blog/social-media-content-production.html" }
  },
  {
    slug: "studio-showreel-4k",
    youtubeId: null,
    contentUrl: `${SITE_URL}/assets/cinematic/original.mp4`,
    playerUrl: `${SITE_URL}/videos/studio-showreel-4k.html`,
    thumbnailUrl: `${SITE_URL}/assets/cinematic/poster.webp`,
    durationIso: "PT15S",
    durationSeconds: 15,
    uploadDate: "2026-12-01T17:27:40Z",
    isShort: false,
    aspectLabel: "16:9 · 1080p/4K Studio Master",
    badge: { ar: "فيلم الاستوديو الرسمي · رحلة الكاميرا", en: "STUDIO MASTER REEL · CAMERA JOURNEY" },
    title: {
      ar: "رحلة الكاميرا — الفيلم الاستعراضي الرسمي لاستوديو رسلان ميديا",
      en: "The Camera Journey — Official RASLAN MEDIA Studio Showreel"
    },
    shortTitle: {
      ar: "فيلم رحلة الكاميرا — رسلان ميديا",
      en: "The Camera Journey Showreel"
    },
    description: {
      ar: "الفيلم البصري الرسمي لاستوديو رسلان ميديا: من تشغيل الكاميرا وضبط العدسة في موقع التصوير إلى المونتاج وتصحيح الألوان والنتيجة الإعلانية النهائية.",
      en: "Official continuous studio motion reel by RASLAN MEDIA capturing camera awakening, precision lighting on set, color grading finishing, and commercial brand impact."
    },
    highlights: {
      ar: [
        "متابعة بصرية متصلة من تشغيل العدسة إلى التصوير داخل الاستوديو والمونتاج النهائي.",
        "عرض حي لمعايير الإضاءة، الانعكاسات، وتدرج الألوان السينمائي لرسلان ميديا.",
        "مادة مرجعية توضّح خط الإنتاج الكامل من الفكرة حتى التسليم التجاري."
      ],
      en: [
        "Seamless single-sequence showcase from lens awakening to finishing suite.",
        "Demonstrates RASLAN MEDIA's lighting discipline, framing, and color craft.",
        "End-to-end production pipeline reference from pre-production to final master."
      ]
    },
    specs: {
      ar: ["الجودة: 1920x1080 Master", "النسبة: 16:9 سينما", "المدة: 15 ثانية", "الإنتاج: استوديو رسلان ميديا"],
      en: ["Master: 1920x1080 HD", "Aspect: 16:9 Cinema", "Duration: 15s", "Studio: RASLAN MEDIA"]
    },
    relatedServiceUrl: { ar: "/services.html", en: "/en/services.html" }
  }
];
