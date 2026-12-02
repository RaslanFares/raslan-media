import type {
  LocalizedText,
  PortfolioCategory,
  PortfolioItem,
  ProcessStage,
  ServiceItem
} from '../types/cinematic';

/**
 * Editable Studio & Verified Contact Configuration
 * Verified channels from Raslan Marketing / Raslan Media official properties (raslans.net & @raslans_marketing).
 */
export const STUDIO_CONFIG = {
  brandName: { en: 'RASLAN MEDIA', ar: 'رسلان ميديا' },
  brandTagline: { en: 'CINEMA PRODUCTION', ar: 'للإنتاج السينمائي' },
  domain: 'raslanmedia.raslans.net',
  contactEmail: 'raslan_media@raslans.net',
  whatsappNumber: '201123300266',
  whatsappDisplay: '+20 112 330 0266',
  youtubeChannel: 'https://www.youtube.com/@raslans_marketing',
  socials: {
    x: 'https://x.com/Raslan_media',
    pinterest: 'https://www.pinterest.com/mediaraslan/',
    facebook: 'https://www.facebook.com/raslanmedia/',
    instagram: 'https://www.instagram.com/raslan_media_production',
    youtube: 'https://www.youtube.com/@raslans_marketing'
  },
  backendEndpoint: null as string | null
};

export function buildWhatsAppUrl(message: string): string {
  const digits = (STUDIO_CONFIG.whatsappNumber || '').replace(/[^\d]/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export const UI_COPY = {
  meta: {
    title: {
      en: 'RASLAN MEDIA — Cinema Production | The Camera Journey',
      ar: 'رسلان ميديا — للإنتاج السينمائي | رحلة الكاميرا'
    },
    description: {
      en: 'RASLAN MEDIA is a creative cinema production studio transforming ideas into cinematic productions, commercial films, photography, AI video, and brand campaigns.',
      ar: 'رسلان ميديا استوديو إنتاج سينمائي إبداعي يحوّل الأفكار إلى أعمال سينمائية، إعلانات تجارية، تصوير احترافي، إنتاج بالذكاء الاصطناعي، وحملات متكاملة.'
    }
  },
  loader: {
    title: { en: 'CALIBRATING OPTICS', ar: 'تهيئة العدسة السينمائية' },
    subtitle: {
      en: 'Preparing The Camera Journey — Scroll-Controlled Cinema Sequence',
      ar: 'جاري تجهيز رحلة الكاميرا — التجربة التفاعلية بالتمرير'
    },
    skipToContent: { en: 'Skip to Studio Services', ar: 'الانتقال إلى الخدمات' }
  },
  nav: {
    home: { en: 'Home', ar: 'الرئيسية' },
    about: { en: 'About', ar: 'من نحن' },
    services: { en: 'Services', ar: 'خدماتنا' },
    work: { en: 'Our Work', ar: 'سابقة أعمالنا' },
    blog: { en: 'Blog', ar: 'المدونة' },
    contact: { en: 'Contact', ar: 'تواصل معنا' },
    letsTalk: { en: "Let's Talk", ar: 'لنتحدث' },
    langToggle: { en: 'عربي', ar: 'EN' },
    menuOpen: { en: 'Open navigation menu', ar: 'فتح قائمة التنقل' },
    menuClose: { en: 'Close navigation menu', ar: 'إغلاق قائمة التنقل' }
  },
  heroHud: {
    scrollCue: { en: 'Scroll to direct the camera', ar: 'مرّر للتحكم في الكاميرا' },
    scrollReverseHint: { en: 'Down advances · Up reverses', ar: 'للأسفل للتقدم · للأعلى للرجوع' },
    reducedMotionNote: {
      en: 'Reduced motion active — use chapter markers to step through each scene.',
      ar: 'وضع تقليل الحركة مفعّل — يمكنك التنقل بين المشاهد عبر فصول الرحلة.'
    },
    fallbackModeNote: {
      en: 'Interactive video fallback active',
      ar: 'وضع الفيديو الاحتياطي قيد التشغيل'
    },
    jumpToStudio: { en: 'Explore Studio', ar: 'استكشف الاستوديو' }
  },
  gatewaySection: {
    eyebrow: { en: 'CONTINUE THE JOURNEY', ar: 'تابع استكشاف الاستوديو' },
    headline: {
      en: 'Every Chapter Has Its Own Dedicated Experience.',
      ar: 'كل قسم في رسلان ميديا يمتلك صفحته المتكاملة.'
    },
    lead: {
      en: 'Explore our production disciplines, watch our latest commercial films, read all eight service guides, or start your brief directly.',
      ar: 'استكشف خدماتنا الثماني بالتفصيل، شاهد سابقة أعمالنا، اقرأ مقالات الإنتاج المتخصصة، أو ابدأ مشروعك مباشرة.'
    }
  },
  servicesSection: {
    eyebrow: { en: 'CAPABILITIES & CRAFT', ar: 'القدرات والخدمات' },
    headline: {
      en: 'Eight Production Disciplines Built for Impact.',
      ar: 'ثماني خدمات إنتاجية متكاملة لصناعة الأثر.'
    },
    lead: {
      en: 'Every discipline inside RASLAN MEDIA combines creative direction, cinema engineering, and measurable commercial clarity.',
      ar: 'كل خدمة داخل رسلان ميديا تجمع بين الإخراج الإبداعي، الدقة الهندسية للتصوير، والوضوح الإعلاني القابل للقياس.'
    },
    exploreAction: { en: 'Request Custom Offer', ar: 'اطلب عرض مخصص' },
    readArticle: { en: 'Read Full Guide (Article)', ar: 'اقرأ الدليل الشامل للخدمة' },
    whatsappBtn: { en: 'Instant WhatsApp Consultation', ar: 'استشارة فورية عبر واتساب' }
  },
  aboutSection: {
    eyebrow: { en: 'ABOUT RASLAN MEDIA', ar: 'عن رسلان ميديا' },
    headline: {
      en: 'Transforming Ideas Into Powerful Visual Experiences.',
      ar: 'نحوّل الأفكار إلى تجارب بصرية مؤثرة.'
    },
    p1: {
      en: 'RASLAN MEDIA is a creative cinema production studio built around the discipline of film. We believe every brand, product, and story deserves intentional framing, sculpted light, and editorial precision.',
      ar: 'رسلان ميديا استوديو إنتاج سينمائي إبداعي يرتكز على انضباط الصناعة السينمائية. نؤمن بأن كل علامة تجارية وكل منتج وكل فكرة تستحق تكويناً بصرياً مقصوداً، وإضاءة متقنة، ودقة تحريرية عالية.'
    },
    p2: {
      en: 'From initial creative direction and on-set cinematography to post-production, color grading, AI-assisted concept visuals, and commercial delivery, we craft visual assets engineered to hold attention.',
      ar: 'بدءاً من التوجيه الإبداعي والتصوير السينمائي في الموقع، وصولاً إلى المونتاج وتصحيح الألوان وإنتاج الفيديو بالذكاء الاصطناعي وتسليم الإعلانات التجارية، نصنع أصولاً بصرية تشد الانتباه.'
    },
    pillars: [
      {
        title: { en: 'Creative Storytelling', ar: 'السرد البصري الإبداعي' },
        detail: {
          en: 'Narratives engineered around clarity, emotion, and brand voice.',
          ar: 'قصص مصممة بوضوح وشعور يعكس هوية العلامة التجارية.'
        }
      },
      {
        title: { en: 'Cinematic Direction', ar: 'الإخراج السينمائي' },
        detail: {
          en: 'Deliberate lighting, lens choice, and motion choreography on every shoot.',
          ar: 'اختيار دقيق للعدسات والإضاءة وحركة الكاميرا في كل مشهد.'
        }
      },
      {
        title: { en: 'Post-Production Craft', ar: 'إتقان ما بعد الإنتاج' },
        detail: {
          en: 'Seamless editing, color science, sound design, and crisp finishing.',
          ar: 'مونتاج سلس، معالجة لونية متقدمة، وهندسة صوتية متكاملة.'
        }
      },
      {
        title: { en: 'Commercial Quality', ar: 'جودة إعلانية فائقة' },
        detail: {
          en: 'Platform-ready masters tailored for broadcast, campaigns, and digital screens.',
          ar: 'نسخ نهائية عالية الدقة مهيأة للشاشات والمنصات والحملات الإعلانية.'
        }
      }
    ],
    placeholderCaption: {
      en: 'Studio Profile — Verified commercial productions are showcased on our dedicated Our Work page with live embedded YouTube masters.',
      ar: 'ملف الاستوديو — جميع الأعمال التجارية الحقيقية منشورة ومضمنة للمشاهدة المباشرة في صفحة سابقة أعمالنا.'
    }
  },
  portfolioSection: {
    eyebrow: { en: 'OUR WORK & PORTFOLIO', ar: 'سابقة أعمالنا' },
    headline: {
      en: 'Real Commercial Productions & Studio Reels.',
      ar: 'إنتاجاتنا التجارية الفعلية وعروض الاستوديو.'
    },
    flagshipHeading: { en: 'FLAGSHIP CLIENT PRODUCTION', ar: 'العمل الرئيسي المميز' },
    examplesHeading: { en: 'CLIENT COMMERCIAL EXAMPLES', ar: 'أمثلة حقيقية للأعمال' },
    samplesHeading: { en: 'STUDIO CAMERA JOURNEY SHOWCASE (DEMO REEL)', ar: 'نماذج استعراضية من فيلم الاستوديو' },
    notice: {
      en: 'Above: Verified client productions by Raslan Media / Raslans Marketing. Below: Sample showcase clips clearly separated from client productions.',
      ar: 'في الأعلى: أعمال حقيقية منفذة لصالح عملائنا ومرفوعة على قناتنا الرسمية. في الأسفل: مقاطع استعراضية تجريبية مفصولة بوضوح عن أعمال العملاء.'
    },
    sampleBadge: { en: 'SAMPLE SHOWCASE', ar: 'نموذج عرض استوديو' },
    clientBadge: { en: 'CLIENT PRODUCTION', ar: 'إنتاج عميل حقيقي' },
    watchPreview: { en: 'Watch Production', ar: 'شاهد العمل' },
    watchYouTube: { en: 'Open on YouTube', ar: 'المشاهدة على يوتيوب' },
    modalClose: { en: 'Close Preview', ar: 'إغلاق المعاينة' },
    modalSpecsTitle: { en: 'Production Format & Scope', ar: 'مواصفات الإنتاج والنطاق' },
    modalCta: { en: 'Discuss a Similar Project', ar: 'ناقش مشروعاً مشابهاً' }
  },
  blogSection: {
    eyebrow: { en: 'PRODUCTION JOURNAL & GUIDES', ar: 'المدونة وأدلة الخدمات' },
    headline: {
      en: 'Eight Comprehensive Service Guides.',
      ar: 'ثمانية مقالات تفصيلية شاملة عن خدماتنا.'
    },
    lead: {
      en: 'Deep-dive guides covering advantages, numbered execution workflows, scope comparison tables, quality guarantees, and FAQs for every service.',
      ar: 'أدلة متكاملة تشمل مميزات كل خدمة، خطوات التنفيذ المرقمة، مقارنة مستويات التنفيذ، ضمانات الجودة، والأسئلة الشائعة مع حجز استشارة فورية.'
    },
    readGuide: { en: 'Read Full Guide', ar: 'اقرأ المقال الكامل' }
  },
  processSection: {
    eyebrow: { en: 'CREATIVE PROCESS', ar: 'منهجية العمل الإبداعية' },
    headline: {
      en: 'Four Stages From Vision to Master.',
      ar: 'أربع مراحل من الفكرة إلى النسخة النهائية.'
    },
    lead: {
      en: 'A structured workflow that keeps creative ambition grounded in clear milestones and dependable execution.',
      ar: 'منهجية عمل منظمة تحافظ على التوازن بين الطموح الإبداعي ودقة التنفيذ والالتزام بالمواعيد.'
    }
  },
  contactSection: {
    eyebrow: { en: 'START A PRODUCTION', ar: 'ابدأ مشروعك القادم' },
    headline: {
      en: 'HAVE A STORY WORTH TELLING?',
      ar: 'هل لديك قصة تستحق أن تُروى؟'
    },
    supporting: {
      en: "Let's turn your vision into a cinematic experience.",
      ar: 'دعنا نحوّل رؤيتك إلى تجربة سينمائية متكاملة.'
    },
    fields: {
      name: { en: 'Full Name', ar: 'الاسم الكامل' },
      namePlaceholder: { en: 'Your name', ar: 'أدخل اسمك' },
      email: { en: 'Email Address', ar: 'البريد الإلكتروني' },
      emailPlaceholder: { en: 'name@company.com', ar: 'name@company.com' },
      company: { en: 'Company or Brand', ar: 'الشركة أو العلامة التجارية' },
      companyPlaceholder: { en: 'Brand / Organization name', ar: 'اسم الشركة أو العلامة التجارية' },
      service: { en: 'Service Required', ar: 'الخدمة المطلوبة' },
      servicePlaceholder: { en: 'Select a production service', ar: 'اختر خدمة الإنتاج المطلوبة' },
      details: { en: 'Project Details', ar: 'تفاصيل المشروع' },
      detailsPlaceholder: {
        en: 'Share your goals, target platforms, timeline, and creative references...',
        ar: 'شاركنا أهداف المشروع، المنصات المستهدفة، الجدول الزمني، وأي مراجع بصرية...'
      },
      submit: { en: 'Prepare Production Brief', ar: 'تجهيز ملخص المشروع' }
    },
    validation: {
      nameRequired: { en: 'Please enter your name (at least 2 characters).', ar: 'يرجى إدخال الاسم الكامل (حرفان على الأقل).' },
      emailInvalid: { en: 'Please enter a valid email address.', ar: 'يرجى إدخال بريد إلكتروني صحيح.' },
      serviceRequired: { en: 'Please select the service you are looking for.', ar: 'يرجى اختيار الخدمة المطلوبة.' },
      detailsRequired: {
        en: 'Please describe your project (at least 15 characters).',
        ar: 'يرجى كتابة نبذة عن المشروع (15 حرفاً على الأقل).'
      }
    },
    channelsPanel: {
      title: { en: 'Direct Studio Channels', ar: 'قنوات التواصل المباشر' },
      unconfiguredHint: {
        en: 'Connect directly with RASLAN MEDIA via WhatsApp or Email, or validate your project brief below to copy, download, or dispatch pre-filled.',
        ar: 'تواصل مباشرة مع استوديو رسلان ميديا عبر واتساب أو البريد الإلكتروني الرسمي، أو جهّز ملخص مشروعك عبر النموذج لإرساله فوراً.'
      },
      briefReadyTitle: {
        en: 'Production Brief Validated & Ready',
        ar: 'تم تجهيز ملخص المشروع بنجاح'
      },
      briefReadyNote: {
        en: 'Send your validated brief immediately via WhatsApp or Email below, or copy/download a clean copy for your records.',
        ar: 'أرسل ملخص مشروعك الموثق مباشرة عبر واتساب أو البريد الإلكتروني أدناه، أو انسخه ونزّله كملف نصي.'
      },
      copyBrief: { en: 'Copy Formatted Brief', ar: 'نسخ ملخص المشروع' },
      copiedBrief: { en: 'Brief Copied to Clipboard', ar: 'تم نسخ الملخص' },
      downloadBrief: { en: 'Download Brief (.txt)', ar: 'تنزيل الملخص (.txt)' },
      sendViaEmail: { en: 'Send via Email', ar: 'إرسال عبر البريد الإلكتروني' },
      sendViaWhatsApp: { en: 'Send on WhatsApp', ar: 'إرسال عبر واتساب' }
    }
  },
  footer: {
    about: {
      en: 'RASLAN MEDIA — Cinema Production studio crafting 4K commercials, cinematic productions, post-production grading, AI video, and integrated brand campaigns.',
      ar: 'رسلان ميديا — استوديو إنتاج سينمائي متخصص في الإعلانات التجارية 4K، الإنتاج السينمائي، المونتاج وتصحيح الألوان، الفيديو بالذكاء الاصطناعي، والتصوير التجاري.'
    },
    colPages: { en: 'Studio Pages', ar: 'صفحات الموقع' },
    colServices: { en: 'Services & Guides', ar: 'الخدمات والمقالات' },
    colContact: { en: 'Direct Channels', ar: 'التواصل والقنوات الرسمية' },
    rights: {
      en: '© 2026 RASLAN MEDIA — Cinema Production. All visual productions & studio branding reserved.',
      ar: '© 2026 رسلان ميديا — للإنتاج السينمائي. جميع الحقوق محفوظة.'
    },
    backToTop: { en: 'Back to Camera Journey', ar: 'العودة لبداية الرحلة' }
  }
} as const;

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'cinematic-production',
    number: '01',
    slug: 'cinematic-production',
    accent: 'blue',
    image: '/assets/stills/still-camera.webp',
    layoutSpan: 'wide',
    title: { en: 'Cinematic Production', ar: 'الإنتاج السينمائي' },
    subtitle: { en: 'Full-Scale Film & Studio Direction', ar: 'تصوير وإخراج سينمائي متكامل' },
    description: {
      en: 'End-to-end narrative and architectural/brand film production built with 4K cinema camera packages, dramatic lighting design, dolly motion, and disciplined on-set execution.',
      ar: 'إنتاج أفلام وإعلانات سينمائية بدقة 4K يعتمد على كاميرات ومعدات حركة متقدمة، إضاءة درامية مدروسة، وإدارة إخراجية متكاملة في موقع التصوير.'
    },
    deliverables: {
      en: ['4K/6K Cinema Acquisition', 'Multi-Point Lighting Architecture', 'Set & Crew Direction'],
      ar: ['تصوير بدقة سينمائية 4K/6K', 'تصميم إضاءة سينمائية متكاملة', 'إدارة مواقع وطاقم التصوير']
    }
  },
  {
    id: 'commercial-video',
    number: '02',
    slug: 'commercial-video-production',
    accent: 'cyan',
    image: '/assets/stills/still-director-monitor.webp',
    layoutSpan: 'standard',
    title: { en: 'Commercial Video Production', ar: 'إنتاج الفيديو الإعلاني' },
    subtitle: { en: 'High-Impact Brand & Product Films', ar: 'أفلام إعلانية للعلامات والمنتجات' },
    description: {
      en: 'Conversion-focused commercial films crafted to showcase real estate developments, culinary brands, luxury goods, and corporate offerings with unmistakable visual authority.',
      ar: 'أفلام إعلانية عالية التأثير مصممة لإبراز المشاريع العقارية، المطاعم، المنتجات الفاخرة، والخدمات بمستوى بصري يخطف الأنظار ويرفع التحويل.'
    },
    deliverables: {
      en: ['Hero Brand Commercials', 'Product Launch Films', 'Broadcast & Digital Masters'],
      ar: ['إعلانات رئيسية للعلامات التجارية', 'أفلام إطلاق المنتجات', 'نسخ مخصصة للبث والمنصات الرقمية']
    }
  },
  {
    id: 'video-editing',
    number: '03',
    slug: 'professional-video-editing',
    accent: 'purple',
    image: '/assets/stills/still-color-suite.webp',
    layoutSpan: 'tall',
    title: { en: 'Professional Video Editing', ar: 'المونتاج الاحترافي وما بعد الإنتاج' },
    subtitle: { en: 'Editorial Pacing, Color Grading & Sound', ar: 'المونتاج، تصحيح الألوان، والهندسة الصوتية' },
    description: {
      en: 'Precision editorial assembly, multi-node cinema color grading, cleanup & stabilization, and immersive sound design inside a calibrated finishing suite.',
      ar: 'توليف بصري محكم، تصحيح وتدريج ألوان سينمائي متعدد العقد، معالجة وتنظيف اللقطات، وتصميم صوتي يمنح العمل إيقاعاً قوياً.'
    },
    deliverables: {
      en: ['Narrative & Commercial Cut', 'Cinema Color Grading', 'Sound Mixing & Mastering'],
      ar: ['مونتاج سردي وإعلاني محكم', 'تصحيح وتدريج لوني سينمائي', 'هندسة ومكساج صوتي احترافي']
    }
  },
  {
    id: 'ai-video-production',
    number: '04',
    slug: 'ai-video-production',
    accent: 'magenta',
    image: '/assets/stills/still-node-graph.webp',
    layoutSpan: 'standard',
    title: { en: 'AI Video Production', ar: 'إنتاج الفيديو بالذكاء الاصطناعي' },
    subtitle: { en: 'Hybrid Generative & Traditional Cinema', ar: 'دمج الذكاء الاصطناعي مع الإخراج السينمائي' },
    description: {
      en: 'Cutting-edge AI visual synthesis guided by human creative direction—unlocking impossible camera transitions, rapid visual prototyping, and hybrid commercial aesthetics.',
      ar: 'توظيف أحدث تقنيات توليد الفيديو بالذكاء الاصطناعي تحت إشراف إخراجي بشري لابتكار عوالم بصرية متقدمة ونماذج إعلانية سريعة وذات طابع سينمائي.'
    },
    deliverables: {
      en: ['AI Concept Commercials', 'Hybrid VFX Integration', 'Motion & Visual Prototyping'],
      ar: ['إعلانات ومفاهيم بالذكاء الاصطناعي', 'دمج المؤثرات واللقطات الواقعية', 'نماذج بصرية مبدئية سريعة']
    }
  },
  {
    id: 'commercial-photography',
    number: '05',
    slug: 'commercial-photography',
    accent: 'gold',
    image: '/assets/stills/still-commercial-bottle.webp',
    layoutSpan: 'standard',
    title: { en: 'Commercial Photography', ar: 'التصوير التجاري الفوتوغرافي' },
    subtitle: { en: 'Luxury Product, Culinary & Studio Stills', ar: 'تصوير المنتجات والأطعمة والحملات' },
    description: {
      en: 'Studio-controlled photography highlighting texture, reflections, architecture, and appetite appeal for products, hospitality, and campaign key visuals.',
      ar: 'تصوير فوتوغرافي استوديو وميداني يبرز الخامات والانعكاسات والتفاصيل المعمارية وجماليات المنتجات والأطعمة للحملات الإعلانية.'
    },
    deliverables: {
      en: ['Macro & Specular Product Stills', 'Architectural & Culinary Shoots', 'High-Bit Retouching'],
      ar: ['تصوير الماكرو والمنتجات الفاخرة', 'تصوير عقاري ومأكولات احترافي', 'معالجة وتنقيح صور فائق الدقة']
    }
  },
  {
    id: 'social-media-content',
    number: '06',
    slug: 'social-media-content-production',
    accent: 'orange',
    image: '/assets/stills/still-splash-finale.webp',
    layoutSpan: 'standard',
    title: { en: 'Social Media Content Production', ar: 'إنتاج محتوى منصات التواصل' },
    subtitle: { en: 'Scroll-Stopping Vertical Reels & Shorts', ar: 'محتوى مرئي متجاوب يوقف التمرير' },
    description: {
      en: 'High-retention vertical 9:16 Reels, YouTube Shorts, and multi-format visual series built with strong opening hooks and cinema lighting.',
      ar: 'محتوى مرئي مصمم خصيصاً لمنصات ريلز وتيك توك ويوتيوب شورتس (9:16) بمقدمات بصرية خاطفة تزيد المشاهدة والتفاعل والمبيعات.'
    },
    deliverables: {
      en: ['9:16 Vertical Hero Reels', 'Multi-Aspect Campaign Cuts', 'Dynamic Visual Hooks'],
      ar: ['مقاطع ريلز وشورتس 9:16', 'تكييف بصري لمختلف المقاسات', 'خطافات بصرية جاذبة للاهتمام']
    }
  },
  {
    id: 'creative-direction',
    number: '07',
    slug: 'creative-direction',
    accent: 'cyan',
    image: '/assets/stills/still-lens-iris.webp',
    layoutSpan: 'standard',
    title: { en: 'Creative Direction', ar: 'التوجيه والإدارة الإبداعية' },
    subtitle: { en: 'Visual Language, Treatments & Storyboards', ar: 'الهوية البصرية، المعالجات الفنية، والستوري بورد' },
    description: {
      en: 'Defining the visual grammar before a single camera rolls: creative concepts, director treatments, moodboards, color scripts, and unified shoot supervision.',
      ar: 'رسم اللغة البصرية والفكرة الإعلانية قبل بدء التصوير عبر المعالجة الإخراجية، لوحات الإلهام، السيناريو البصري، والإشراف الفني الكامل.'
    },
    deliverables: {
      en: ['Director Treatments', 'Visual Moodboards & Lookdev', 'Script-to-Frame Supervision'],
      ar: ['ملفات المعالجة الإخراجية', 'لوحات الإلهام والتطوير البصري', 'إشراف فني من النص حتى التسليم']
    }
  },
  {
    id: 'brand-campaign',
    number: '08',
    slug: 'brand-campaign-production',
    accent: 'blue',
    image: '/assets/stills/still-soundstage.webp',
    layoutSpan: 'wide',
    title: { en: 'Brand Campaign Production', ar: 'إنتاج الحملات الإعلانية المتكاملة' },
    subtitle: { en: 'Coordinated Film, Stills & Multi-Channel Rollout', ar: 'إنتاج شامل يجمع الفيديو والصور لكل القنوات' },
    description: {
      en: 'Unified campaign production capturing flagship films, vertical cutdowns, behind-the-scenes reels, and photography key visuals in one tightly orchestrated plan.',
      ar: 'إنتاج متكامل للحملات يجمع الفيلم الرئيسي، اللقطات القصيرة، الكواليس، والصور الفوتوغرافية في خطة تصوير موحدة ومتكاملة لجميع المنصات.'
    },
    deliverables: {
      en: ['Unified Film + Stills Shoot', 'Channel-Specific Deliverables', 'Complete Campaign Asset Kit'],
      ar: ['إنتاج موحد للفيديو والفوتوغرافيا', 'مخرجات مخصصة لكل منصة', 'حزمة أصول إعلانية متكاملة']
    }
  }
];

export const PORTFOLIO_FILTERS: { id: PortfolioCategory; label: LocalizedText }[] = [
  { id: 'all', label: { en: 'All Works', ar: 'كل الأعمال' } },
  { id: 'cinematic', label: { en: 'Cinematic', ar: 'إنتاج سينمائي' } },
  { id: 'commercial', label: { en: 'Commercials', ar: 'إعلانات تجارية' } },
  { id: 'social', label: { en: 'Shorts & Reels', ar: 'مقاطع ريلز وشورتس' } },
  { id: 'product', label: { en: 'Product Films', ar: 'أفلام منتجات' } },
  { id: 'campaign', label: { en: 'Brand Campaigns', ar: 'حملات علامات' } },
  { id: 'photography', label: { en: 'Photography', ar: 'فوتوغرافيا' } }
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'client-capital-link-4k',
    category: 'cinematic',
    isSampleDemo: false,
    isFlagship: true,
    youtubeId: 'xdzrMQathzw',
    youtubeUrl: 'https://youtu.be/xdzrMQathzw?si=C0PvNL7jPYYCuCXd',
    thumbnail: 'https://i.ytimg.com/vi/xdzrMQathzw/hqdefault.jpg',
    previewStartSec: 0,
    previewEndSec: 60,
    aspectLabel: '16:9 · 4K Cinema Commercial',
    title: {
      en: 'Capital Link Real Estate — 4K Cinematic Commercial',
      ar: 'إعلان تجاري سينمائي لشركة Capital Link للتطوير العقاري 4K'
    },
    categoryLabel: { en: 'Flagship Cinema Commercial', ar: 'العمل الرئيسي · إعلان سينمائي 4K' },
    summary: {
      en: 'Full 4K cinematic commercial produced for Capital Link Real Estate by Raslan Media Production — architectural framing, controlled motion, and high-impact commercial finishing.',
      ar: 'إعلان تجاري سينمائي متكامل بدقة 4K لشركة Capital Link للتطوير العقاري — تكوين معماري دقيق، حركة كاميرا سينمائية، ومعالجة لونية وإعلانية متكاملة.'
    },
    productionNotes: {
      en: 'Flagship client production showcasing RASLAN MEDIA direction, 4K cinema acquisition, architectural lighting balance, and commercial post-production.',
      ar: 'العمل الرئيسي المميز لوحدة إنتاج رسلان: إخراج إعلاني متكامل بدقة 4K لإبراز الهوية المعمارية والاستثمارية لشركة Capital Link.'
    },
    specs: {
      en: ['4K Cinema Mastering', 'Architectural & Brand Storytelling', 'Color Grading & Sound Design'],
      ar: ['تصوير ومونتاج بدقة 4K', 'سرد بصري معماري وتجاري', 'تصحيح ألوان وهندسة صوتية']
    }
  },
  {
    id: 'client-koshary-hend',
    category: 'commercial',
    isSampleDemo: false,
    youtubeId: 'Nx7BgVZ8_BY',
    youtubeUrl: 'https://youtu.be/Nx7BgVZ8_BY?si=5sMQfI4IIKvNxadg',
    thumbnail: 'https://i.ytimg.com/vi/Nx7BgVZ8_BY/hqdefault.jpg',
    previewStartSec: 0,
    previewEndSec: 60,
    aspectLabel: '16:9 · Commercial Food Cinema',
    title: {
      en: 'Koshary Hend — Appetite-Driven Cinema Commercial',
      ar: 'تصوير إعلان سينمائي يفتح النفس لمطعم كشري هند'
    },
    categoryLabel: { en: 'Commercial Production', ar: 'إعلان تجاري سينمائي' },
    summary: {
      en: 'Dynamic food cinematography engineered with close-up textures, warm highlights, and fast-paced editorial cuts that drive immediate appetite appeal.',
      ar: 'تصوير إعلاني سينمائي للمأكولات يعتمد على إبراز التفاصيل واللقطات القريبة والإيقاع التحريري السريع الجاذب للشهية والعملاء.'
    },
    productionNotes: {
      en: 'Produced by Raslan Media Production unit for Koshary Hend — combining sculpted culinary lighting with energetic pacing.',
      ar: 'إنتاج وحدة رسلان للإنتاج السينمائي لصالح مطعم كشري هند — إضاءة مخصصة للأطعمة وتوليف سريع الإيقاع.'
    },
    specs: {
      en: ['Culinary Macro Cinematography', 'Warm Specular Lighting', 'High-Energy Commercial Cut'],
      ar: ['تصوير ماكرو للمأكولات', 'إضاءة دافئة تبرز التفاصيل', 'مونتاج إعلاني سريع الإيقاع']
    }
  },
  {
    id: 'client-commercial-bts-short',
    category: 'social',
    isSampleDemo: false,
    isShort: true,
    youtubeId: 'GcUfFNkDR0g',
    youtubeUrl: 'https://youtube.com/shorts/GcUfFNkDR0g?si=8kLrDR4idLLfSDo5',
    thumbnail: 'https://i.ytimg.com/vi/GcUfFNkDR0g/hq2.jpg',
    previewStartSec: 0,
    previewEndSec: 60,
    aspectLabel: '9:16 · Vertical Short / BTS',
    title: {
      en: 'How We Shoot Eye-Catching Ads That Drive Sales (Behind the Scenes)',
      ar: 'إزاي بنصور إعلانات تجارية تخطف العين وتزود المبيعات؟ كواليس رسلان'
    },
    categoryLabel: { en: 'Social Reels & Commercial BTS', ar: 'كواليس الإنتاج ومحتوى 9:16' },
    summary: {
      en: 'Vertical 9:16 production breakdown revealing on-set camera discipline, lighting decisions, and conversion-focused commercial framing.',
      ar: 'مقطع رأسي (Shorts) يستعرض كواليس تجهيز الكاميرا والإضاءة وكيفية تحويل اللقطة إلى إعلان يخطف الانتباه ويزيد المبيعات.'
    },
    productionNotes: {
      en: 'Vertical YouTube Short showcasing real set methodology and sales-oriented visual framing from Raslan Production.',
      ar: 'مقطع عمودي من كواليس التصوير الفعلي يوضح فلسفة الفريق في ربط جودة الصورة بالنتائج البيعية.'
    },
    specs: {
      en: ['9:16 Vertical Format', 'On-Set Behind the Scenes', 'High-Retention Opening Hook'],
      ar: ['تنسيق عمودي 9:16', 'كواليس حقيقية من الموقع', 'بداية سريعة عالية الجاذبية']
    }
  },
  {
    id: 'sample-noir-perfume',
    category: 'product',
    isSampleDemo: true,
    thumbnail: '/assets/stills/still-commercial-bottle.webp',
    previewStartSec: 9.2,
    previewEndSec: 14.9,
    aspectLabel: '16:9 · Studio Demo Reel',
    title: {
      en: 'Noir Essence — Luxury Product Film (Sample Showcase)',
      ar: 'عطر نوار — فيلم منتج فاخر (نموذج عرض استوديو)'
    },
    categoryLabel: { en: 'Sample Studio Showcase', ar: 'نموذج عرض · فيديو منتج' },
    summary: {
      en: 'Macro glass refraction, controlled droplet impact, and dual cyan-amber key lighting on wet obsidian.',
      ar: 'تصوير ماكرو للزجاج والانعكاسات مع مؤثرات قطرات الماء وإضاءة متباينة بين السيان والعنبر.'
    },
    productionNotes: {
      en: 'Sample showcase reel demonstrating lighting precision, high-speed water dynamics, and commercial color finishing.',
      ar: 'نموذج استعراضي يبرز دقة الإضاءة وتصوير السوائل عالية السرعة والمعالجة اللونية الإعلانية.'
    },
    specs: {
      en: ['Sample Studio Reel', 'Macro Product Cinematography', 'High-Contrast Color Grade'],
      ar: ['عينة عرض استوديو', 'تصوير ماكرو للمنتجات', 'معالجة لونية عالية التباين']
    }
  },
  {
    id: 'sample-soundstage-campaign',
    category: 'campaign',
    isSampleDemo: true,
    thumbnail: '/assets/stills/still-soundstage.webp',
    previewStartSec: 2.3,
    previewEndSec: 6.4,
    aspectLabel: '16:9 · Studio Demo Reel',
    title: {
      en: 'Soundstage Dolly & Multi-Monitor Shoot (Sample Showcase)',
      ar: 'تصوير استوديو متكامل وعربة دوللي (نموذج عرض استوديو)'
    },
    categoryLabel: { en: 'Sample Studio Showcase', ar: 'نموذج عرض · حملة متكاملة' },
    summary: {
      en: 'Behind-the-camera studio orchestration showing overhead softboxes, dolly tracking, and live client monitoring.',
      ar: 'كواليس تنفيذ متكاملة داخل الاستوديو مع إضاءة علوية متدرجة ومسار حركة دوللي ومراقبة فورية.'
    },
    productionNotes: {
      en: 'Sample showcase illustrating RASLAN MEDIA studio direction and unified campaign capture.',
      ar: 'نموذج يوضح أسلوب رسلان ميديا في إدارة مواقع التصوير والإنتاج المتكامل للحملات.'
    },
    specs: {
      en: ['Sample Studio Reel', 'Dolly & Key-Light Rigging', 'Live Monitor Supervision'],
      ar: ['عينة عرض استوديو', 'مسار دوللي وإضاءة احترافية', 'متابعة فورية للشاشات']
    }
  },
  {
    id: 'sample-specular-stills',
    category: 'photography',
    isSampleDemo: true,
    thumbnail: '/assets/stills/still-director-monitor.webp',
    previewStartSec: 4.8,
    previewEndSec: 6.6,
    aspectLabel: 'Studio Stills · Demo Frame',
    title: {
      en: 'Precision Frame Composition Study (Sample Showcase)',
      ar: 'دراسة تكوين الكادر التجاري (نموذج عرض استوديو)'
    },
    categoryLabel: { en: 'Sample Studio Showcase', ar: 'نموذج عرض · فوتوغرافيا تجارية' },
    summary: {
      en: 'On-set framing calibration evaluating specular highlights, horizon symmetry, and reflective surface depth.',
      ar: 'معايرة دقيقة للكادر في الموقع لضبط الانعكاسات الضوئية وتوازن العمق والسطح العاكس.'
    },
    productionNotes: {
      en: 'Sample showcase demonstrating commercial still-frame discipline alongside motion capture.',
      ar: 'نموذج يوضح الانضباط البصري في التصوير التجاري وبناء التكوين قبل الاعتماد النهائي.'
    },
    specs: {
      en: ['Sample Studio Reel', 'Studio Reflection Control', 'Editorial Composition'],
      ar: ['عينة عرض استوديو', 'تحكم كامل بالانعكاسات', 'تكوين بصري تحريري']
    }
  }
];

export const PROCESS_STAGES: ProcessStage[] = [
  {
    number: '01',
    id: 'discover',
    accent: 'blue',
    title: { en: 'DISCOVER', ar: 'الاستكشاف' },
    tagline: { en: 'Idea · Brand · Audience · Direction', ar: 'الفكرة · العلامة · الجمهور · التوجه' },
    description: {
      en: 'Understanding the idea, brand identity, target audience, and strategic creative direction before a single frame is planned.',
      ar: 'فهم عميق للفكرة وهوية العلامة التجارية والجمهور المستهدف ورسم التوجه الإبداعي الملائم قبل بدء التخطيط.'
    }
  },
  {
    number: '02',
    id: 'produce',
    accent: 'cyan',
    title: { en: 'PRODUCE', ar: 'الإنتاج' },
    tagline: { en: 'Planning · Filming · Lighting · Execution', ar: 'التخطيط · التصوير · الإضاءة · التنفيذ' },
    description: {
      en: 'Precision pre-production planning, on-set cinematography, sculpted lighting, and disciplined production execution.',
      ar: 'تخطيط إنتاجي محكم، تصوير سينمائي احترافي، تصميم إضاءة دقيق، وتنفيذ منضبط في مواقع التصوير.'
    }
  },
  {
    number: '03',
    id: 'create',
    accent: 'orange',
    title: { en: 'CREATE', ar: 'الإبداع والتشكيل' },
    tagline: { en: 'Editing · Color Grading · Sound · Polish', ar: 'المونتاج · تصحيح الألوان · الصوت · الصقل' },
    description: {
      en: 'Frame-by-frame editorial shaping, cinema color grading, custom sound design, and visual refinement.',
      ar: 'صياغة المونتاج إطاراً بإطار، تصحيح الألوان السينمائي، تصميم المؤثرات الصوتية، وصقل التفاصيل البصرية.'
    }
  },
  {
    number: '04',
    id: 'deliver',
    accent: 'magenta',
    title: { en: 'DELIVER', ar: 'التسليم النهائي' },
    tagline: { en: 'Mastering · Quality Control · Launch', ar: 'النسخ النهائية · فحص الجودة · الإطلاق' },
    description: {
      en: 'Final mastering, rigorous frame-accurate quality control, and delivery tailored for every screen and campaign platform.',
      ar: 'التصدير النهائي، مراجعة دقيقة للجودة في كل إطار، وتسليم النسخ المهيأة لكل منصة وشاشة عرض.'
    }
  }
];
