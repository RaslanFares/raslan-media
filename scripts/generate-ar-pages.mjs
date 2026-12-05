#!/usr/bin/env node
/**
 * Generates primary standalone Arabic RTL HTML pages at the site root:
 * - index.html
 * - about.html
 * - services.html
 * - work.html
 * - blog.html
 * - contact.html
 *
 * Uses the 6 English templates under en/ together with bilingual dictionaries from
 * src/data/content.ts, src/data/scenes.ts, and src/data/articles.ts so both
 * languages share a single source of truth while serving separate static routes.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const EN_DIR = path.join(ROOT_DIR, 'en');

const SITE_URL = 'https://raslanmedia.raslans.net';
const ORG_NODE_AR = {
  '@type': ['Organization', 'ProfessionalService'],
  '@id': `${SITE_URL}/#organization`,
  name: 'رسلان ميديا',
  alternateName: ['رسلان ميديا للإنتاج السينمائي', 'RASLAN MEDIA'],
  url: `${SITE_URL}/`,
  inLanguage: 'ar',
  logo: `${SITE_URL}/assets/brand/logo-mark.webp`,
  image: `${SITE_URL}/assets/brand/og-cover.webp`,
  email: 'raslan_media@raslans.net',
  telephone: '+201123300266',
  priceRange: '$$',
  areaServed: ['EG', 'SA', 'AE', 'KW', 'QA'],
  sameAs: [
    'https://x.com/Raslan_media',
    'https://www.pinterest.com/mediaraslan/',
    'https://www.facebook.com/raslanmedia/',
    'https://www.instagram.com/raslan_media_production'
  ]
};

const PAGE_META_AR = {
  'index.html': {
    title: 'رسلان ميديا — للإنتاج السينمائي | رحلة الكاميرا',
    description:
      'رسلان ميديا استوديو إنتاج سينمائي إبداعي يحوّل الأفكار إلى أعمال سينمائية، إعلانات تجارية 4K، تصوير احترافي، إنتاج بالذكاء الاصطناعي، وحملات متكاملة.',
    ogTitle: 'رسلان ميديا — للإنتاج السينمائي | رحلة الكاميرا',
    ogDescription: 'من الإطار الأول إلى التحفة النهائية — استوديو إنتاج سينمائي وتجاري متكامل.',
    twitterTitle: 'رسلان ميديا — رحلة الكاميرا للإنتاج السينمائي',
    ogImage: `${SITE_URL}/assets/brand/og-cover.webp`,
    enCanonical: `${SITE_URL}/en/`,
    arCanonical: `${SITE_URL}/`,
    enSwitchHref: '/en/',
    skipLabel: 'الانتقال إلى الخدمات',
    schemaGraph: [
      ORG_NODE_AR,
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        name: 'رسلان ميديا',
        alternateName: ['رسلان ميديا للإنتاج السينمائي', 'RASLAN MEDIA'],
        url: `${SITE_URL}/`,
        inLanguage: 'ar',
        publisher: { '@id': `${SITE_URL}/#organization` }
      }
    ]
  },
  'about.html': {
    title: 'من نحن | رسلان ميديا — للإنتاج السينمائي',
    description:
      'تعرّف على رسلان ميديا — استوديو إنتاج سينمائي متخصص في تحويل الأفكار إلى أفلام سينمائية، إعلانات تجارية مؤثرة، ومونتاج وتصحيح ألوان احترافي.',
    ogTitle: 'من نحن | رسلان ميديا — للإنتاج السينمائي',
    ogDescription: 'تعرّف على رسلان ميديا — استوديو إنتاج سينمائي وتجاري متكامل في مصر والخليج.',
    twitterTitle: 'من نحن | رسلان ميديا للإنتاج السينمائي',
    ogImage: `${SITE_URL}/assets/brand/og-cover.webp`,
    enCanonical: `${SITE_URL}/en/about.html`,
    arCanonical: `${SITE_URL}/about.html`,
    enSwitchHref: '/en/about.html',
    skipLabel: 'الانتقال إلى المحتوى',
    schemaGraph: [
      {
        '@type': 'AboutPage',
        name: 'من نحن والمؤسس فارس رسلان | رسلان ميديا',
        url: `${SITE_URL}/about.html`,
        inLanguage: 'ar',
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': `${SITE_URL}/#organization` },
        mainEntity: { '@id': `${SITE_URL}/#director` }
      },
      {
        '@type': 'Person',
        '@id': `${SITE_URL}/#director`,
        name: 'فارس رسلان',
        jobTitle: 'المؤسس والمدير الإبداعي والمنتج التنفيذي',
        description: 'مؤسس استوديو رسلان ميديا للإنتاج السينمائي ومدير التصوير المشرف على إعلانات 4K وتصحيح الألوان DaVinci والحملات التجارية في مصر والخليج.',
        url: `${SITE_URL}/about.html#director`,
        worksFor: { '@id': `${SITE_URL}/#organization` },
        sameAs: [
          'https://x.com/Raslan_media',
          'https://www.instagram.com/raslan_media_production'
        ]
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'الرئيسية', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'من نحن' }
        ]
      }
    ]
  },
  'services.html': {
    title: 'خدماتنا | رسلان ميديا — للإنتاج السينمائي',
    description:
      'ثماني خدمات إنتاج سينمائي وتجاري من رسلان ميديا: أفلام 4K، إعلانات تجارية، مونتاج وتصحيح ألوان، ذكاء اصطناعي، تصوير منتجات، وحملات متكاملة.',
    ogTitle: 'خدماتنا | رسلان ميديا — للإنتاج السينمائي',
    ogDescription: 'ثماني خدمات إنتاج سينمائي وتجاري متكاملة للشركات والعلامات التجارية في مصر والسعودية.',
    twitterTitle: 'خدمات رسلان ميديا للإنتاج السينمائي والتجاري',
    ogImage: `${SITE_URL}/assets/stills/still-camera.webp`,
    enCanonical: `${SITE_URL}/en/services.html`,
    arCanonical: `${SITE_URL}/services.html`,
    enSwitchHref: '/en/services.html',
    skipLabel: 'الانتقال إلى الخدمات',
    schemaGraph: [
      {
        '@type': 'CollectionPage',
        name: 'خدمات رسلان ميديا للإنتاج السينمائي',
        url: `${SITE_URL}/services.html`,
        inLanguage: 'ar',
        mainEntity: {
          '@type': 'OfferCatalog',
          name: 'خدمات الإنتاج السينمائي والتجاري',
          itemListElement: [
            { '@type': 'Service', name: 'الإنتاج السينمائي', url: `${SITE_URL}/pages/blog/cinematic-production.html` },
            { '@type': 'Service', name: 'إنتاج الفيديو الإعلاني', url: `${SITE_URL}/pages/blog/commercial-video-production.html` },
            { '@type': 'Service', name: 'المونتاج الاحترافي', url: `${SITE_URL}/pages/blog/professional-video-editing.html` },
            { '@type': 'Service', name: 'إنتاج الفيديو بالذكاء الاصطناعي', url: `${SITE_URL}/pages/blog/ai-video-production.html` },
            { '@type': 'Service', name: 'التصوير التجاري', url: `${SITE_URL}/pages/blog/commercial-photography.html` },
            { '@type': 'Service', name: 'محتوى منصات التواصل', url: `${SITE_URL}/pages/blog/social-media-content-production.html` },
            { '@type': 'Service', name: 'التوجيه الإبداعي', url: `${SITE_URL}/pages/blog/creative-direction.html` },
            { '@type': 'Service', name: 'إنتاج الحملات المتكاملة', url: `${SITE_URL}/pages/blog/brand-campaign-production.html` }
          ]
        }
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'الرئيسية', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'خدماتنا' }
        ]
      }
    ]
  },
  'work.html': {
    title: 'سابقة أعمالنا | رسلان ميديا — للإنتاج السينمائي',
    description:
      'شاهد الإنتاجات التجارية الفعلية لاستوديو رسلان ميديا بما في ذلك إعلان شركة Capital Link العقاري 4K، إعلان كشري هند السينمائي، وكواليس التصوير.',
    ogTitle: 'سابقة أعمالنا | رسلان ميديا — للإنتاج السينمائي',
    ogDescription: 'شاهد أفلام وإعلانات 4K الحقيقية من تنفيذ استوديو رسلان ميديا.',
    twitterTitle: 'سابقة أعمال رسلان ميديا — أفلام وإعلانات 4K',
    ogImage: 'https://i.ytimg.com/vi/xdzrMQathzw/hqdefault.jpg',
    enCanonical: `${SITE_URL}/en/work.html`,
    arCanonical: `${SITE_URL}/work.html`,
    enSwitchHref: '/en/work.html',
    skipLabel: 'الانتقال إلى الأعمال',
    schemaGraph: [
      {
        '@type': 'CollectionPage',
        name: 'سابقة أعمال رسلان ميديا للإنتاج السينمائي',
        url: `${SITE_URL}/work.html`,
        inLanguage: 'ar'
      },
      {
        '@type': 'VideoObject',
        name: 'إعلان Capital Link للتطوير العقاري 4K — رسلان ميديا',
        description: 'إعلان عقاري سينمائي بدقة 4K من إخراج وتصوير وتلوين استوديو رسلان ميديا.',
        thumbnailUrl: ['https://i.ytimg.com/vi/xdzrMQathzw/hqdefault.jpg'],
        uploadDate: '2026-08-01',
        embedUrl: 'https://www.youtube.com/embed/xdzrMQathzw',
        contentUrl: 'https://www.youtube.com/watch?v=xdzrMQathzw'
      },
      {
        '@type': 'VideoObject',
        name: 'إعلان مطعم كشري هند السينمائي — رسلان ميديا',
        description: 'إعلان تجاري سريع الإيقاع للأطعمة والمطاعم من إنتاج رسلان ميديا.',
        thumbnailUrl: ['https://i.ytimg.com/vi/Nx7BgVZ8_BY/hqdefault.jpg'],
        uploadDate: '2026-08-15',
        embedUrl: 'https://www.youtube.com/embed/Nx7BgVZ8_BY',
        contentUrl: 'https://www.youtube.com/watch?v=Nx7BgVZ8_BY'
      },
      {
        '@type': 'VideoObject',
        name: 'كواليس تصوير الإعلانات التجارية — رسلان ميديا',
        description: 'مقطع طولي 9:16 من كواليس مواقع تصوير الإعلانات في رسلان ميديا.',
        thumbnailUrl: ['https://i.ytimg.com/vi/GcUfFNkDR0g/hq2.jpg'],
        uploadDate: '2026-09-01',
        embedUrl: 'https://www.youtube.com/embed/GcUfFNkDR0g',
        contentUrl: 'https://www.youtube.com/shorts/GcUfFNkDR0g'
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'الرئيسية', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'سابقة أعمالنا' }
        ]
      }
    ]
  },
  'blog.html': {
    title: 'المدونة وأدلة الخدمات | رسلان ميديا — للإنتاج السينمائي',
    description:
      'ثمانية أدلة احترافية من رسلان ميديا حول الإنتاج السينمائي 4K، الإعلانات التجارية، المونتاج وتصحيح الألوان، الذكاء الاصطناعي، والحملات.',
    ogTitle: 'المدونة وأدلة الخدمات | رسلان ميديا',
    ogDescription: 'مقالات وأدلة إنتاجية تفصيلية لصناعة الفيديو والإعلانات التجارية.',
    twitterTitle: 'مدونة رسلان ميديا وأدلة الإنتاج السينمائي',
    ogImage: `${SITE_URL}/assets/stills/still-color-suite.webp`,
    enCanonical: `${SITE_URL}/en/blog.html`,
    arCanonical: `${SITE_URL}/blog.html`,
    enSwitchHref: '/en/blog.html',
    skipLabel: 'الانتقال إلى المقالات',
    schemaGraph: [
      {
        '@type': 'Blog',
        name: 'مدونة رسلان ميديا للإنتاج السينمائي',
        url: `${SITE_URL}/blog.html`,
        inLanguage: 'ar',
        publisher: { '@id': `${SITE_URL}/#organization` }
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'الرئيسية', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'المدونة' }
        ]
      }
    ]
  },
  'glossary.html': {
    title: 'مركز المعرفة ومصطلحات الإنتاج | رسلان ميديا',
    description:
      'تعريفات مباشرة ومقارنات تقنية للتصوير السينمائي 4K، تصحيح الألوان DaVinci، نسبة Hook Rate، وإنتاج الفيديو بالذكاء الاصطناعي.',
    ogTitle: 'مركز المعرفة ومصطلحات الإنتاج السينمائي | رسلان ميديا',
    ogDescription: 'مرجع الإجابات المباشرة والمصطلحات التقنية للشركات والعلامات التجارية قبل تصوير الإعلانات.',
    twitterTitle: 'قاموس ومركز معرفة الإنتاج السينمائي | رسلان ميديا',
    ogImage: `${SITE_URL}/assets/stills/still-color-suite.webp`,
    enCanonical: `${SITE_URL}/en/glossary.html`,
    arCanonical: `${SITE_URL}/glossary.html`,
    enSwitchHref: '/en/glossary.html',
    skipLabel: 'الانتقال إلى مركز المعرفة',
    schemaGraph: [
      {
        '@type': 'DefinedTermSet',
        '@id': `${SITE_URL}/glossary.html#terms`,
        name: 'قاموس مصطلحات الإنتاج السينمائي والإعلاني',
        description: 'تعريفات تقنية مباشرة ومعايير إنتاج الفيديو الإعلاني 4K والمونتاج والريلز.',
        inLanguage: 'ar',
        publisher: { '@id': `${SITE_URL}/#organization` },
        hasDefinedTerm: [
          { '@type': 'DefinedTerm', name: 'التصوير السينمائي بدقة 4K RAW', url: `${SITE_URL}/glossary.html#term-4k-raw` },
          { '@type': 'DefinedTerm', name: 'تصحيح وتدريج الألوان (DaVinci Resolve)', url: `${SITE_URL}/glossary.html#term-color-grading` },
          { '@type': 'DefinedTerm', name: 'نسبة الخطاف البيعي (3-Second Hook Rate)', url: `${SITE_URL}/glossary.html#term-hook-rate` },
          { '@type': 'DefinedTerm', name: 'الفرق بين الإعلان التجاري والفيلم التعريفي', url: `${SITE_URL}/glossary.html#term-ad-vs-brand` },
          { '@type': 'DefinedTerm', name: 'التوجيه الإبداعي والـ Storyboard', url: `${SITE_URL}/glossary.html#term-storyboard` },
          { '@type': 'DefinedTerm', name: 'إنتاج الإعلان الهجين بالذكاء الاصطناعي', url: `${SITE_URL}/glossary.html#term-ai-video` },
          { '@type': 'DefinedTerm', name: 'تسليم نسختي 16:9 و 9:16', url: `${SITE_URL}/glossary.html#term-aspect-ratio` },
          { '@type': 'DefinedTerm', name: 'هندسة الصوت والمؤثرات الإعلانية', url: `${SITE_URL}/glossary.html#term-sound-design` }
        ]
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'الرئيسية', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'مركز المعرفة' }
        ]
      }
    ]
  },
  'contact.html': {
    title: 'تواصل معنا | رسلان ميديا — للإنتاج السينمائي',
    description:
      'هل لديك قصة تستحق أن تُروى؟ تواصل مع رسلان ميديا عبر واتساب (+201123300266) أو البريد الإلكتروني أو أعدّ ملخص مشروعك الإنتاجي الآن.',
    ogTitle: 'تواصل معنا | رسلان ميديا — للإنتاج السينمائي',
    ogDescription: 'احجز مشروعك الإعلاني أو السينمائي القادم في مصر والسعودية عبر واتساب أو نموذج التواصل.',
    twitterTitle: 'تواصل مع استوديو رسلان ميديا للإنتاج السينمائي',
    ogImage: `${SITE_URL}/assets/stills/still-lens-iris.webp`,
    enCanonical: `${SITE_URL}/en/contact.html`,
    arCanonical: `${SITE_URL}/contact.html`,
    enSwitchHref: '/en/contact.html',
    skipLabel: 'الانتقال إلى نموذج التواصل',
    schemaGraph: [
      {
        '@type': 'ContactPage',
        name: 'تواصل مع رسلان ميديا',
        url: `${SITE_URL}/contact.html`,
        inLanguage: 'ar',
        mainEntity: {
          '@type': 'LocalBusiness',
          name: 'رسلان ميديا للإنتاج السينمائي',
          url: `${SITE_URL}/`,
          image: `${SITE_URL}/assets/brand/og-cover.webp`,
          email: 'raslan_media@raslans.net',
          telephone: '+201123300266',
          priceRange: '$$',
          areaServed: ['القاهرة', 'الشيخ زايد', 'القاهرة الجديدة', 'الرياض', 'جدة', 'الدمام']
        }
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'الرئيسية', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'تواصل معنا' }
        ]
      }
    ]
  }
};

const SERVICE_BADGES_AR = {
  '01 · CINEMA': '01 · سينما',
  '02 · COMMERCIAL': '02 · إعلانات',
  '03 · POST': '03 · مونتاج',
  '04 · AI CINEMA': '04 · ذكاء اصطناعي',
  '05 · PHOTOGRAPHY': '05 · تصوير',
  '06 · SOCIAL REELS': '06 · ريلز',
  '07 · DIRECTION': '07 · إخراج',
  '08 · CAMPAIGNS': '08 · حملات'
};

const TEXT_REPLACEMENTS_AR = [
  ['Explore All Services', 'استكشف خدماتنا الكاملة'],
  ['Read Full Guide', 'اقرأ المقال الكامل'],
  ['Select a production service', 'اختر خدمة الإنتاج المطلوبة'],
  ['Production Theater Player', 'مشغّل العرض السينمائي'],
  ['Project Title', 'عنوان المشروع'],
  ['Production breakdown', 'تفاصيل الإنتاج']
];

const ATTR_REPLACEMENTS_AR = [
  ['aria-label="RASLAN MEDIA Home"', 'aria-label="رسلان ميديا الرئيسية"'],
  ['alt="RASLAN MEDIA emblem"', 'alt="شعار رسلان ميديا"'],
  ['alt="RASLAN MEDIA Official Logo"', 'alt="الشعار الرسمي لرسلان ميديا"'],
  ['alt="RASLAN MEDIA — Cinema Production"', 'alt="رسلان ميديا — للإنتاج السينمائي"'],
  ['aria-label="Primary Navigation"', 'aria-label="التنقل الرئيسي"'],
  ['aria-label="Mobile Navigation"', 'aria-label="قائمة التنقل"'],
  ['aria-label="Breadcrumb"', 'aria-label="مسار التنقل"'],
  ['aria-label="Open navigation menu"', 'aria-label="فتح قائمة التنقل"'],
  ['aria-label="Close navigation menu"', 'aria-label="إغلاق قائمة التنقل"'],
  ['aria-label="Close Preview"', 'aria-label="إغلاق المعاينة"'],
  ['aria-label="Scene navigation and timeline progress"', 'aria-label="التنقل بين المشاهد وشريط التقدم"'],
  ['aria-label="Jump to camera scene"', 'aria-label="الانتقال إلى مشهد الكاميرا"'],
  ['aria-label="Open menu while watching journey"', 'aria-label="فتح القائمة أثناء المشاهدة"'],
  ['aria-label="Filter projects by category"', 'aria-label="تصفية الأعمال حسب الفئة"'],
  ['aria-label="Filter articles by discipline"', 'aria-label="تصفية المقالات حسب الخدمة"'],
  [
    'aria-label="The Camera Journey — Longitudinal Scroll-Controlled Cinema Experience"',
    'aria-label="رحلة الكاميرا — تجربة سينمائية تفاعلية بالتمرير"'
  ],
  [
    'aria-label="Cinematic camera journey from camera awakening through studio production, color grading, and final commercial masterpiece"',
    'aria-label="رحلة الكاميرا السينمائية من تشغيل الكاميرا إلى التصوير والمونتاج والإعلان النهائي"'
  ],
  ['alt="RASLAN MEDIA film crew on production soundstage"', 'alt="فريق تصوير رسلان ميديا في موقع الإنتاج السينمائي"'],
  ['alt="Color grading finishing suite"', 'alt="غرفة المونتاج وتصحيح الألوان السينمائي"'],
  ['alt="Commercial product still frame"', 'alt="لقطة تصوير تجاري لمنتج فاخر"'],
  ['alt="Capital Link 4K Cinema Commercial"', 'alt="إعلان Capital Link للتطوير العقاري 4K"'],
  ['alt="Capital Link 4K Commercial"', 'alt="إعلان Capital Link للتطوير العقاري 4K"'],
  ['alt="Koshary Hend Cinema Commercial"', 'alt="إعلان مطعم كشري هند السينمائي"'],
  ['alt="Koshary Hend Commercial"', 'alt="إعلان مطعم كشري هند السينمائي"'],
  ['alt="Behind the scenes commercial production short"', 'alt="كواليس تصوير الإعلانات التجارية"'],
  ['alt="Commercial BTS Short"', 'alt="كواليس تصوير الإعلانات التجارية"'],
  ['alt="Noir Essence Sample Demo"', 'alt="نموذج إعلان منتج فاخر"'],
  ['alt="Soundstage Dolly Sample Demo"', 'alt="نموذج تصوير داخل الاستوديو"'],
  ['alt="Frame Composition Sample"', 'alt="نموذج تكوين الإطار السينمائي"'],
  ['alt="Cinematic Production Guide"', 'alt="دليل الإنتاج السينمائي"'],
  ['alt="Commercial Video Guide"', 'alt="دليل إنتاج الفيديو الإعلاني"'],
  ['alt="AI Video Production Guide"', 'alt="دليل إنتاج الفيديو بالذكاء الاصطناعي"'],
  ['alt="Brand Campaign Guide"', 'alt="دليل إنتاج الحملات المتكاملة"'],
  ['alt="Cinematic Production"', 'alt="الإنتاج السينمائي"'],
  ['alt="Commercial Video Production"', 'alt="إنتاج الفيديو الإعلاني"'],
  ['alt="Professional Video Editing"', 'alt="المونتاج الاحترافي"'],
  ['alt="AI Video Production"', 'alt="إنتاج الفيديو بالذكاء الاصطناعي"'],
  ['alt="Commercial Photography"', 'alt="التصوير التجاري"'],
  ['alt="Social Media Content Production"', 'alt="محتوى منصات التواصل"'],
  ['alt="Creative Direction"', 'alt="التوجيه الإبداعي"'],
  ['alt="Brand Campaign Production"', 'alt="إنتاج الحملات المتكاملة"'],
  ['placeholder="Your name"', 'placeholder="أدخل اسمك"'],
  ['placeholder="Brand / Organization name"', 'placeholder="اسم الشركة أو العلامة التجارية"'],
  [
    'placeholder="Share your goals, target platforms, timeline, and creative references..."',
    'placeholder="شاركنا أهداف المشروع، المنصات المستهدفة، الجدول الزمني، وأي مراجع بصرية..."'
  ],
  ['title="Production Theater Player"', 'title="مشغّل العرض السينمائي"'],
  ['title="Capital Link Real Estate 4K Cinema Commercial — RASLAN MEDIA"', 'title="إعلان Capital Link العقاري 4K — رسلان ميديا"'],
  ['title="Koshary Hend Cinema Commercial — RASLAN MEDIA"', 'title="إعلان كشري هند السينمائي — رسلان ميديا"'],
  ['title="Commercial BTS Short — RASLAN MEDIA"', 'title="كواليس تصوير الإعلانات — رسلان ميديا"']
];

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function lookupCopy(UI_COPY, STUDIO_CONFIG, copyPath) {
  if (copyPath === 'brand.name') return STUDIO_CONFIG.brandName.ar;
  if (copyPath === 'brand.tagline') return STUDIO_CONFIG.brandTagline.ar;
  const parts = copyPath.split('.');
  let current = UI_COPY;
  for (const part of parts) {
    if (current && typeof current === 'object' && part in current) {
      current = current[part];
    } else {
      return null;
    }
  }
  if (current && typeof current === 'object' && 'ar' in current) {
    return String(current.ar);
  }
  return null;
}

function stripEnPrefixLinks(html) {
  return html.replace(/href="\/en(\/[^"]*)"/g, (_, rest) => `href="${rest}"`);
}

function replaceTagInnerByAttr(html, attrRegexStr, newInnerText) {
  const re = new RegExp(`(<([a-zA-Z0-9-]+)[^>]*${attrRegexStr}[^>]*>)([\\s\\S]*?)(<\\/\\2>)`, 'g');
  return html.replace(re, (_, open, _tag, _oldInner, close) => `${open}${escapeHtml(newInnerText)}${close}`);
}

async function main() {
  const contentUrl = pathToFileURL(path.join(ROOT_DIR, 'src', 'data', 'content.ts')).href;
  const scenesUrl = pathToFileURL(path.join(ROOT_DIR, 'src', 'data', 'scenes.ts')).href;
  const articlesUrl = pathToFileURL(path.join(ROOT_DIR, 'src', 'data', 'articles.ts')).href;

  const { UI_COPY, STUDIO_CONFIG, SERVICES_LIST, PROCESS_STAGES, PORTFOLIO_ITEMS, PORTFOLIO_FILTERS, buildWhatsAppUrl } =
    await import(contentUrl);
  const { SCENE_CHAPTERS, CINEMATIC_OVERLAY_BEATS } = await import(scenesUrl);
  const { SERVICE_ARTICLES } = await import(articlesUrl);

  const genericWaAr = buildWhatsAppUrl('مرحباً رسلان ميديا، أود الاستفسار عن خدمات الإنتاج السينمائي والتجاري.');

  for (const [filename, meta] of Object.entries(PAGE_META_AR)) {
    const enPath = path.join(EN_DIR, filename);
    let html = fs.readFileSync(enPath, 'utf8');

    // 1. HTML root lang + dir
    html = html.replace('<html lang="en" dir="ltr">', '<html lang="ar" dir="rtl">');

    // 2. Head meta tags, canonical & hreflang (Arabic root primary)
    html = html.replace(/<title[^>]*>[\s\S]*?<\/title>/i, `<title>${escapeHtml(meta.title)}</title>`);
    html = html.replace(
      /<meta\s+name="description"[\s\S]*?content="[^"]*"\s*\/>/i,
      `<meta\n      name="description"\n      content="${escapeHtml(meta.description)}"\n    />`
    );
    html = html.replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/i,
      `<link rel="canonical" href="${meta.arCanonical}" />`
    );
    html = html.replace(
      /<link\s+rel="alternate"\s+hreflang="[^"]*"[\s\S]*?<link\s+rel="alternate"\s+hreflang="x-default"[^>]*\/>/i,
      `<link rel="alternate" hreflang="ar" href="${meta.arCanonical}" />\n    <link rel="alternate" hreflang="en" href="${meta.enCanonical}" />\n    <link rel="alternate" hreflang="x-default" href="${meta.arCanonical}" />`
    );

    const ogTwitterBlock = [
      '<meta property="og:type" content="website" />',
      '<meta property="og:site_name" content="رسلان ميديا" />',
      `<meta property="og:url" content="${meta.arCanonical}" />`,
      '<meta property="og:locale" content="ar_EG" />',
      '<meta property="og:locale:alternate" content="en_US" />',
      `<meta property="og:title" content="${escapeHtml(meta.ogTitle)}" />`,
      `<meta property="og:description" content="${escapeHtml(meta.ogDescription)}" />`,
      `<meta property="og:image" content="${meta.ogImage}" />`,
      '<meta name="twitter:card" content="summary_large_image" />',
      `<meta name="twitter:title" content="${escapeHtml(meta.twitterTitle)}" />`,
      `<meta name="twitter:description" content="${escapeHtml(meta.ogDescription)}" />`,
      `<meta name="twitter:image" content="${meta.ogImage}" />`
    ].join('\n    ');

    html = html.replace(
      /<meta property="og:type"[\s\S]*?<meta name="twitter:image"[^>]*\/>/i,
      ogTwitterBlock
    );

    const arSchemaScript = `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': meta.schemaGraph })}</script>`;
    html = html.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/i, arSchemaScript);

    // 3. Language switcher links MUST point to /en/ cleanly AFTER internal un-prefixing
    html = html.replace(
      /<a\s+id="lang-toggle"[\s\S]*?<\/a>/,
      `<a id="lang-toggle" data-switch-sentinel="1" hreflang="en" lang="en" class="lang-switcher" aria-label="Switch to English">\n            <span>EN</span>\n          </a>`
    );
    html = html.replace(
      /<a\s+id="mobile-lang-toggle"[\s\S]*?<\/a>/,
      `<a id="mobile-lang-toggle" data-switch-sentinel="2" hreflang="en" lang="en" class="lang-switcher" aria-label="Switch to English">\n          <span>EN</span>\n        </a>`
    );

    // 4. Strip /en/ prefixes back to root Arabic routes then restore exact /en/ switch hrefs
    html = stripEnPrefixLinks(html)
      .replace(`data-switch-sentinel="1"`, `href="${meta.enSwitchHref}"`)
      .replace(`data-switch-sentinel="2"`, `href="${meta.enSwitchHref}"`);

    // 5. Translate [data-i18n] nodes cleanly
    html = html.replace(
      /<([a-zA-Z0-9-]+)([^>]*\sdata-i18n="([^"]+)"[^>]*)>[\s\S]*?<\/\1>/g,
      (full, tag, attrs, key) => {
        const val = lookupCopy(UI_COPY, STUDIO_CONFIG, key);
        if (val === null) return full;
        return `<${tag}${attrs}>${escapeHtml(val)}</${tag}>`;
      }
    );

    // 6. Translate [data-en][data-ar] nodes cleanly
    html = html.replace(
      /<([a-zA-Z0-9-]+)([^>]*\sdata-ar="([^"]+)"[^>]*)>[\s\S]*?<\/\1>/g,
      (_full, tag, attrs, arVal) => `<${tag}${attrs}>${escapeHtml(arVal)}</${tag}>`
    );

    // 7. Skip link override to match exact page
    html = html.replace(
      /(<a class="skip-link"[^>]*>)[\s\S]*?(<\/a>)/,
      (_, open, close) => `${open}${escapeHtml(meta.skipLabel)}${close}`
    );

    // 8. Scene pills & HUD initial label
    html = html.replace(
      /<span([^>]*\sdata-scene-pill="(\d+)"[^>]*)>[\s\S]*?<\/span>/g,
      (full, attrs, idxStr) => {
        const ch = SCENE_CHAPTERS.find((c) => c.index === Number(idxStr));
        return ch ? `<span${attrs}>${escapeHtml(ch.label.ar)}</span>` : full;
      }
    );
    html = html.replace(
      /(<span id="hud-chapter-label">)[\s\S]*?(<\/span>)/,
      (_, open, close) => `${open}${escapeHtml(SCENE_CHAPTERS[0].label.ar)}${close}`
    );

    // 9. Video Journey Overlay Beats
    for (const beat of CINEMATIC_OVERLAY_BEATS) {
      const beatRe = new RegExp(`<article([^>]*data-beat-id="${beat.id}"[^>]*)>[\\s\\S]*?<\\/article>`, 'g');
      html = html.replace(beatRe, (block) => {
        let updated = block;
        updated = replaceTagInnerByAttr(updated, 'data-beat-field="kicker"', beat.kicker.ar);
        updated = replaceTagInnerByAttr(updated, 'data-beat-field="headline"', beat.headline.ar);
        updated = replaceTagInnerByAttr(updated, 'data-beat-field="subline"', beat.subline.ar);
        if (beat.ctaLabel) {
          updated = updated.replace(
            /(<a[^>]*data-beat-field="cta"[^>]*>\s*<span>)[\s\S]*?(<\/span>)/,
            (_, o, c) => `${o}${escapeHtml(beat.ctaLabel.ar)}${c}`
          );
        }
        return updated;
      });
    }

    // 10. Service Cards (index.html & services.html)
    for (const svc of SERVICES_LIST) {
      const svcRe = new RegExp(`<article([^>]*data-service-id="${svc.id}"[^>]*)>[\\s\\S]*?<\\/article>`, 'g');
      html = html.replace(svcRe, (block) => {
        let updated = block;
        updated = replaceTagInnerByAttr(updated, 'data-svc="subtitle"', svc.subtitle.ar);
        updated = replaceTagInnerByAttr(updated, 'data-svc="title"', svc.title.ar);
        updated = replaceTagInnerByAttr(updated, 'data-svc="desc"', svc.description.ar);
        updated = updated.replace(
          /(<ul[^>]*data-svc="tags"[^>]*>)[\s\S]*?(<\/ul>)/,
          (_, open, close) =>
            `${open}\n                ${svc.deliverables.ar.map((t) => `<li>${escapeHtml(t)}</li>`).join('\n                ')}\n              ${close}`
        );
        updated = updated.replace(
          /(href=")https:\/\/wa\.me\/201123300266\?text=[^"]*(")/g,
          `$1${buildWhatsAppUrl(`مرحباً رسلان ميديا، أود الاستفسار عن خدمة: ${svc.title.ar}`)}$2`
        );
        return updated;
      });
    }

    // 11. About Pillars & Process Stages
    UI_COPY.aboutSection.pillars.forEach((pillar, idx) => {
      html = replaceTagInnerByAttr(html, `data-pillar-title="${idx}"`, pillar.title.ar);
      html = replaceTagInnerByAttr(html, `data-pillar-detail="${idx}"`, pillar.detail.ar);
    });

    for (const stage of PROCESS_STAGES) {
      const procRe = new RegExp(`<article([^>]*data-process-id="${stage.id}"[^>]*)>[\\s\\S]*?<\\/article>`, 'g');
      html = html.replace(procRe, (block) => {
        let updated = block;
        updated = replaceTagInnerByAttr(updated, 'data-proc="title"', stage.title.ar);
        updated = replaceTagInnerByAttr(updated, 'data-proc="tagline"', stage.tagline.ar);
        updated = replaceTagInnerByAttr(updated, 'data-proc="desc"', stage.description.ar);
        return updated;
      });
    }

    // 12. Portfolio Filters, Work Cards & Featured YT Cards
    for (const filter of PORTFOLIO_FILTERS) {
      html = replaceTagInnerByAttr(html, `data-filter-id="${filter.id}"`, filter.label.ar);
    }

    for (const item of PORTFOLIO_ITEMS) {
      const workRe = new RegExp(`<article([^>]*data-work-id="${item.id}"[^>]*)>[\\s\\S]*?<\\/article>`, 'g');
      html = html.replace(workRe, (block) => {
        let updated = block;
        const badgeText = item.isSampleDemo
          ? UI_COPY.portfolioSection.sampleBadge.ar
          : UI_COPY.portfolioSection.clientBadge.ar;
        updated = replaceTagInnerByAttr(updated, 'data-work-badge', badgeText);
        updated = replaceTagInnerByAttr(updated, 'data-work-cat', item.categoryLabel.ar);
        updated = replaceTagInnerByAttr(updated, 'data-work-title', item.title.ar);
        updated = replaceTagInnerByAttr(updated, 'data-work-summary', item.summary.ar);
        return updated;
      });
    }

    // 13. Blog Cards (index.html & blog.html)
    for (const art of SERVICE_ARTICLES) {
      const blogRe = new RegExp(`<article([^>]*data-blog-slug="${art.slug}"[^>]*)>[\\s\\S]*?<\\/article>`, 'g');
      html = html.replace(blogRe, (block) => {
        let updated = block;
        updated = replaceTagInnerByAttr(updated, 'data-blog="badge"', art.badge.ar);
        updated = replaceTagInnerByAttr(updated, 'data-blog="read"', art.readTime.ar);
        updated = replaceTagInnerByAttr(updated, 'data-blog="title"', art.title.ar);
        updated = replaceTagInnerByAttr(updated, 'data-blog="excerpt"', art.lead.ar);
        return updated;
      });
    }

    // 14. Contact Form Options (<select id="contact-service">)
    for (const svc of SERVICES_LIST) {
      const optRe = new RegExp(`(<option[^>]*data-slug="${svc.slug}"[^>]*>)[\\s\\S]*?(<\\/option>)`, 'g');
      html = html.replace(optRe, (_, o, c) => `${o}${escapeHtml(svc.title.ar)}${c}`);
    }

    // 15. Generic WhatsApp CTA messages & Flagship work inquiry link
    html = html.replace(
      /href="https:\/\/wa\.me\/201123300266\?text=Hello[^"]*Capital%20Link[^"]*"/g,
      `href="${buildWhatsAppUrl('مرحباً رسلان ميديا، شاهدت إعلان Capital Link بدقة 4K وأود تنفيذ عمل سينمائي مشابه.')}"`
    );
    html = html.replace(/href="https:\/\/wa\.me\/201123300266\?text=Hello[^"]*"/g, `href="${genericWaAr}"`);

    // 16. Service detail badges, scene markers, attributes & remaining Chrome copy
    for (const [enBadge, arBadge] of Object.entries(SERVICE_BADGES_AR)) {
      html = html.replaceAll(enBadge, arBadge);
    }
    for (const [src, dst] of TEXT_REPLACEMENTS_AR) {
      html = html.replaceAll(`>${src}<`, `>${dst}<`);
    }
    for (const [enAttr, arAttr] of ATTR_REPLACEMENTS_AR) {
      html = html.replaceAll(enAttr, arAttr);
    }

    // Also localize remaining standalone generic Modal badge default
    html = html.replace('<span id="modal-work-badge" class="modal-badge">CLIENT PRODUCTION</span>', `<span id="modal-work-badge" class="modal-badge">${UI_COPY.portfolioSection.clientBadge.ar}</span>`);

    const outPath = path.join(ROOT_DIR, filename);
    fs.writeFileSync(outPath, html, 'utf8');
    console.log(`[OK] Generated ${filename} (primary ar)`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
