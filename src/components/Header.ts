export class HeaderController {
  private readonly headerEl: HTMLElement;
  private readonly menuToggleBtn: HTMLButtonElement | null;
  private readonly floatingMenuBtn: HTMLButtonElement | null;
  private readonly menuCloseBtn: HTMLButtonElement | null;
  private readonly drawerEl: HTMLElement | null;
  private readonly navLinks: HTMLAnchorElement[];
  private readonly isHomeHeader: boolean;
  private lastScrollY = -1;
  private drawerOpen = false;
  private onScrollBind: () => void;
  private onKeyDownBind: (e: KeyboardEvent) => void;

  constructor(private readonly scrollToTarget?: (hash: string) => void) {
    const header = document.getElementById('site-header');
    if (!header) throw new Error('Missing #site-header');
    this.headerEl = header;
    this.isHomeHeader = header.classList.contains('site-header--home');
    this.menuToggleBtn = document.getElementById('menu-toggle') as HTMLButtonElement | null;
    this.floatingMenuBtn = document.getElementById('floating-menu-pill') as HTMLButtonElement | null;
    this.menuCloseBtn = document.getElementById('menu-close') as HTMLButtonElement | null;
    this.drawerEl = document.getElementById('mobile-drawer');
    this.navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('.primary-nav .nav-link'));

    this.onScrollBind = () => this.updateScrollState();
    this.onKeyDownBind = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && this.drawerOpen) {
        this.closeDrawer();
      }
    };
  }

  public mount(): void {
    window.addEventListener('scroll', this.onScrollBind, { passive: true });
    window.addEventListener('keydown', this.onKeyDownBind);
    this.updateScrollState();

    const currentPage = document.body.dataset.page || 'home';
    for (const link of this.navLinks) {
      const target = link.dataset.nav;
      const isBlogArticle = currentPage === 'blog-article' && target === 'blog';
      const isWatchPage = currentPage === 'watch' && target === 'work';
      link.classList.toggle('is-active', target === currentPage || isBlogArticle || isWatchPage);
    }

    this.menuToggleBtn?.addEventListener('click', () => this.openDrawer());
    this.floatingMenuBtn?.addEventListener('click', () => this.openDrawer());
    this.menuCloseBtn?.addEventListener('click', () => this.closeDrawer());

    document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', (e) => {
        const href = anchor.getAttribute('href');
        if (!href || href === '#') return;
        const target = document.querySelector<HTMLElement>(href);
        if (!target) return;
        e.preventDefault();
        if (this.drawerOpen) this.closeDrawer();
        if (this.scrollToTarget) {
          this.scrollToTarget(href);
        } else {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  }

  private openDrawer(): void {
    if (!this.drawerEl) return;
    this.drawerOpen = true;
    this.drawerEl.classList.add('is-open');
    this.drawerEl.setAttribute('aria-hidden', 'false');
    this.menuToggleBtn?.setAttribute('aria-expanded', 'true');
    document.body.classList.add('menu-open');
    this.menuCloseBtn?.focus();
  }

  public closeDrawer(): void {
    if (!this.drawerEl) return;
    this.drawerOpen = false;
    this.drawerEl.classList.remove('is-open');
    this.drawerEl.setAttribute('aria-hidden', 'true');
    this.menuToggleBtn?.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('menu-open');
  }

  private updateScrollState(): void {
    const y = window.scrollY;
    if (y === this.lastScrollY) return;
    this.lastScrollY = y;

    if (this.isHomeHeader) {
      const journeyEl = document.getElementById('camera-journey');
      const pastVideo = journeyEl ? y >= journeyEl.offsetTop + journeyEl.offsetHeight - 140 : y > 600;
      this.headerEl.classList.toggle('is-docked', pastVideo);
      this.headerEl.classList.toggle('is-scrolled', pastVideo);

      if (this.floatingMenuBtn) {
        const insideVideo = y > 90 && !pastVideo;
        this.floatingMenuBtn.classList.toggle('is-visible', insideVideo);
      }

      document.querySelector('.cinema-micro-hud')?.classList.toggle('is-visible', y > 40);
    } else {
      this.headerEl.classList.toggle('is-scrolled', y > 24);
    }
  }

  public destroy(): void {
    window.removeEventListener('scroll', this.onScrollBind);
    window.removeEventListener('keydown', this.onKeyDownBind);
  }
}
