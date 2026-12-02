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

const PAGE_META_AR = {
  'index.html': {
    title: 'رسلان ميديا — للإنتاج السينمائي | رحلة الكاميرا',
    description:
      'رسلان ميديا استوديو إنتاج سينمائي إبداعي يحوّل الأفكار إلى أعمال سينمائية، إعلانات تجارية 4K، تصوير احترافي، إنتاج بالذكاء الاصطناعي، وحملات متكاملة.',
    ogTitle: 'رسلان ميديا — للإنتاج السينمائي | رحلة الكاميرا',
    ogDescription: 'من الإطار الأول إلى التحفة النهائية — استوديو إنتاج سينمائي وتجاري متكامل.',
    twitterTitle: 'رسلان ميديا — رحلة الكاميرا للإنتاج السينمائي',
    enCanonical: 'https://raslanmedia.raslans.net/en/',
    arCanonical: 'https://raslanmedia.raslans.net/',
    enSwitchHref: '/en/',
    skipLabel: 'الانتقال إلى الخدمات'
  },
  'about.html': {
    title: 'من نحن | رسلان ميديا — للإنتاج السينمائي',
    description:
      'تعرّف على رسلان ميديا — استوديو إنتاج سينمائي متخصص في تحويل الأفكار إلى أفلام سينمائية، إعلانات تجارية مؤثرة، ومونتاج وتصحيح ألوان احترافي.',
    enCanonical: 'https://raslanmedia.raslans.net/en/about.html',
    arCanonical: 'https://raslanmedia.raslans.net/about.html',
    enSwitchHref: '/en/about.html',
    skipLabel: 'الانتقال إلى المحتوى'
  },
  'services.html': {
    title: 'خدماتنا | رسلان ميديا — للإنتاج السينمائي',
    description:
      'استكشف خدماتنا الثماني المتكاملة في رسلان ميديا: الإنتاج السينمائي، إنتاج الفيديو الإعلاني، المونتاج الاحترافي، الإنتاج بالذكاء الاصطناعي، التصوير التجاري، محتوى التواصل، التوجيه الإبداعي، والحملات المتكاملة.',
    enCanonical: 'https://raslanmedia.raslans.net/en/services.html',
    arCanonical: 'https://raslanmedia.raslans.net/services.html',
    enSwitchHref: '/en/services.html',
    skipLabel: 'الانتقال إلى الخدمات'
  },
  'work.html': {
    title: 'سابقة أعمالنا | رسلان ميديا — للإنتاج السينمائي',
    description:
      'شاهد الإنتاجات التجارية الفعلية لاستوديو رسلان ميديا بما في ذلك إعلان شركة Capital Link العقاري 4K، إعلان كشري هند السينمائي، وكواليس التصوير.',
    enCanonical: 'https://raslanmedia.raslans.net/en/work.html',
    arCanonical: 'https://raslanmedia.raslans.net/work.html',
    enSwitchHref: '/en/work.html',
    skipLabel: 'الانتقال إلى الأعمال'
  },
  'blog.html': {
    title: 'المدونة وأدلة الخدمات | رسلان ميديا — للإنتاج السينمائي',
    description:
      'ثمانية مقالات وأدلة شاملة من رسلان ميديا تغطي الإنتاج السينمائي، الإعلانات التجارية، المونتاج، الذكاء الاصطناعي، التصوير التجاري، محتوى السوشيال ميديا، التوجيه الإبداعي، والحملات المتكاملة.',
    enCanonical: 'https://raslanmedia.raslans.net/en/blog.html',
    arCanonical: 'https://raslanmedia.raslans.net/blog.html',
    enSwitchHref: '/en/blog.html',
    skipLabel: 'الانتقال إلى المقالات'
  },
  'contact.html': {
    title: 'تواصل معنا | رسلان ميديا — للإنتاج السينمائي',
    description:
      'هل لديك قصة تستحق أن تُروى؟ تواصل مع فريق رسلان ميديا عبر واتساب أو البريد الإلكتروني أو أعدّ ملخص مشروعك الإنتاجي الآن.',
    enCanonical: 'https://raslanmedia.raslans.net/en/contact.html',
    arCanonical: 'https://raslanmedia.raslans.net/contact.html',
    enSwitchHref: '/en/contact.html',
    skipLabel: 'الانتقال إلى نموذج التواصل'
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

    if (filename === 'index.html') {
      html = html
        .replace(
          /<meta property="og:url" content="[^"]*" \/>(?:\s*<meta property="og:locale" content="[^"]*" \/>)?/,
          `<meta property="og:url" content="${meta.arCanonical}" />\n    <meta property="og:locale" content="ar_EG" />`
        )
        .replace(
          /<meta property="og:title" content="[^"]*" \/>/,
          `<meta property="og:title" content="${escapeHtml(meta.ogTitle)}" />`
        )
        .replace(
          /<meta\s+property="og:description"[\s\S]*?content="[^"]*"\s*\/>/,
          `<meta\n      property="og:description"\n      content="${escapeHtml(meta.ogDescription)}"\n    />`
        )
        .replace(
          /<meta name="twitter:title" content="[^"]*" \/>/,
          `<meta name="twitter:title" content="${escapeHtml(meta.twitterTitle)}" />`
        )
        .replace(
          /"url": "https:\/\/raslanmedia\.raslans\.net\/en\/",\s*"inLanguage": "en",/,
          `"url": "https://raslanmedia.raslans.net/",\n        "inLanguage": "ar",`
        );
    }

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
