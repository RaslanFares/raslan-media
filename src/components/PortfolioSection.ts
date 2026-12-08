import { PORTFOLIO_ITEMS, UI_COPY } from '../data/content';
import type { Language, PortfolioCategory, PortfolioItem } from '../types/cinematic';

export class PortfolioSectionController {
  private readonly filterButtons: HTMLButtonElement[];
  private readonly workCards: HTMLElement[];
  private readonly modalEl: HTMLElement | null;
  private readonly modalVideoWrap: HTMLElement | null;
  private modalVideo: HTMLVideoElement | null = null;
  private modalYoutubeFrame: HTMLIFrameElement | null = null;
  private readonly modalBadge: HTMLElement | null;
  private readonly modalTitle: HTMLElement | null;
  private readonly modalNotes: HTMLElement | null;
  private readonly modalSpecs: HTMLElement | null;
  private readonly modalCloseBtn: HTMLButtonElement | null;
  private readonly modalCtaBtn: HTMLAnchorElement | null;
  private readonly modalYtLink: HTMLAnchorElement | null;

  private activeItem: PortfolioItem | null = null;
  private lastFocusedTrigger: HTMLElement | null = null;
  private language: Language = 'en';
  private onKeyDownBind: (e: KeyboardEvent) => void;
  private onTimeUpdateBind: () => void;

  constructor(private readonly onDiscussProject?: (item: PortfolioItem) => void) {
    this.filterButtons = Array.from(document.querySelectorAll<HTMLButtonElement>('#portfolio-filters .filter-btn'));
    this.workCards = Array.from(document.querySelectorAll<HTMLElement>('#portfolio-grid .work-card'));

    this.modalEl = document.getElementById('work-modal');
    this.modalVideoWrap = document.getElementById('modal-video-wrap');
    this.modalBadge = document.getElementById('modal-work-badge');
    this.modalTitle = document.getElementById('modal-work-title');
    this.modalNotes = document.getElementById('modal-work-notes');
    this.modalSpecs = document.getElementById('modal-work-specs');
    this.modalCloseBtn = document.getElementById('modal-close-btn') as HTMLButtonElement | null;
    this.modalCtaBtn = document.getElementById('modal-cta-btn') as HTMLAnchorElement | null;
    this.modalYtLink = document.getElementById('modal-yt-link') as HTMLAnchorElement | null;

    this.onKeyDownBind = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && this.modalEl && !this.modalEl.hidden) {
        this.closeModal();
      }
    };

    this.onTimeUpdateBind = () => {
      if (!this.modalVideo || !this.activeItem || this.activeItem.youtubeId) return;
      if (this.modalVideo.currentTime >= this.activeItem.previewEndSec) {
        this.modalVideo.currentTime = this.activeItem.previewStartSec;
      }
    };
  }

  public mount(): void {
    for (const btn of this.filterButtons) {
      btn.addEventListener('click', () => {
        const cat = (btn.dataset.filter || 'all') as PortfolioCategory;
        this.applyFilter(cat);
      });
    }

    document.querySelectorAll<HTMLButtonElement>('[data-open-work]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.openWork;
        const item = PORTFOLIO_ITEMS.find((p) => p.id === id);
        if (item) {
          this.lastFocusedTrigger = btn;
          this.openModal(item);
        }
      });
    });

    // Click-to-play facades replace thumbnail previews in place with lazy iframes without hurting SEO gallery indexing
    document.querySelectorAll<HTMLButtonElement>('[data-embed-youtube]').forEach((facadeBtn) => {
      facadeBtn.addEventListener('click', () => {
        const embedId = facadeBtn.dataset.embedYoutube;
        if (!embedId) return;
        const iframe = document.createElement('iframe');
        iframe.src = `https://www.youtube-nocookie.com/embed/${embedId}?autoplay=1&rel=0`;
        iframe.title = facadeBtn.dataset.embedTitle || 'RASLAN MEDIA Video Player';
        iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
        iframe.referrerPolicy = 'strict-origin-when-cross-origin';
        iframe.allowFullscreen = true;
        facadeBtn.replaceWith(iframe);
      });
    });

    this.modalCloseBtn?.addEventListener('click', () => this.closeModal());
    this.modalEl?.addEventListener('click', (e) => {
      if (e.target === this.modalEl) this.closeModal();
    });
    this.modalCtaBtn?.addEventListener('click', (e) => {
      if (!this.activeItem) return;
      if (this.onDiscussProject) {
        e.preventDefault();
        const item = this.activeItem;
        this.closeModal();
        this.onDiscussProject(item);
      } else {
        const prefix = this.language === 'en' ? '/en' : '';
        this.modalCtaBtn!.href = `${prefix}/contact.html?ref=${encodeURIComponent(this.activeItem.title[this.language])}`;
      }
    });

    window.addEventListener('keydown', this.onKeyDownBind);
  }

  public setLanguage(lang: Language): void {
    this.language = lang;
    if (this.activeItem && this.modalEl && !this.modalEl.hidden) {
      this.renderModalMeta(this.activeItem);
    }
  }

  private applyFilter(category: PortfolioCategory): void {
    for (const btn of this.filterButtons) {
      const active = btn.dataset.filter === category;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    }

    for (const card of this.workCards) {
      const matches = category === 'all' || card.dataset.category === category;
      card.hidden = !matches;
    }
  }

  private clearModalMedia(): void {
    if (this.modalVideo) {
      this.modalVideo.removeEventListener('timeupdate', this.onTimeUpdateBind);
      this.modalVideo.pause();
      this.modalVideo.removeAttribute('src');
      this.modalVideo.remove();
      this.modalVideo = null;
    }
    if (this.modalYoutubeFrame) {
      this.modalYoutubeFrame.src = '';
      this.modalYoutubeFrame.remove();
      this.modalYoutubeFrame = null;
    }
    if (this.modalVideoWrap) {
      this.modalVideoWrap.innerHTML = '';
    }
  }

  private openModal(item: PortfolioItem): void {
    if (!this.modalEl) return;
    this.clearModalMedia();
    this.activeItem = item;
    this.renderModalMeta(item);

    this.modalEl.hidden = false;
    document.body.classList.add('modal-open');

    if (this.modalVideoWrap) {
      this.modalVideoWrap.classList.toggle('modal-video-wrap--short', Boolean(item.isShort));
    }

    if (item.youtubeId && this.modalVideoWrap) {
      const iframe = document.createElement('iframe');
      iframe.id = 'modal-youtube-frame';
      iframe.title = item.title[this.language];
      iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      iframe.referrerPolicy = 'strict-origin-when-cross-origin';
      iframe.allowFullscreen = true;
      iframe.src = `https://www.youtube-nocookie.com/embed/${item.youtubeId}?autoplay=1&rel=0`;
      this.modalVideoWrap.appendChild(iframe);
      this.modalYoutubeFrame = iframe;

      if (this.modalYtLink && item.youtubeUrl) {
        this.modalYtLink.hidden = false;
        this.modalYtLink.href = item.youtubeUrl;
      }
    } else if (this.modalVideoWrap) {
      if (this.modalYtLink) this.modalYtLink.hidden = true;
      const vid = document.createElement('video');
      vid.id = 'modal-video';
      vid.controls = true;
      vid.playsInline = true;
      vid.preload = 'metadata';
      vid.poster = item.thumbnail;
      vid.src = '/assets/cinematic/original.mp4';
      vid.addEventListener('timeupdate', this.onTimeUpdateBind);
      this.modalVideoWrap.appendChild(vid);
      this.modalVideo = vid;

      const playSegment = () => {
        if (!this.modalVideo || !this.activeItem) return;
        this.modalVideo.currentTime = this.activeItem.previewStartSec;
        this.modalVideo.play().catch(() => undefined);
      };
      if (vid.readyState >= 1) {
        playSegment();
      } else {
        vid.addEventListener('loadedmetadata', playSegment, { once: true });
        vid.load();
      }
    }

    this.modalCloseBtn?.focus();
  }

  private renderModalMeta(item: PortfolioItem): void {
    const lang = this.language;
    if (this.modalBadge) {
      this.modalBadge.textContent = item.isSampleDemo
        ? `${UI_COPY.portfolioSection.sampleBadge[lang]} · ${item.aspectLabel}`
        : `${UI_COPY.portfolioSection.clientBadge[lang]} · ${item.aspectLabel}`;
    }
    if (this.modalTitle) this.modalTitle.textContent = item.title[lang];
    if (this.modalNotes) this.modalNotes.textContent = item.productionNotes[lang];
    if (this.modalCtaBtn) {
      const prefix = lang === 'en' ? '/en' : '';
      this.modalCtaBtn.href = `${prefix}/contact.html?ref=${encodeURIComponent(item.title[lang])}`;
    }
    if (this.modalSpecs) {
      this.modalSpecs.innerHTML = '';
      for (const spec of item.specs[lang]) {
        const li = document.createElement('li');
        li.textContent = spec;
        this.modalSpecs.appendChild(li);
      }
    }
  }

  public closeModal(): void {
    if (!this.modalEl) return;
    this.modalEl.hidden = true;
    document.body.classList.remove('modal-open');
    this.clearModalMedia();
    this.lastFocusedTrigger?.focus();
    this.activeItem = null;
  }

  public destroy(): void {
    window.removeEventListener('keydown', this.onKeyDownBind);
    this.clearModalMedia();
  }
}
