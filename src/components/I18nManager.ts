import {
  PORTFOLIO_FILTERS,
  PORTFOLIO_ITEMS,
  PROCESS_STAGES,
  SERVICES_LIST,
  STUDIO_CONFIG,
  UI_COPY,
  buildWhatsAppUrl
} from '../data/content';
import { SERVICE_ARTICLES } from '../data/articles';
import { SCENE_CHAPTERS } from '../data/scenes';
import type { Language } from '../types/cinematic';

function lookupCopy(path: string, lang: Language): string | null {
  if (path === 'brand.name') return STUDIO_CONFIG.brandName[lang];
  if (path === 'brand.tagline') return STUDIO_CONFIG.brandTagline[lang];

  const parts = path.split('.');
  let current: unknown = UI_COPY;
  for (const part of parts) {
    if (current && typeof current === 'object' && part in current) {
      current = (current as Record<string, unknown>)[part];
    } else {
      return null;
    }
  }
  if (current && typeof current === 'object' && lang in current) {
    return String((current as Record<string, string>)[lang]);
  }
  return null;
}

export function detectPageLanguage(): Language {
  const path = window.location.pathname || '/';
  if (path === '/en' || path.startsWith('/en/')) return 'en';
  return document.documentElement.lang === 'en' ? 'en' : 'ar';
}

export function getAlternateLanguageUrl(targetLang: Language, pathname = window.location.pathname): string {
  const cleanPath = pathname.startsWith('/') ? pathname : `/${pathname}`;
  const isCurrentlyEn = cleanPath === '/en' || cleanPath.startsWith('/en/');

  let nextPath: string;
  if (targetLang === 'en') {
    if (isCurrentlyEn) {
      nextPath = cleanPath === '/en' ? '/en/' : cleanPath;
    } else if (cleanPath === '/' || cleanPath === '/index.html') {
      nextPath = '/en/';
    } else {
      nextPath = `/en${cleanPath}`;
    }
  } else {
    if (!isCurrentlyEn) {
      nextPath = cleanPath;
    } else if (cleanPath === '/en' || cleanPath === '/en/' || cleanPath === '/en/index.html') {
      nextPath = '/';
    } else {
      nextPath = cleanPath.replace(/^\/en/, '') || '/';
    }
  }

  return `${nextPath}${window.location.search}${window.location.hash}`;
}

export class I18nManager {
  private language: Language = 'en';
  private readonly listeners = new Set<(lang: Language) => void>();

  constructor() {
    this.language = detectPageLanguage();
  }

  public get current(): Language {
    return this.language;
  }

  public onChange(cb: (lang: Language) => void): () => void {
    this.listeners.add(cb);
    return () => this.listeners.delete(cb);
  }

  /** Navigates to the counterpart dedicated EN or AR static HTML route. */
  public switchRoute(targetLang?: Language): void {
    const next = targetLang ?? (this.language === 'en' ? 'ar' : 'en');
    window.location.assign(getAlternateLanguageUrl(next));
  }

  public bindLanguageLinks(): void {
    const targetLang: Language = this.language === 'en' ? 'ar' : 'en';
    const targetUrl = getAlternateLanguageUrl(targetLang);

    for (const id of ['lang-toggle', 'mobile-lang-toggle']) {
      const el = document.getElementById(id);
      if (!el) continue;
      if (el instanceof HTMLAnchorElement) {
        el.href = targetUrl;
      } else {
        el.addEventListener('click', (e) => {
          e.preventDefault();
          this.switchRoute(targetLang);
        });
      }
    }
  }

  public setLanguage(lang: Language): Language {
    this.language = lang;

    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

    this.applyDomTranslations();
    for (const cb of this.listeners) {
      cb(lang);
    }
    return lang;
  }

  public applyDomTranslations(): void {
    const lang = this.language;
    const isRoutePreRendered = detectPageLanguage() === lang;

    if (!isRoutePreRendered) {
      const pageType = document.body.dataset.page || 'home';
      if (pageType === 'home') {
        document.title = UI_COPY.meta.title[lang];
        const descMeta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
        if (descMeta) descMeta.content = UI_COPY.meta.description[lang];
      }
    }

    // Generic data-i18n nodes
    document.querySelectorAll<HTMLElement>('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (!key) return;
      const value = lookupCopy(key, lang);
      if (value !== null) {
        el.textContent = value;
      }
    });

    // Inline data-en / data-ar nodes for subpage headlines & labels
    document.querySelectorAll<HTMLElement>('[data-en][data-ar]').forEach((el) => {
      const text = lang === 'ar' ? el.dataset.ar : el.dataset.en;
      if (text !== undefined) {
        el.textContent = text;
      }
    });

    // Scene pill names
    document.querySelectorAll<HTMLElement>('[data-scene-pill]').forEach((el) => {
      const idx = Number(el.dataset.scenePill);
      const chapter = SCENE_CHAPTERS.find((c) => c.index === idx);
      if (chapter) el.textContent = chapter.label[lang];
    });

    // Service cards (Services page & Gateway)
    SERVICES_LIST.forEach((service) => {
      const card = document.querySelector<HTMLElement>(`[data-service-id="${service.id}"]`);
      if (!card) return;
      const subEl = card.querySelector<HTMLElement>('[data-svc="subtitle"]');
      const titleEl = card.querySelector<HTMLElement>('[data-svc="title"]');
      const descEl = card.querySelector<HTMLElement>('[data-svc="desc"]');
      const tagsEl = card.querySelector<HTMLElement>('[data-svc="tags"]');
      const waEl = card.querySelector<HTMLAnchorElement>('[data-svc-wa]');
      if (subEl) subEl.textContent = service.subtitle[lang];
      if (titleEl) titleEl.textContent = service.title[lang];
      if (descEl) descEl.textContent = service.description[lang];
      if (tagsEl) {
        tagsEl.innerHTML = '';
        for (const tag of service.deliverables[lang]) {
          const li = document.createElement('li');
          li.textContent = tag;
          tagsEl.appendChild(li);
        }
      }
      if (waEl) {
        const msg =
          lang === 'ar'
            ? `مرحباً رسلان ميديا، أود الاستفسار عن خدمة: ${service.title.ar}`
            : `Hello RASLAN MEDIA, I would like to inquire about ${service.title.en}.`;
        waEl.href = buildWhatsAppUrl(msg);
      }
    });

    // About pillars
    UI_COPY.aboutSection.pillars.forEach((pillar, idx) => {
      const titleEl = document.querySelector<HTMLElement>(`[data-pillar-title="${idx}"]`);
      const detailEl = document.querySelector<HTMLElement>(`[data-pillar-detail="${idx}"]`);
      if (titleEl) titleEl.textContent = pillar.title[lang];
      if (detailEl) detailEl.textContent = pillar.detail[lang];
    });

    // Portfolio filters & cards
    PORTFOLIO_FILTERS.forEach((filter) => {
      const btn = document.querySelector<HTMLElement>(`[data-filter-id="${filter.id}"]`);
      if (btn) btn.textContent = filter.label[lang];
    });

    PORTFOLIO_ITEMS.forEach((item) => {
      const card = document.querySelector<HTMLElement>(`[data-work-id="${item.id}"]`);
      if (!card) return;
      const badgeEl = card.querySelector<HTMLElement>('[data-work-badge]');
      const catEl = card.querySelector<HTMLElement>('[data-work-cat]');
      const titleEl = card.querySelector<HTMLElement>('[data-work-title]');
      const summaryEl = card.querySelector<HTMLElement>('[data-work-summary]');
      if (badgeEl) {
        badgeEl.textContent = item.isSampleDemo
          ? UI_COPY.portfolioSection.sampleBadge[lang]
          : UI_COPY.portfolioSection.clientBadge[lang];
      }
      if (catEl) catEl.textContent = item.categoryLabel[lang];
      if (titleEl) titleEl.textContent = item.title[lang];
      if (summaryEl) summaryEl.textContent = item.summary[lang];
    });

    // Blog Hub article cards
    SERVICE_ARTICLES.forEach((art) => {
      const card = document.querySelector<HTMLElement>(`[data-blog-slug="${art.slug}"]`);
      if (!card) return;
      const badgeEl = card.querySelector<HTMLElement>('[data-blog="badge"]');
      const readEl = card.querySelector<HTMLElement>('[data-blog="read"]');
      const titleEl = card.querySelector<HTMLElement>('[data-blog="title"]');
      const excerptEl = card.querySelector<HTMLElement>('[data-blog="excerpt"]');
      if (badgeEl) badgeEl.textContent = art.badge[lang];
      if (readEl) readEl.textContent = art.readTime[lang];
      if (titleEl) titleEl.textContent = art.title[lang];
      if (excerptEl) excerptEl.textContent = art.lead[lang];
    });

    // Process stages
    PROCESS_STAGES.forEach((stage) => {
      const el = document.querySelector<HTMLElement>(`[data-process-id="${stage.id}"]`);
      if (!el) return;
      const titleEl = el.querySelector<HTMLElement>('[data-proc="title"]');
      const tagEl = el.querySelector<HTMLElement>('[data-proc="tagline"]');
      const descEl = el.querySelector<HTMLElement>('[data-proc="desc"]');
      if (titleEl) titleEl.textContent = stage.title[lang];
      if (tagEl) tagEl.textContent = stage.tagline[lang];
      if (descEl) descEl.textContent = stage.description[lang];
    });

    // Contact Form placeholders & select options
    const nameInput = document.querySelector<HTMLInputElement>('#contact-name');
    const emailInput = document.querySelector<HTMLInputElement>('#contact-email');
    const companyInput = document.querySelector<HTMLInputElement>('#contact-company');
    const detailsInput = document.querySelector<HTMLTextAreaElement>('#contact-details');
    const serviceSelect = document.querySelector<HTMLSelectElement>('#contact-service');

    if (nameInput) nameInput.placeholder = UI_COPY.contactSection.fields.namePlaceholder[lang];
    if (emailInput) emailInput.placeholder = UI_COPY.contactSection.fields.emailPlaceholder[lang];
    if (companyInput) companyInput.placeholder = UI_COPY.contactSection.fields.companyPlaceholder[lang];
    if (detailsInput) detailsInput.placeholder = UI_COPY.contactSection.fields.detailsPlaceholder[lang];
    if (serviceSelect) {
      const options = serviceSelect.querySelectorAll('option');
      if (options[0]) options[0].textContent = UI_COPY.contactSection.fields.servicePlaceholder[lang];
      SERVICES_LIST.forEach((svc, idx) => {
        const opt = options[idx + 1];
        if (opt) opt.textContent = svc.title[lang];
      });
    }

    // Accessible labels
    const menuOpenBtn = document.querySelector<HTMLButtonElement>('#menu-toggle');
    const menuCloseBtn = document.querySelector<HTMLButtonElement>('#menu-close');
    const modalCloseBtn = document.querySelector<HTMLButtonElement>('#modal-close-btn');
    if (menuOpenBtn) menuOpenBtn.setAttribute('aria-label', UI_COPY.nav.menuOpen[lang]);
    if (menuCloseBtn) menuCloseBtn.setAttribute('aria-label', UI_COPY.nav.menuClose[lang]);
    if (modalCloseBtn) modalCloseBtn.setAttribute('aria-label', UI_COPY.portfolioSection.modalClose[lang]);
  }
}
