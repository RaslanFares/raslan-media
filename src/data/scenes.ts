import type { CinematicOverlayBeat, LocalizedText } from '../types/cinematic';

export interface SceneChapterMeta {
  index: number;
  code: string;
  progress: number;
  label: LocalizedText;
}

export const SCENE_CHAPTERS: SceneChapterMeta[] = [
  {
    index: 1,
    code: '01',
    progress: 0.04,
    label: { en: 'Camera Awakening', ar: 'استيقاظ الكاميرا' }
  },
  {
    index: 2,
    code: '02',
    progress: 0.3,
    label: { en: 'Production Set', ar: 'موقع التصوير' }
  },
  {
    index: 3,
    code: '03',
    progress: 0.54,
    label: { en: 'Post-Production', ar: 'ما بعد الإنتاج' }
  },
  {
    index: 4,
    code: '04',
    progress: 0.76,
    label: { en: 'Commercial Masterpiece', ar: 'التحفة الإعلانية' }
  },
  {
    index: 5,
    code: '05',
    progress: 0.96,
    label: { en: 'Endless Creativity', ar: 'إبداع بلا حدود' }
  }
];

export const CINEMATIC_OVERLAY_BEATS: CinematicOverlayBeat[] = [
  {
    id: 'beat-opening',
    sceneIndex: 1,
    sceneCode: 'SCENE 01 / 05',
    align: 'bottom-left',
    start: 0.0,
    peakIn: 0.0,
    peakOut: 0.145,
    end: 0.185,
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
    start: 0.2,
    peakIn: 0.245,
    peakOut: 0.39,
    end: 0.435,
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
    start: 0.45,
    peakIn: 0.495,
    peakOut: 0.605,
    end: 0.645,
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
    start: 0.665,
    peakIn: 0.71,
    peakOut: 0.84,
    end: 0.885,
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
    start: 0.9,
    peakIn: 0.94,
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
