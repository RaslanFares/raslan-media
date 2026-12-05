export type Language = 'en' | 'ar';

export interface LocalizedText {
  en: string;
  ar: string;
}

export interface FrameSequenceVariant {
  basePath: string;
  width: number;
  height: number;
  fps: number;
  frameCount: number;
  totalBytes: number;
  frames: string[];
}

export interface ManifestScene {
  id: string;
  index: number;
  start: number;
  end: number;
}

export interface FrameManifest {
  version: number;
  generatedAt: string;
  source: {
    fallbackVideo: string;
    poster: string;
    width: number;
    height: number;
    aspectRatio: number;
    fps: number;
    duration: number;
  };
  variants: {
    desktop: FrameSequenceVariant;
    mobile: FrameSequenceVariant;
  };
  scenes: ManifestScene[];
}

export interface CinematicOverlayBeat {
  id: string;
  sceneIndex: number;
  sceneCode: string;
  align: 'bottom-left' | 'top-left' | 'bottom-right' | 'mid-left' | 'center';
  /** Video timestamp bounds (in seconds at 48fps reference) controlling exact beat appearance */
  startSec: number;
  endSec: number;
  /** Normalized scroll range within the pinned cinematic journey [0..1] */
  start: number;
  peakIn: number;
  peakOut: number;
  end: number;
  kicker: LocalizedText;
  headline: LocalizedText;
  subline: LocalizedText;
  ctaLabel?: LocalizedText;
  ctaTarget?: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  slug: string;
  accent: 'blue' | 'cyan' | 'orange' | 'gold' | 'magenta' | 'purple';
  image: string;
  layoutSpan: 'wide' | 'tall' | 'standard';
  title: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  deliverables: {
    en: string[];
    ar: string[];
  };
}

export type PortfolioCategory =
  | 'all'
  | 'commercial'
  | 'product'
  | 'campaign'
  | 'cinematic'
  | 'photography'
  | 'social';

export interface PortfolioItem {
  id: string;
  category: Exclude<PortfolioCategory, 'all'>;
  isSampleDemo: boolean;
  isFlagship?: boolean;
  youtubeId?: string;
  youtubeUrl?: string;
  isShort?: boolean;
  thumbnail: string;
  previewStartSec: number;
  previewEndSec: number;
  aspectLabel: string;
  title: LocalizedText;
  categoryLabel: LocalizedText;
  summary: LocalizedText;
  productionNotes: LocalizedText;
  specs: {
    en: string[];
    ar: string[];
  };
}

export interface ServiceArticleData {
  slug: string;
  serviceId: string;
  categoryKey: 'production' | 'post-ai' | 'photo-social' | 'strategy';
  accent: 'blue' | 'cyan' | 'orange' | 'gold' | 'magenta' | 'purple';
  heroImage: string;
  readTime: LocalizedText;
  badge: LocalizedText;
  title: LocalizedText;
  lead: LocalizedText;
  directAnswerTitle: LocalizedText;
  directAnswer: LocalizedText;
  featuresTitle: LocalizedText;
  features: { title: LocalizedText; detail: LocalizedText }[];
  workflowTitle: LocalizedText;
  workflowSteps: { title: LocalizedText; detail: LocalizedText }[];
  midBannerTitle: LocalizedText;
  midBannerSub: LocalizedText;
  tiersTitle: LocalizedText;
  tiersColumns: { en: string[]; ar: string[] };
  tiersRows: { en: string[]; ar: string[] }[];
  showcaseTitle: LocalizedText;
  showcaseBody: LocalizedText;
  showcaseWorkUrl: string;
  guaranteesTitle: LocalizedText;
  guarantees: { en: string[]; ar: string[] };
  faqs: { q: LocalizedText; a: LocalizedText }[];
  relatedSlugs: string[];
  whatsappMessage: LocalizedText;
}

export interface ProcessStage {
  number: string;
  id: string;
  accent: 'blue' | 'cyan' | 'orange' | 'magenta';
  title: LocalizedText;
  tagline: LocalizedText;
  description: LocalizedText;
}
