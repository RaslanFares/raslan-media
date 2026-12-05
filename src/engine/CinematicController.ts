import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SCENE_CHAPTERS } from '../data/scenes';
import { FrameSequenceEngine } from './FrameSequenceEngine';
import { OverlayTimeline } from './OverlayTimeline';

gsap.registerPlugin(ScrollTrigger);

export interface ControllerOptions {
  sectionEl: HTMLElement;
  canvasEl: HTMLCanvasElement;
  fallbackVideoEl: HTMLVideoElement | null;
  overlaysEl: HTMLElement;
  hudRefs: {
    chapterLabelEl: HTMLElement | null;
    chapterCodeEl: HTMLElement | null;
    timecodeEl: HTMLElement | null;
    progressBarEl: HTMLElement | null;
    chapterButtons: HTMLButtonElement[];
    reducedMotionNoteEl: HTMLElement | null;
    fallbackBadgeEl: HTMLElement | null;
  };
  onLoadProgress?: (ratio: number, loaded: number, total: number) => void;
  onEngineReady?: () => void;
  scrollToY?: (y: number) => void;
  deferFullFill?: boolean;
}

export class CinematicController {
  private readonly options: ControllerOptions;
  public readonly engine: FrameSequenceEngine;
  public readonly overlays: OverlayTimeline;

  private scrollTrigger: ScrollTrigger | null = null;
  private rafId: number | null = null;
  private targetProgress = 0;
  private renderedProgress = 0;
  private reducedMotion = false;
  private destroyed = false;
  private reducedMediaQuery: MediaQueryList | null = null;
  private onMotionPrefChange: (() => void) | null = null;

  constructor(options: ControllerOptions) {
    this.options = options;
    this.overlays = new OverlayTimeline(options.overlaysEl, options.hudRefs);
    this.engine = new FrameSequenceEngine(
      options.canvasEl,
      options.fallbackVideoEl,
      {
        onProgress: options.onLoadProgress,
        onReady: () => {
          this.engine.setProgress(this.renderedProgress);
          this.engine.render(true);
          this.overlays.update(this.renderedProgress, this.engine.durationSeconds, this.engine.fps);
          options.onEngineReady?.();
        },
        onFallbackActivated: () => {
          options.hudRefs.fallbackBadgeEl?.removeAttribute('hidden');
        }
      },
      Boolean(options.deferFullFill)
    );
  }

  public startFullSequence(): void {
    this.engine.startFullBackgroundFill();
  }

  public async mount(): Promise<void> {
    this.reducedMediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    this.reducedMotion = this.reducedMediaQuery.matches;

    this.bindChapterControls();
    await this.engine.init();

    if (this.destroyed) return;

    this.configureExperience();

    this.onMotionPrefChange = () => {
      this.reducedMotion = Boolean(this.reducedMediaQuery?.matches);
      this.configureExperience();
    };
    this.reducedMediaQuery.addEventListener('change', this.onMotionPrefChange);
  }

  private configureExperience(): void {
    this.teardownScrollTrigger();
    this.options.sectionEl.classList.toggle('is-reduced-motion', this.reducedMotion);

    if (this.options.hudRefs.reducedMotionNoteEl) {
      if (this.reducedMotion) {
        this.options.hudRefs.reducedMotionNoteEl.removeAttribute('hidden');
      } else {
        this.options.hudRefs.reducedMotionNoteEl.setAttribute('hidden', '');
      }
    }

    if (this.reducedMotion) {
      this.jumpToProgress(0.04, true);
      return;
    }

    // Longitudinal sticky track: sticky 100vh viewport runs cleanly from top of track
    // until bottom of the 5 vertical storytelling chapters meets bottom of viewport.
    this.scrollTrigger = ScrollTrigger.create({
      trigger: this.options.sectionEl,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 1.3,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        this.targetProgress = self.progress;
      }
    });

    this.startRenderLoop();
    ScrollTrigger.refresh();
  }

  private startRenderLoop(): void {
    if (this.rafId !== null) return;

    const tick = () => {
      if (this.destroyed) return;

      const diff = this.targetProgress - this.renderedProgress;
      if (Math.abs(diff) > 0.0001) {
        this.renderedProgress += diff * 0.095;
        if (Math.abs(this.targetProgress - this.renderedProgress) <= 0.00012) {
          this.renderedProgress = this.targetProgress;
        }
        this.engine.setProgress(this.renderedProgress);
        this.overlays.update(this.renderedProgress, this.engine.durationSeconds, this.engine.fps);
      }

      this.engine.render();
      this.rafId = window.requestAnimationFrame(tick);
    };

    this.rafId = window.requestAnimationFrame(tick);
  }

  private bindChapterControls(): void {
    for (const btn of this.options.hudRefs.chapterButtons) {
      btn.addEventListener('click', () => {
        const sceneIdx = Number(btn.dataset.sceneIndex);
        if (this.reducedMotion) {
          const chapterEl = this.options.overlaysEl.querySelector<HTMLElement>(
            `.journey-chapter[data-scene="${sceneIdx}"]`
          );
          if (!chapterEl) return;
          const targetScroll = chapterEl.offsetTop + this.options.sectionEl.offsetTop;
          window.scrollTo({ top: targetScroll, behavior: 'auto' });
          return;
        }

        const chapterMeta = SCENE_CHAPTERS.find((c) => c.index === sceneIdx);
        if (!chapterMeta) return;
        const maxTravel = Math.max(0, this.options.sectionEl.offsetHeight - window.innerHeight);
        const targetScroll = this.options.sectionEl.offsetTop + maxTravel * chapterMeta.progress;

        if (this.options.scrollToY) {
          this.options.scrollToY(targetScroll);
        } else {
          window.scrollTo({ top: targetScroll, behavior: 'smooth' });
        }
      });
    }
  }

  public jumpToProgress(progress: number, instant = false): void {
    const p = Math.max(0, Math.min(1, progress));
    this.targetProgress = p;
    if (instant || this.reducedMotion) {
      this.renderedProgress = p;
    }
    this.engine.setProgress(this.renderedProgress);
    this.engine.render(true);
    this.overlays.update(this.renderedProgress, this.engine.durationSeconds, this.engine.fps);
  }

  public getProgress(): number {
    return this.renderedProgress;
  }

  private teardownScrollTrigger(): void {
    if (this.scrollTrigger) {
      this.scrollTrigger.kill();
      this.scrollTrigger = null;
    }
    if (this.rafId !== null) {
      window.cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  public destroy(): void {
    this.destroyed = true;
    this.teardownScrollTrigger();
    if (this.reducedMediaQuery && this.onMotionPrefChange) {
      this.reducedMediaQuery.removeEventListener('change', this.onMotionPrefChange);
    }
    this.engine.destroy();
  }
}
