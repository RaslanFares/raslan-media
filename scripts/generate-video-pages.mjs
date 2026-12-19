#!/usr/bin/env node
/**
 * Generates dedicated bilingual SEO Video Watch Pages under `videos/*.html` and `en/videos/*.html`.
 * Every watch page hosts ONE primary prominent video above the fold with complete VideoObject JSON-LD
 * so Google Search Console indexes each portfolio & studio film cleanly as a valid watch page.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE_URL, SOCIAL_LINKS } from '../lib/seo/config.mjs';
import { WATCH_VIDEOS } from '../lib/seo/videos-catalog.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function renderWatchPage(video, lang) {
  const isAr = lang === 'ar';
  const dir = isAr ? 'rtl' : 'ltr';
  const route = (p) => (isAr ? p : `/en${p === '/' ? '/' : p}`);
  const arUrl = `${SITE_URL}/videos/${video.slug}.html`;
  const enUrl = `${SITE_URL}/en/videos/${video.slug}.html`;
  const canonicalUrl = isAr ? arUrl : enUrl;
  const altSwitchHref = isAr ? `/en/videos/${video.slug}.html` : `/videos/${video.slug}.html`;

  const title = video.title[lang];
  const description = video.description[lang];
  const brandName = isAr ? 'رسلان ميديا' : 'RASLAN MEDIA';
  const brandTagline = isAr ? 'للإنتاج السينمائي' : 'CINEMA PRODUCTION';

  const videoObjectSchema = {
    '@type': 'VideoObject',
    '@id': `${canonicalUrl}#video`,
    name: title,
    description,
    thumbnailUrl: [video.thumbnailUrl],
    uploadDate: video.uploadDate,
    duration: video.durationIso,
    inLanguage: lang,
    publisher: {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: brandName,
      url: isAr ? `${SITE_URL}/` : `${SITE_URL}/en/`,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/assets/brand/logo-mark.webp`
      },
      sameAs: SOCIAL_LINKS
    },
    ...(video.youtubeId
      ? {
          embedUrl: `https://www.youtube.com/embed/${video.youtubeId}`,
          contentUrl: video.youtubeWatchUrl
        }
      : {
          contentUrl: video.contentUrl
        })
  };

  const breadcrumbSchema = {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: isAr ? 'الرئيسية' : 'Home', item: isAr ? `${SITE_URL}/` : `${SITE_URL}/en/` },
      { '@type': 'ListItem', position: 2, name: isAr ? 'سابقة أعمالنا' : 'Our Work', item: `${SITE_URL}${route('/work.html')}` },
      { '@type': 'ListItem', position: 3, name: video.shortTitle[lang] }
    ]
  };

  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [videoObjectSchema, breadcrumbSchema]
  };

  const playerMarkup = video.youtubeId
    ? `<iframe
              src="${escapeHtml(video.embedUrl)}"
              title="${escapeHtml(title)}"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerpolicy="strict-origin-when-cross-origin"
              allowfullscreen
            ></iframe>`
    : `<video
              class="watch-native-video"
              controls
              playsinline
              preload="metadata"
              poster="/assets/cinematic/poster.webp"
              width="1920"
              height="1080"
            >
              <source src="/assets/cinematic/original.mp4" type="video/mp4" />
            </video>`;

  const relatedLinksHtml = WATCH_VIDEOS.filter((v) => v.slug !== video.slug)
    .map(
      (v) => `
                <li>
                  <a href="${route(`/videos/${v.slug}.html`)}">${escapeHtml(v.shortTitle[lang])} (${escapeHtml(v.aspectLabel)})</a>
                </li>`
    )
    .join('');

  const highlightsHtml = video.highlights[lang]
    .map((h) => `<li>${escapeHtml(h)}</li>`)
    .join('\n                ');

  const specsHtml = video.specs[lang]
    .map((s) => `<li>${escapeHtml(s)}</li>`)
    .join('\n                ');

  const waHref = `https://wa.me/201123300266?text=${encodeURIComponent(
    isAr
      ? `مرحباً رسلان ميديا، شاهدت فيديو "${video.shortTitle.ar}" وأود تنفيذ عمل مشابه.`
      : `Hello RASLAN MEDIA, I watched "${video.shortTitle.en}" and would like to discuss a similar production.`
  )}`;

  return `<!doctype html>
<html lang="${lang}" dir="${dir}">
  <head>
    <!-- Google Tag Manager & GA4 -->
    <script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-PRP9WTVN');</script>
    <script async src="https://www.googletagmanager.com/gtag/js?id=G-2QBM58YRV2"></script>
    <script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-2QBM58YRV2');</script>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <script>
      (function () {
        function needsIntro() {
          try {
            if (/[?&]intro=1(?:&|$)/.test(location.search)) return true;
            return (
              localStorage.getItem('raslan_intro_done') !== '1' &&
              sessionStorage.getItem('raslan_intro_done') !== '1'
            );
          } catch {
            return true;
          }
        }
        if (needsIntro()) {
          document.documentElement.classList.add('intro-pending');
        }
        window.addEventListener('pageshow', function () {
          if (!needsIntro()) {
            document.documentElement.classList.remove('intro-pending', 'intro-revealing');
          }
        });
      })();
    </script>
    <title>${escapeHtml(title)}</title>
    <meta name="description" content="${escapeHtml(description)}" />
    <link rel="canonical" href="${canonicalUrl}" />
    <link rel="alternate" hreflang="ar" href="${arUrl}" />
    <link rel="alternate" hreflang="en" href="${enUrl}" />
    <link rel="alternate" hreflang="x-default" href="${arUrl}" />
    <meta property="og:type" content="video.other" />
    <meta property="og:site_name" content="${escapeHtml(brandName)}" />
    <meta property="og:locale" content="${isAr ? 'ar_EG' : 'en_US'}" />
    <meta property="og:locale:alternate" content="${isAr ? 'en_US' : 'ar_EG'}" />
    <meta property="og:url" content="${canonicalUrl}" />
    <meta property="og:title" content="${escapeHtml(title)}" />
    <meta property="og:description" content="${escapeHtml(description)}" />
    <meta property="og:image" content="${escapeHtml(video.thumbnailUrl)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(title)}" />
    <meta name="twitter:description" content="${escapeHtml(description)}" />
    <meta name="twitter:image" content="${escapeHtml(video.thumbnailUrl)}" />
    <link rel="icon" type="image/png" sizes="32x32" href="/assets/brand/favicon-32.png" />
    <link rel="apple-touch-icon" sizes="180x180" href="/assets/brand/apple-touch-icon.png" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cairo:wght@600;700;800&family=Dancing+Script:wght@600;700&family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Outfit:wght@500;600;700;800&family=Playpen+Sans+Arabic:wght@500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" media="print" onload="this.media=&#39;all&#39;" data-font-async />
    <noscript><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cairo:wght@600;700;800&family=Dancing+Script:wght@600;700&family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Outfit:wght@500;600;700;800&family=Playpen+Sans+Arabic:wght@500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" /></noscript>
    <script type="application/ld+json">${JSON.stringify(schemaGraph)}</script>
  </head>
  <body data-page="watch" data-video-slug="${video.slug}">
    <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-PRP9WTVN" height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
    <a class="skip-link" href="#watch-main">${isAr ? 'الانتقال إلى الفيديو' : 'Skip to Video Player'}</a>

    <header id="site-header" class="site-header is-scrolled">
      <div class="container header-inner">
        <a href="${route('/')}" class="brand-link" aria-label="${escapeHtml(brandName)}">
          <img src="/assets/brand/logo-mark-160.webp" alt="${escapeHtml(brandName)}" class="brand-mark" width="160" height="105" />
          <span class="brand-wordmark">
            <span class="brand-title" data-i18n="brand.name">${escapeHtml(brandName)}</span>
            <span class="brand-sub" data-i18n="brand.tagline">${escapeHtml(brandTagline)}</span>
          </span>
        </a>
        <nav class="primary-nav" aria-label="${isAr ? 'التنقل الرئيسي' : 'Primary Navigation'}">
          <a href="${route('/')}" class="nav-link" data-nav="home" data-i18n="nav.home">${isAr ? 'الرئيسية' : 'Home'}</a>
          <a href="${route('/about.html')}" class="nav-link" data-nav="about" data-i18n="nav.about">${isAr ? 'من نحن' : 'About'}</a>
          <a href="${route('/services.html')}" class="nav-link" data-nav="services" data-i18n="nav.services">${isAr ? 'خدماتنا' : 'Services'}</a>
          <a href="${route('/work.html')}" class="nav-link is-active" data-nav="work" data-i18n="nav.work">${isAr ? 'سابقة أعمالنا' : 'Our Work'}</a>
          <a href="${route('/blog.html')}" class="nav-link" data-nav="blog" data-i18n="nav.blog">${isAr ? 'المدونة' : 'Blog'}</a>
          <a href="${route('/contact.html')}" class="nav-link" data-nav="contact" data-i18n="nav.contact">${isAr ? 'تواصل معنا' : 'Contact'}</a>
        </nav>
        <div class="header-actions">
          <a id="lang-toggle" href="${altSwitchHref}" hreflang="${isAr ? 'en' : 'ar'}" lang="${isAr ? 'en' : 'ar'}" class="lang-switcher" aria-label="${isAr ? 'Switch to English' : 'النسخة العربية'}">
            <span>${isAr ? 'EN' : 'عربي'}</span>
          </a>
          <a href="${route('/contact.html')}" class="btn-prism header-cta"><span data-i18n="nav.letsTalk">${isAr ? 'لنتحدث' : "Let's Talk"}</span></a>
          <button id="menu-toggle" type="button" class="menu-toggle" aria-expanded="false" aria-controls="mobile-drawer" aria-label="${isAr ? 'فتح قائمة التنقل' : 'Open navigation menu'}">
            <span class="menu-bars" aria-hidden="true"><span></span><span></span><span></span></span>
          </button>
        </div>
      </div>
    </header>

    <aside id="mobile-drawer" class="mobile-drawer" aria-hidden="true">
      <button id="menu-close" type="button" class="mobile-drawer-close" aria-label="${isAr ? 'إغلاق قائمة التنقل' : 'Close navigation menu'}">&times;</button>
      <nav class="mobile-nav-list" aria-label="${isAr ? 'قائمة التنقل' : 'Mobile Navigation'}">
        <a href="${route('/')}" class="mobile-nav-link" data-i18n="nav.home">${isAr ? 'الرئيسية' : 'Home'}</a>
        <a href="${route('/about.html')}" class="mobile-nav-link" data-i18n="nav.about">${isAr ? 'من نحن' : 'About'}</a>
        <a href="${route('/services.html')}" class="mobile-nav-link" data-i18n="nav.services">${isAr ? 'خدماتنا' : 'Services'}</a>
        <a href="${route('/work.html')}" class="mobile-nav-link" data-i18n="nav.work">${isAr ? 'سابقة أعمالنا' : 'Our Work'}</a>
        <a href="${route('/blog.html')}" class="mobile-nav-link" data-i18n="nav.blog">${isAr ? 'المدونة' : 'Blog'}</a>
        <a href="${route('/contact.html')}" class="mobile-nav-link" data-i18n="nav.contact">${isAr ? 'تواصل معنا' : 'Contact'}</a>
      </nav>
      <div class="mobile-drawer-footer">
        <a id="mobile-lang-toggle" href="${altSwitchHref}" hreflang="${isAr ? 'en' : 'ar'}" lang="${isAr ? 'en' : 'ar'}" class="lang-switcher"><span>${isAr ? 'EN' : 'عربي'}</span></a>
        <a href="${route('/contact.html')}" class="btn-prism mobile-drawer-cta"><span data-i18n="nav.letsTalk">${isAr ? 'لنتحدث' : "Let's Talk"}</span></a>
      </div>
    </aside>

    <main id="watch-main">
      <section class="watch-hero">
        <div class="container">
          <nav class="breadcrumbs" aria-label="${isAr ? 'مسار التنقل' : 'Breadcrumb'}">
            <a href="${route('/')}">${isAr ? 'الرئيسية' : 'Home'}</a>
            <span aria-hidden="true">/</span>
            <a href="${route('/work.html')}">${isAr ? 'سابقة أعمالنا' : 'Our Work'}</a>
            <span aria-hidden="true">/</span>
            <span>${escapeHtml(video.shortTitle[lang])}</span>
          </nav>

          <div class="watch-player-frame${video.isShort ? ' watch-player-frame--short' : ''}">
            ${playerMarkup}
          </div>

          <header class="watch-header">
            <span class="badge-inline work-badge work-badge--client">${escapeHtml(video.badge[lang])}</span>
            <h1 class="article-hero__title">${escapeHtml(video.shortTitle[lang])}</h1>
            <p class="article-hero__lead">${escapeHtml(description)}</p>
            <div class="watch-meta-row">
              <span>${escapeHtml(video.aspectLabel)}</span>
              <span>${escapeHtml(isAr ? `المدة: ${video.durationSeconds} ثانية` : `Duration: ${video.durationSeconds}s`)}</span>
              <span>${escapeHtml(brandName)}</span>
            </div>
            <div class="btn-row">
              <a href="${waHref}" target="_blank" rel="noopener noreferrer" class="btn-whatsapp">${isAr ? 'اطلب عملاً مشابهاً عبر واتساب' : 'Request Similar Production on WhatsApp'}</a>
              ${
                video.youtubeWatchUrl
                  ? `<a href="${escapeHtml(video.youtubeWatchUrl)}" target="_blank" rel="noopener noreferrer" class="btn-ghost">${isAr ? 'المشاهدة على يوتيوب' : 'Watch on YouTube'}</a>`
                  : ''
              }
              <a href="${route('/work.html')}" class="btn-ghost">${isAr ? 'كل سابقة الأعمال' : 'All Portfolio Work'}</a>
            </div>
          </header>
        </div>
      </section>

      <section class="studio-section">
        <div class="container watch-details-grid">
          <article class="watch-panel">
            <h2>${isAr ? 'أبرز تفاصيل التنفيذ والإخراج السينمائي' : 'Production Highlights & Creative Breakdown'}</h2>
            <ul class="watch-highlights">
              ${highlightsHtml}
            </ul>
            <div class="btn-row btn-row--spaced">
              <a href="${video.relatedServiceUrl[lang]}" class="btn-prism">${isAr ? 'اقرأ دليل الخدمة المرتبطة' : 'Read Related Service Guide'}</a>
              <a href="${route('/contact.html')}" class="btn-ghost">${isAr ? 'احجز استشارة إنتاج' : 'Book Production Consultation'}</a>
            </div>
          </article>

          <aside class="watch-panel">
            <h3>${isAr ? 'المواصفات التقنية' : 'Technical Specifications'}</h3>
            <ul class="watch-highlights">
              ${specsHtml}
            </ul>
            <h3>${isAr ? 'فيديوهات أخرى من رسلان ميديا' : 'More Videos by RASLAN MEDIA'}</h3>
            <ul class="watch-highlights">
              ${relatedLinksHtml}
            </ul>
          </aside>
        </div>
      </section>
    </main>

    <footer class="site-footer">
      <div class="container">
        <div class="footer-bottom">
          <p class="footer-copy" data-i18n="footer.rights">${isAr ? '© 2026 رسلان ميديا — للإنتاج السينمائي. جميع الحقوق محفوظة.' : '© 2026 RASLAN MEDIA — Cinema Production. All rights reserved.'}</p>
          <ul class="footer-social" aria-label="Social media">
            <li><a href="https://www.instagram.com/raslan_media_production" target="_blank" rel="noopener noreferrer me" aria-label="Instagram" title="Instagram"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/></svg></a></li>
            <li><a href="https://www.facebook.com/raslanmedia/" target="_blank" rel="noopener noreferrer me" aria-label="Facebook" title="Facebook"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg></a></li>
            <li><a href="https://x.com/Raslan_media" target="_blank" rel="noopener noreferrer me" aria-label="X" title="X"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M4 4l11.733 16H20L8.267 4z"/><path d="M4 20l6.768-6.768M13.228 10.772L20 4"/></svg></a></li>
            <li><a href="https://www.pinterest.com/mediaraslan/" target="_blank" rel="noopener noreferrer me" aria-label="Pinterest" title="Pinterest"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9"/><path d="M8 20l4-9"/><path d="M10.7 14c.437 1.263 1.43 2 2.55 2 2.071 0 3.75-1.554 3.75-4a5 5 0 1 0-9.7 1.7"/></svg></a></li>
          </ul>
          <a href="${route('/work.html')}" class="btn-prism btn-compact">${isAr ? 'العودة إلى سابقة أعمالنا' : 'Back to Our Work'}</a>
        </div>
      </div>
    </footer>

    <script type="module" src="/src/pages/subpage.ts"></script>
  </body>
</html>
`;
}

function main() {
  const arDir = path.join(ROOT_DIR, 'videos');
  const enDir = path.join(ROOT_DIR, 'en', 'videos');
  fs.mkdirSync(arDir, { recursive: true });
  fs.mkdirSync(enDir, { recursive: true });

  for (const video of WATCH_VIDEOS) {
    const arFile = path.join(arDir, `${video.slug}.html`);
    const enFile = path.join(enDir, `${video.slug}.html`);
    fs.writeFileSync(arFile, renderWatchPage(video, 'ar'), 'utf8');
    fs.writeFileSync(enFile, renderWatchPage(video, 'en'), 'utf8');
    console.log(`[OK] Generated videos/${video.slug}.html & en/videos/${video.slug}.html`);
  }
}

main();
