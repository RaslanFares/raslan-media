import '../styles/tokens.css';
import '../styles/intro.css';
import '../styles/base.css';
import '../styles/header.css';
import '../styles/sections.css';
import '../styles/pages.css';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { ContactSectionController } from '../components/ContactSection';
import { HeaderController } from '../components/Header';
import { I18nManager } from '../components/I18nManager';
import { mountIntroGate } from '../components/IntroGate';
import { PortfolioSectionController } from '../components/PortfolioSection';
import { trackAiReferral, trackArticleVisit } from '../utils/aiReferralTracker';

gsap.registerPlugin(ScrollTrigger);

function initSubpage(): void {
  trackAiReferral();
  const intro = mountIntroGate();
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let lenis: Lenis | null = null;
  let lenisTickerFn: ((time: number) => void) | null = null;

  if (!prefersReducedMotion) {
    lenis = new Lenis({
      lerp: 0.058,
      smoothWheel: true,
      wheelMultiplier: 0.52,
      touchMultiplier: 0.78
    });
    lenis.on('scroll', ScrollTrigger.update);
    lenisTickerFn = (time: number) => {
      lenis?.raf(time * 1000);
    };
    gsap.ticker.add(lenisTickerFn);
    gsap.ticker.lagSmoothing(0);
  }

  const i18n = new I18nManager();
  const header = new HeaderController();
  header.mount();

  const page = document.body.dataset.page || '';
  if (page === 'glossary') {
    trackArticleVisit({ slug: 'glossary', type: 'glossary' });
  }

  let portfolio: PortfolioSectionController | null = null;
  let contact: ContactSectionController | null = null;

  if (page === 'work') {
    portfolio = new PortfolioSectionController();
    portfolio.mount();
  }

  if (page === 'contact') {
    contact = new ContactSectionController();
    contact.mount();
  }

  if (page === 'blog') {
    const blogGrid = document.getElementById('blog-grid');
    const blogFilterBtns = Array.from(document.querySelectorAll<HTMLButtonElement>('#blog-filters .filter-btn'));
    const applyBlogFilter = (cat: string) => {
      const cards = Array.from(document.querySelectorAll<HTMLElement>('#blog-grid .blog-card'));
      cards.forEach((c) => {
        c.hidden = cat !== 'all' && c.dataset.blogCat !== cat;
      });
    };

    for (const btn of blogFilterBtns) {
      btn.addEventListener('click', () => {
        const cat = btn.dataset.blogFilter || 'all';
        blogFilterBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
        applyBlogFilter(cat);
      });
    }

    if (blogGrid) {
      const isEnPage = document.documentElement.lang === 'en' || window.location.pathname.startsWith('/en/');
      fetch('/api/data?scope=blog')
        .then((r) => (r.ok ? r.json() : null))
        .then((payload) => {
          const posts = Array.isArray(payload?.blog) ? payload.blog.filter((p: { type?: string }) => p.type !== 'landing') : [];
          if (!posts.length) return;
          for (const post of posts) {
            if (blogGrid.querySelector(`[data-blog-slug="${post.slug}"]`)) continue;
            const title = isEnPage ? (post.title_en || post.title) : post.title;
            const excerpt = isEnPage ? (post.excerpt_en || post.excerpt || '') : (post.excerpt || '');
            const href = isEnPage ? `/en/pages/blog/${post.slug}` : `/pages/blog/${post.slug}`;
            const thumb = (post.image && post.image.startsWith('http') ? post.image : '/assets/stills/still-camera.webp');
            const card = document.createElement('article');
            card.className = 'blog-card';
            card.dataset.blogCat = 'production';
            card.dataset.blogSlug = post.slug;
            card.innerHTML = `
              <div class="blog-card__thumb"><img src="${thumb}" alt="${title}" width="1440" height="810" loading="lazy" decoding="async" /></div>
              <div class="blog-card__body">
                <div class="blog-card__meta"><span>${post.category || (isEnPage ? 'Production Guide' : 'مقال إنتاج')}</span><span>${post.date || ''}</span></div>
                <h2 class="blog-card__title"></h2>
                <p class="blog-card__excerpt"></p>
                <a href="${href}" class="btn-prism work-action">${isEnPage ? 'Read Full Guide' : 'اقرأ المقال الكامل'}</a>
              </div>`;
            const h2 = card.querySelector('.blog-card__title');
            const p = card.querySelector('.blog-card__excerpt');
            const img = card.querySelector('img');
            if (h2) h2.textContent = title;
            if (p) p.textContent = excerpt;
            if (img) img.alt = title;
            blogGrid.appendChild(card);
          }
          const activeBtn = blogFilterBtns.find((b) => b.classList.contains('is-active'));
          if (activeBtn) applyBlogFilter(activeBtn.dataset.blogFilter || 'all');
        })
        .catch(() => undefined);
    }
  }

  const syncLanguage = (lang: 'en' | 'ar') => {
    portfolio?.setLanguage(lang);
    contact?.setLanguage(lang);
    ScrollTrigger.refresh();
  };

  i18n.onChange(syncLanguage);
  i18n.setLanguage(i18n.current);
  i18n.bindLanguageLinks();

  if (!prefersReducedMotion) {
    gsap.utils
      .toArray<HTMLElement>('.service-detail-card, .work-card, .blog-card, .process-stage, .pillar-item')
      .forEach((el) => {
        gsap.from(el, {
          y: 22,
          opacity: 0,
          duration: 0.65,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            once: true
          }
        });
      });
  }

  window.addEventListener('beforeunload', () => {
    if (lenisTickerFn) gsap.ticker.remove(lenisTickerFn);
    lenis?.destroy();
    intro.destroy();
    header.destroy();
    portfolio?.destroy();
    ScrollTrigger.getAll().forEach((st) => st.kill());
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initSubpage);
} else {
  initSubpage();
}
