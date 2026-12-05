import type { CinematicOverlayBeat, LocalizedText } from '../types/cinematic';

export const TIMELINE_DURATION_SEC = 14.9167;
export const TIMELINE_REF_FPS = 48;

/** Converts `00:00:SS:FF` (at 48fps HUD reference) into exact seconds. */
export function timecodeToSeconds(seconds: number, frames = 0, fps = TIMELINE_REF_FPS): number {
  return seconds + frames / fps;
}

export interface SceneChapterMeta {
  index: number;
  code: string;
  progress: number;
  startSec: number;
  label: LocalizedText;
}

const SCENE_2_START = timecodeToSeconds(1, 40); // 00:00:01:40 -> 1.8333s
const SCENE_3_START = timecodeToSeconds(6, 21); // 00:00:06:21 -> 6.4375s
const SCENE_4_START = timecodeToSeconds(9, 10); // 00:00:09:10 -> 9.2083s
const SCENE_5_START = timecodeToSeconds(13, 32); // 00:00:13:32 -> 13.6667s

export const SCENE_CHAPTERS: SceneChapterMeta[] = [
  {
    index: 1,
    code: '01',
    startSec: 0,
    progress: 0,
    label: { en: 'Camera Awakening', ar: 'استيقاظ الكاميرا' }
  },
  {
    index: 2,
    code: '02',
    startSec: SCENE_2_START,
    progress: (SCENE_2_START + 0.14) / TIMELINE_DURATION_SEC,
    label: { en: 'Production Set', ar: 'موقع التصوير' }
  },
  {
    index: 3,
    code: '03',
    startSec: SCENE_3_START,
    progress: (SCENE_3_START + 0.14) / TIMELINE_DURATION_SEC,
    label: { en: 'Post-Production', ar: 'ما بعد الإنتاج' }
  },
  {
    index: 4,
    code: '04',
    startSec: SCENE_4_START,
    progress: (SCENE_4_START + 0.14) / TIMELINE_DURATION_SEC,
    label: { en: 'Commercial Masterpiece', ar: 'التحفة الإعلانية' }
  },
  {
    index: 5,
    code: '05',
    startSec: SCENE_5_START,
    progress: (SCENE_5_START + 0.14) / TIMELINE_DURATION_SEC,
    label: { en: 'Endless Creativity', ar: 'إبداع بلا حدود' }
  }
];

export const CINEMATIC_OVERLAY_BEATS: CinematicOverlayBeat[] = [
  {
    id: 'beat-opening',
    sceneIndex: 1,
    sceneCode: 'SCENE 01 / 05',
    align: 'bottom-left',
    startSec: 0,
    endSec: timecodeToSeconds(1, 32), // fades out just before 00:00:01:40
    start: 0.0,
    peakIn: 0.0,
    peakOut: timecodeToSeconds(1, 24) / TIMELINE_DURATION_SEC,
    end: timecodeToSeconds(1, 32) / TIMELINE_DURATION_SEC,
    kicker: {
      en: 'RASLAN MEDIA — CINEMA PRODUCTION',
      ar: 'رسلان ميديا — للإنتاج السينمائي'
    },
    headline: {
      en: 'Every Frame Tells a Story.',
      ar: 'كل إطار يروي حكاية.'
    },
    subline: {
      en: 'The Camera Journey — From the First Frame to the Final Masterpiece.',
      ar: 'رحلة الكاميرا — من الإطار الأول إلى التحفة النهائية.'
    }
  },
  {
    id: 'beat-production',
    sceneIndex: 2,
    sceneCode: 'SCENE 02 / 05',
    align: 'top-left',
    startSec: SCENE_2_START, // 00:00:01:40
    endSec: timecodeToSeconds(6, 12), // fades out cleanly before 00:00:06:21
    start: SCENE_2_START / TIMELINE_DURATION_SEC,
    peakIn: (SCENE_2_START + 0.3) / TIMELINE_DURATION_SEC,
    peakOut: timecodeToSeconds(6, 0) / TIMELINE_DURATION_SEC,
    end: timecodeToSeconds(6, 12) / TIMELINE_DURATION_SEC,
    kicker: {
      en: 'CREATIVE DIRECTION',
      ar: 'الإخراج الإبداعي'
    },
    headline: {
      en: 'CINEMATIC PRODUCTION',
      ar: 'الإنتاج السينمائي'
    },
    subline: {
      en: 'Controlled lighting, intentional camera movement, and disciplined on-set storytelling.',
      ar: 'إضاءة مدروسة، حركة كاميرا متقنة، وتنفيذ سينمائي متكامل في موقع التصوير.'
    }
  },
  {
    id: 'beat-editing',
    sceneIndex: 3,
    sceneCode: 'SCENE 03 / 05',
    align: 'bottom-right',
    startSec: SCENE_3_START, // 00:00:06:21
    endSec: timecodeToSeconds(9, 2), // fades out cleanly before 00:00:09:10
    start: SCENE_3_START / TIMELINE_DURATION_SEC,
    peakIn: (SCENE_3_START + 0.3) / TIMELINE_DURATION_SEC,
    peakOut: timecodeToSeconds(8, 38) / TIMELINE_DURATION_SEC,
    end: timecodeToSeconds(9, 2) / TIMELINE_DURATION_SEC,
    kicker: {
      en: 'PRECISION IN EVERY FRAME',
      ar: 'دقة في كل إطار'
    },
    headline: {
      en: 'VIDEO EDITING & POST-PRODUCTION',
      ar: 'المونتاج وما بعد الإنتاج'
    },
    subline: {
      en: 'Editorial rhythm, cinema-grade color sculpting, and sonic depth.',
      ar: 'إيقاع بصري محكم، تصحيح ألوان سينمائي، وتصميم صوتي متكامل.'
    }
  },
  {
    id: 'beat-masterpiece',
    sceneIndex: 4,
    sceneCode: 'SCENE 04 / 05',
    align: 'mid-left',
    startSec: SCENE_4_START, // 00:00:09:10
    endSec: timecodeToSeconds(13, 24), // fades out cleanly before 00:00:13:32
    start: SCENE_4_START / TIMELINE_DURATION_SEC,
    peakIn: (SCENE_4_START + 0.3) / TIMELINE_DURATION_SEC,
    peakOut: timecodeToSeconds(13, 12) / TIMELINE_DURATION_SEC,
    end: timecodeToSeconds(13, 24) / TIMELINE_DURATION_SEC,
    kicker: {
      en: 'THE FINAL COMMERCIAL',
      ar: 'النتيجة الإعلانية النهائية'
    },
    headline: {
      en: 'FROM AN IDEA TO A MASTERPIECE',
      ar: 'من فكرة إلى تحفة بصرية'
    },
    subline: {
      en: 'Visuals crafted to elevate brand presence and leave an unforgettable impression.',
      ar: 'صورة مصممة بدقة لترسيخ حضور العلامة التجارية وترك أثر لا يُنسى.'
    }
  },
  {
    id: 'beat-finale',
    sceneIndex: 5,
    sceneCode: 'SCENE 05 / 05',
    align: 'center',
    startSec: SCENE_5_START, // 00:00:13:32
    endSec: TIMELINE_DURATION_SEC + 1,
    start: SCENE_5_START / TIMELINE_DURATION_SEC,
    peakIn: (SCENE_5_START + 0.25) / TIMELINE_DURATION_SEC,
    peakOut: 1.0,
    end: 1.0,
    kicker: {
      en: 'ENDLESS CREATIVITY',
      ar: 'إبداع بلا حدود'
    },
    headline: {
      en: "LET'S CREATE SOMETHING EXTRAORDINARY.",
      ar: 'لنصنع معاً عملاً استثنائياً.'
    },
    subline: {
      en: 'Continue scrolling into our creative studio, production capabilities, and visual showcase.',
      ar: 'تابع التمرير لاستكشاف استوديو رسلان ميديا، خدماتنا، ونماذج من أعمالنا.'
    },
    ctaLabel: {
      en: 'Explore All Services',
      ar: 'استكشف جميع خدماتنا'
    },
    ctaTarget: '/services.html'
  }
];
