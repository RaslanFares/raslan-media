import { CINEMATIC_OVERLAY_BEATS, SCENE_CHAPTERS } from '../data/scenes';
import type { Language } from '../types/cinematic';

interface BeatDomRefs {
  beatId: string;
  el: HTMLElement;
  kicker: HTMLElement;
  headline: HTMLElement;
  subline: HTMLElement;
  cta?: HTMLAnchorElement;
}

export class OverlayTimeline {
  private readonly container: HTMLElement;
  private readonly chapterLabelEl: HTMLElement | null;
  private readonly chapterCodeEl: HTMLElement | null;
  private readonly timecodeEl: HTMLElement | null;
  private readonly progressBarEl: HTMLElement | null;
  private readonly chapterButtons: HTMLButtonElement[];

  private readonly beats: BeatDomRefs[] = [];
  private language: Language = 'en';
  private activeChapter = 1;

  constructor(
    container: HTMLElement,
    hudRefs: {
      chapterLabelEl: HTMLElement | null;
      chapterCodeEl: HTMLElement | null;
      timecodeEl: HTMLElement | null;
      progressBarEl: HTMLElement | null;
      chapterButtons: HTMLButtonElement[];
    }
  ) {
    this.container = container;
    this.chapterLabelEl = hudRefs.chapterLabelEl;
    this.chapterCodeEl = hudRefs.chapterCodeEl;
    this.timecodeEl = hudRefs.timecodeEl;
    this.progressBarEl = hudRefs.progressBarEl;
    this.chapterButtons = hudRefs.chapterButtons;

    this.collectDom();
  }

  private collectDom(): void {
    this.container.classList.add('is-timed');
    for (const beat of CINEMATIC_OVERLAY_BEATS) {
      const el = this.container.querySelector<HTMLElement>(`[data-beat-id="${beat.id}"]`);
      if (!el) continue;
      const kicker = el.querySelector<HTMLElement>('[data-beat-field="kicker"]');
      const headline = el.querySelector<HTMLElement>('[data-beat-field="headline"]');
      const subline = el.querySelector<HTMLElement>('[data-beat-field="subline"]');
      const cta = el.querySelector<HTMLAnchorElement>('[data-beat-field="cta"]') ?? undefined;
      if (kicker && headline && subline) {
        el.classList.toggle('is-active', beat.sceneIndex === 1);
        el.setAttribute('aria-hidden', beat.sceneIndex === 1 ? 'false' : 'true');
        this.beats.push({ beatId: beat.id, el, kicker, headline, subline, cta });
      }
    }
    this.applyLanguage(this.language);
  }

  public applyLanguage(lang: Language): void {
    this.language = lang;
    for (const refs of this.beats) {
      const def = CINEMATIC_OVERLAY_BEATS.find((b) => b.id === refs.beatId);
      if (!def) continue;
      refs.kicker.textContent = def.kicker[lang];
      refs.headline.textContent = def.headline[lang];
      refs.subline.textContent = def.subline[lang];
      if (refs.cta && def.ctaLabel) {
        const span = refs.cta.querySelector('span') ?? refs.cta;
        span.textContent = def.ctaLabel[lang];
      }
    }
    this.updateChapterHud(this.activeChapter);
  }

  public update(progress: number, durationSec: number, fps: number): void {
    const p = Math.max(0, Math.min(1, progress));
    const totalSeconds = p * durationSec;

    if (this.progressBarEl) {
      this.progressBarEl.style.transform = `scaleX(${p.toFixed(4)})`;
    }

    if (this.timecodeEl) {
      const safeFps = Math.max(1, Math.round(fps));
      const totalFrames = Math.floor(totalSeconds * safeFps + 1e-4);
      const secs = Math.floor(totalFrames / safeFps);
      const frames = totalFrames % safeFps;
      this.timecodeEl.textContent = `00:00:${String(secs).padStart(2, '0')}:${String(frames).padStart(2, '0')}`;
    }

    // Activate each scene beat precisely when video playback reaches its configured timecode
    const eps = 1e-4;
    for (const refs of this.beats) {
      const def = CINEMATIC_OVERLAY_BEATS.find((b) => b.id === refs.beatId);
      if (!def) continue;
      const isVisible = totalSeconds + eps >= def.startSec && totalSeconds + eps < def.endSec;
      refs.el.classList.toggle('is-active', isVisible);
      refs.el.setAttribute('aria-hidden', isVisible ? 'false' : 'true');
    }

    let sceneIdx = 1;
    for (const ch of SCENE_CHAPTERS) {
      if (totalSeconds + eps >= ch.startSec) {
        sceneIdx = ch.index;
      }
    }

    if (sceneIdx !== this.activeChapter) {
      this.activeChapter = sceneIdx;
      this.updateChapterHud(sceneIdx);
    }
  }

  private updateChapterHud(chapterIndex: number): void {
    const chapter = SCENE_CHAPTERS.find((c) => c.index === chapterIndex) ?? SCENE_CHAPTERS[0];
    if (this.chapterCodeEl) {
      this.chapterCodeEl.textContent = `${chapter.code} / 05`;
    }
    if (this.chapterLabelEl) {
      this.chapterLabelEl.textContent = chapter.label[this.language];
    }
    for (const btn of this.chapterButtons) {
      const btnChapter = Number(btn.dataset.sceneIndex);
      const active = btnChapter === chapterIndex;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-current', active ? 'step' : 'false');
    }
  }
}
