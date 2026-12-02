import type { ServiceArticleData } from '../types/cinematic';

export const SERVICE_ARTICLES: ServiceArticleData[] = [
  {
    slug: 'cinematic-production',
    serviceId: 'cinematic-production',
    categoryKey: 'production',
    accent: 'blue',
    heroImage: '/assets/stills/still-camera.webp',
    readTime: { en: '6 min guide', ar: '٦ دقائق قراءة' },
    badge: { en: 'SERVICE GUIDE 01 · CINEMATIC PRODUCTION', ar: 'دليل الخدمة ٠١ · الإنتاج السينمائي' },
    title: {
      en: 'Cinematic Production: Transforming Brand Vision Into 4K Motion Cinema',
      ar: 'الإنتاج السينمائي: كيف نحوّل رؤية علامتك التجارية إلى فيلم سينمائي 4K'
    },
    lead: {
      en: 'A complete guide to RASLAN MEDIA full-scale film production—camera systems, lighting architecture, set direction, and cinema mastering.',
      ar: 'دليل شامل لمنهجية رسلان ميديا في الإنتاج السينمائي الكامل: الكاميرات السينمائية، هندسة الإضاءة، إدارة الموقع، وتسليم الماستر بدقة 4K.'
    },
    directAnswerTitle: {
      en: 'Direct Summary & Service Overview',
      ar: 'إجابة مباشرة وخلاصة عرض الخدمة'
    },
    directAnswer: {
      en: 'Cinematic Production at RASLAN MEDIA combines high-dynamic-range cinema cameras, intentional prime optics, controlled studio or architectural lighting, and disciplined on-set direction to create flagship films that position your brand above standard agency video.',
      ar: 'تجمع خدمة الإنتاج السينمائي في رسلان ميديا بين كاميرات السينما عالية المدى الديناميكي، والعدسات السينمائية الدقيقة، والإضاءة الموجهة، والإخراج الاحترافي في الموقع لإنتاج أفلام رئيسية تمنح علامتك التجارية هيبة بصرية لا تُنسى.'
    },
    featuresTitle: { en: '1. Comprehensive Service Advantages', ar: '١. المميزات المتكاملة لخدمة الإنتاج السينمائي' },
    features: [
      {
        title: { en: 'Cinema-Grade Optical & Sensor Depth', ar: 'عمق بصري وعدسات سينمائية احترافية' },
        detail: {
          en: 'Rich skin tones, controlled highlight roll-off, and shallow depth-of-field tailored to each narrative mood.',
          ar: 'معالجة دقيقة لدرجات البشرة والظلال والإضاءات العالية مع عزل سينمائي يمنح كل كادر ثقله الفني.'
        }
      },
      {
        title: { en: 'Choreographed Camera Movement', ar: 'حركة كاميرا مدروسة ومصممة للمشهد' },
        detail: {
          en: 'Dolly tracks, gimbal motion, and disciplined framing transitions that guide viewer emotion without shaky distraction.',
          ar: 'استخدام مسارات الدوللي وأنظمة التثبيت لإنتاج حركة سلسة تقود عين المشاهد بسلاسة داخل الحدث.'
        }
      },
      {
        title: { en: 'Sculpted Multi-Point Lighting', ar: 'هندسة إضاءة متعددة الطبقات' },
        detail: {
          en: 'Key, rim, and practical ambient lighting calibrated for studio soundstages or real estate and outdoor locations.',
          ar: 'إضاءة رئيسية وجانبية وتكميلية معايرة بدقة سواء داخل الاستوديوهات أو المواقع المعمارية والخارجية.'
        }
      },
      {
        title: { en: 'Dedicated Crew & On-Set Supervision', ar: 'إدارة طاقم وتنفيذ ميداني منضبط' },
        detail: {
          en: 'Director, DOP, gaffer, and focus control working in tight coordination with live client village monitoring.',
          ar: 'فريق متكامل من المخرج ومدير التصوير والإضاءة مع شاشات متابعة فورية تتيح لك المراجعة أثناء التصوير.'
        }
      }
    ],
    workflowTitle: { en: '2. Numbered Execution Workflow', ar: '٢. طريقة التنفيذ المرقمة' },
    workflowSteps: [
      {
        title: { en: '01 — Concept Alignment & Director Treatment', ar: '٠١ — مواءمة الفكرة والمعالجة الإخراجية' },
        detail: {
          en: 'We define visual tone, target audience, shot list, location scouting, and lens philosophy before shoot day.',
          ar: 'نحدد الطابع البصري، قائمة اللقطات، معاينة الموقع، واختيار العدسات قبل بدء التصوير.'
        }
      },
      {
        title: { en: '02 — Pre-Lighting & Camera Prep', ar: '٠٢ — تحضير الكاميرات وتأسيس الإضاءة' },
        detail: {
          en: 'Rigging lighting grids, calibrating color temperature, and testing camera paths to maximize shoot-day efficiency.',
          ar: 'توزيع وحدات الإضاءة وموازنة درجات حرارة اللون واختبار مسارات الكاميرا لضمان سلاسة يوم التصوير.'
        }
      },
      {
        title: { en: '03 — On-Set Principal Cinematography', ar: '٠٣ — التصوير السينمائي الأساسي في الموقع' },
        detail: {
          en: 'Executing scenes with live monitor review so every framing decision meets the creative brief.',
          ar: 'تنفيذ اللقطات مع المراجعة المباشرة على شاشات المونيتور لضمان مطابقة كل مشهد للرؤية المتفق عليها.'
        }
      },
      {
        title: { en: '04 — Editorial Assembly, Grading & Mastering', ar: '٠٤ — المونتاج، تصحيح الألوان، وتسليم الماستر' },
        detail: {
          en: 'Assembling the narrative cut, applying cinema color science, sound design, and delivering 4K master files.',
          ar: 'توليف القصة البصرية، تطبيق التدريج اللوني السينمائي، تصميم الصوت، وتسليم النسخ النهائية بدقة 4K.'
        }
      }
    ],
    midBannerTitle: {
      en: 'Planning a Flagship Film or Brand Launch?',
      ar: 'هل تخطط لإطلاق فيلم رئيسي أو إعلان سينمائي لعلامتك؟'
    },
    midBannerSub: {
      en: 'Consult directly with the RASLAN MEDIA production team on crew size, locations, and shoot architecture.',
      ar: 'تواصل مباشرة مع فريق إنتاج رسلان ميديا لمناقشة فكرة الفيلم وخطة التصوير الأنسب لمشروعك.'
    },
    tiersTitle: { en: '3. Execution Scope & Tier Comparison', ar: '٣. مقارنة مستويات ونطاقات التنفيذ' },
    tiersColumns: {
      en: ['Scope Element', 'Studio Essential', 'Commercial Cinema', 'Flagship Production'],
      ar: ['عنصر التنفيذ', 'النطاق الأساسي', 'الإنتاج الإعلاني', 'الإنتاج السينمائي المتكامل']
    },
    tiersRows: [
      {
        en: ['Camera Package', 'Single 4K Cinema Rig', '4K Cinema + Stabilizer', 'Multi-Cam 4K/6K + Dolly Rig'],
        ar: ['باقة الكاميرا', 'كاميرا 4K سينمائية واحدة', 'كاميرا 4K + مثبت حركة احترافي', 'تصوير متعدد الكاميرات + مسار دوللي']
      },
      {
        en: ['Lighting Design', 'Focused Key & Fill Setup', 'Multi-Zone Studio / Location', 'Full Grip & Cinematic Lighting Grid'],
        ar: ['هندسة الإضاءة', 'إضاءة رئيسية وتكميلية مركزة', 'إضاءة متعددة المناطق للموقع', 'شبكة إضاءة سينمائية متكاملة']
      },
      {
        en: ['Post & Grading', 'Clean Edit & Balanced Look', 'Full Color Grade + Sound Mix', 'Multi-Node Cinema Grade + SFX + Cutdowns'],
        ar: ['ما بعد الإنتاج', 'مونتاج متقن وتوازن لوني', 'تصحيح ألوان كامل + مكساج صوتي', 'تدريج لوني متقدم + مؤثرات صوتية + نسخ متعددة']
      },
      {
        en: ['Deliverables', '1 Master Film', 'Master + 2 Social Cutdowns', 'Master + Multi-Aspect Campaign Suite'],
        ar: ['المخرجات النهائية', 'فيلم رئيسي واحد', 'فيلم رئيسي + نسختان للمنصات', 'فيلم رئيسي + حزمة مقاسات كاملة للحملات']
      }
    ],
    showcaseTitle: {
      en: '4. Real Studio Application: Capital Link 4K Commercial',
      ar: '٤. تطبيق عملي حقيقي: إعلان Capital Link للتطوير العقاري 4K'
    },
    showcaseBody: {
      en: 'Explore how RASLAN MEDIA executed architectural framing, smooth pacing, and 4K visual clarity in our flagship commercial film for Capital Link Real Estate inside Our Work.',
      ar: 'شاهد كيف طبّق فريقنا هذه المنهجية في الإعلان التجاري السينمائي لشركة Capital Link للتطوير العقاري بدقة 4K داخل صفحة سابقة أعمالنا.'
    },
    showcaseWorkUrl: '/work.html#flagship',
    guaranteesTitle: { en: '5. Quality & Transparency Standards', ar: '٥. ضمانات الجودة والشفافية' },
    guarantees: {
      en: [
        'Pre-approved shot list and director treatment before shoot execution begins.',
        'Frame-accurate 4K visual inspection prior to final delivery.',
        'Structured revision checkpoints covering rough cut, grade, and sound.',
        'Clean master handover formatted for cinema, web, and broadcast playback.'
      ],
      ar: [
        'اعتماد قائمة اللقطات والمعالجة الإخراجية مسبقاً قبل بدء التصوير.',
        'فحص جودة دقيق إطاراً بإطار بدقة 4K قبل تسليم الماستر النهائي.',
        'مراحل مراجعة واضحة للمونتاج المبدئي، التصحيح اللوني، والمكساج.',
        'تسليم ملفات منظمة وجاهزة للعرض على جميع الشاشات والمنصات.'
      ]
    },
    faqs: [
      {
        q: { en: 'What makes cinematic production different from standard video shooting?', ar: 'ما الفرق بين الإنتاج السينمائي والتصوير التجاري التقليدي؟' },
        a: {
          en: 'Cinematic production prioritizes controlled light ratios, intentional lens selection, deliberate camera choreography, and calibrated color grading rather than flat ambient lighting and handheld point-and-shoot coverage.',
          ar: 'الإنتاج السينمائي يعتمد على التحكم الكامل في نسب الإضاءة، واختيار العدسات، وحركة الكاميرا المخطط لها، والتدريج اللوني الاحترافي لصناعة عمق وهوية بصرية فارقة.'
        }
      },
      {
        q: { en: 'Can shoots take place both in-studio and on location?', ar: 'هل يتم التصوير داخل الاستوديو أم في مواقع العمل والمشاريع؟' },
        a: {
          en: 'Yes. We execute controlled shoots in dedicated soundstages as well as architectural, hospitality, retail, and outdoor locations.',
          ar: 'نعم، ننفذ التصوير في الاستوديوهات المجهزة أو في المواقع المعمارية والمطاعم والمقرات التجارية والمواقع الخارجية حسب طبيعة المشروع.'
        }
      },
      {
        q: { en: 'Do you handle script and concept development as well?', ar: 'هل تشمل الخدمة كتابة الفكرة والسيناريو قبل التصوير؟' },
        a: {
          en: 'Yes, every cinematic project starts with alignment on narrative flow, key messaging, and visual storyboard/treatment.',
          ar: 'نعم، تبدأ كل عملية إنتاج ببناء الفكرة والرسالة التسويقية وإعداد المعالجة البصرية قبل يوم التصوير.'
        }
      },
      {
        q: { en: 'Which aspect ratios can be delivered from a single shoot?', ar: 'هل يمكن تسليم مقاسات عرض متعددة من نفس يوم التصوير؟' },
        a: {
          en: 'We frame consciously during production to support both 16:9 widescreen masters and vertical 9:16 campaign adaptations when specified in scope.',
          ar: 'نراعي في الكادر إمكانية إخراج الماستر العرضي 16:9 مع نسخ رأسية 9:16 للمنصات عند الاتفاق عليها في نطاق العمل.'
        }
      },
      {
        q: { en: 'How do we book or scope a shoot with RASLAN MEDIA?', ar: 'كيف نبدأ التعاقد وتحديد نطاق التصوير معكم؟' },
        a: {
          en: 'Use the WhatsApp consultation button or submit your Production Brief on our Contact page with your location, timeline, and references.',
          ar: 'يمكنك التواصل مباشرة عبر زر الواتساب أو تعبئة نموذج ملخص المشروع في صفحة تواصل معنا.'
        }
      }
    ],
    relatedSlugs: ['creative-direction', 'commercial-video-production', 'brand-campaign-production'],
    whatsappMessage: {
      en: 'Hello RASLAN MEDIA, I read the Cinematic Production guide and would like to discuss a cinematic film production.',
      ar: 'مرحباً رسلان ميديا، اطلعت على مقال خدمة الإنتاج السينمائي وأرغب في الاستفسار عن تنفيذ عمل سينمائي لمشروعي.'
    }
  },
  {
    slug: 'commercial-video-production',
    serviceId: 'commercial-video',
    categoryKey: 'production',
    accent: 'cyan',
    heroImage: '/assets/stills/still-director-monitor.webp',
    readTime: { en: '6 min guide', ar: '٦ دقائق قراءة' },
    badge: { en: 'SERVICE GUIDE 02 · COMMERCIAL VIDEO', ar: 'دليل الخدمة ٠٢ · الفيديو الإعلاني' },
    title: {
      en: 'Commercial Video Production: Engineered to Capture Attention & Drive Action',
      ar: 'إنتاج الفيديو الإعلاني: إعلانات مصممة لخطف الانتباه وتحقيق نتائج بيعية'
    },
    lead: {
      en: 'How RASLAN MEDIA plans, shoots, and finishes commercial brand and product films that perform across digital campaigns and screens.',
      ar: 'كيف نخطط ونصور وننتج إعلانات تجارية للعلامات والمنتجات والمطاعم والعقارات تجمع بين الفخامة والجاذبية الإعلانية.'
    },
    directAnswerTitle: { en: 'Direct Summary & Service Overview', ar: 'إجابة مباشرة وخلاصة عرض الخدمة' },
    directAnswer: {
      en: 'Commercial Video Production focuses on turning your product value proposition into a concise, high-impact film—built around opening visual hooks, tactile close-ups, clear pacing, and polished finishing designed for conversion.',
      ar: 'تركز خدمة إنتاج الفيديو الإعلاني على تحويل ميزة منتجك أو خدمتك إلى فيلم إعلاني مكثف وعالي التأثير يبدأ بخطاف بصري قوي ويبرز تفاصيل المنتج بإيقاع يحفز المشاهد على اتخاذ قرار.'
    },
    featuresTitle: { en: '1. Comprehensive Commercial Advantages', ar: '١. المميزات المتكاملة لإنتاج الفيديو الإعلاني' },
    features: [
      {
        title: { en: 'Conversion-Minded Storytelling', ar: 'سرد بصري يخدم الهدف البيعي' },
        detail: {
          en: 'Every shot reinforces brand credibility and product appeal within the crucial opening seconds.',
          ar: 'كل لقطة مصممة لتعزيز الثقة في العلامة وإبراز قيمة المنتج منذ الثواني الأولى.'
        }
      },
      {
        title: { en: 'Tactile Product & Culinary Close-Ups', ar: 'لقطات قريبة تبرز الخامة والشهية' },
        detail: {
          en: 'Macro lenses, controlled specular highlights, and dynamic motion accents make products irresistible on screen.',
          ar: 'عدسات ماكرو وإضاءة مدروسة للانعكاسات والحركة تجعل تفاصيل المنتج أو الطعام تنبض بالحياة.'
        }
      },
      {
        title: { en: 'Live Director Monitor Review', ar: 'متابعة فورية للكادر أثناء التصوير' },
        detail: {
          en: 'Verify product angles, typography safe zones, and framing accuracy right on set.',
          ar: 'مراجعة مباشرة لزوايا المنتج ومساحات النصوص الإعلانية على شاشات التصوير قبل الانتقال للقطة التالية.'
        }
      },
      {
        title: { en: 'Multi-Platform Ad Deliverables', ar: 'نسخ مهيأة لمنصات الإعلانات' },
        detail: {
          en: 'Master commercial cuts paired with short hook variations suited for paid media testing.',
          ar: 'نسخة رئيسية متكاملة مع مقتطفات سريعة ومقدمات بديلة تناسب اختبارات الحملات الممولة.'
        }
      }
    ],
    workflowTitle: { en: '2. Numbered Execution Workflow', ar: '٢. طريقة التنفيذ المرقمة' },
    workflowSteps: [
      {
        title: { en: '01 — Commercial Brief & Hook Strategy', ar: '٠١ — دراسة الرسالة البيعية والخطاف الافتتاحي' },
        detail: {
          en: 'Clarifying target buyer, offer focus, and the first 3-second visual hook.',
          ar: 'تحديد الجمهور المستهدف، الرسالة الأساسية، وأقوى لقطة افتتاحية للثواني الثلاث الأولى.'
        }
      },
      {
        title: { en: '02 — Set Styling & Lighting Calibration', ar: '٠٢ — تنسيق الموقع ومعايرة الإضاءة التجارية' },
        detail: {
          en: 'Preparing product props, surfaces, and directional lighting for peak visual clarity.',
          ar: 'تجهيز الخلفيات والأسطح العاكسة والإضاءة الموجهة لإظهار المنتج في أفضل صورة.'
        }
      },
      {
        title: { en: '03 — Precision Filming & Motion Capture', ar: '٠٣ — التصوير المتقن وحركة اللقطات' },
        detail: {
          en: 'Capturing hero angles, crisp transitions, and supplementary B-roll textures.',
          ar: 'تصوير الزوايا البطلة واللقطات الانتقالية السريعة والتفاصيل الداعمة.'
        }
      },
      {
        title: { en: '04 — Ad Cut, Sound Impact & Delivery', ar: '٠٤ — المونتاج الإعلاني والتصميم الصوتي والتسليم' },
        detail: {
          en: 'Tight pacing, crisp sound cues, subtle supers, and ready-to-launch campaign files.',
          ar: 'مونتاج مشدود الإيقاع مع مؤثرات صوتية وتصحيح لوني وتسليم ملفات جاهزة للنشر.'
        }
      }
    ],
    midBannerTitle: {
      en: 'Need an Ad Film That Stops the Scroll & Elevates Sales?',
      ar: 'تريد إعلاناً تجارياً يخطف العين ويدعم مبيعاتك؟'
    },
    midBannerSub: {
      en: 'Speak with our commercial directors on WhatsApp to plan your upcoming product or restaurant film.',
      ar: 'تحدث مع فريق رسلان ميديا الآن عبر واتساب لتخطيط إعلانك التجاري القادم.'
    },
    tiersTitle: { en: '3. Commercial Production Comparison', ar: '٣. مقارنة باقات ونطاقات الفيديو الإعلاني' },
    tiersColumns: {
      en: ['Dimension', 'Single Product Ad', 'Brand Hero Commercial', 'Multi-Product Campaign'],
      ar: ['العنصر', 'إعلان منتج فردي', 'فيلم إعلاني رئيسي', 'حملة منتجات متعددة']
    },
    tiersRows: [
      {
        en: ['Runtime Target', '15–30 Seconds', '30–60 Seconds', '60s Hero + 3×15s Cutdowns'],
        ar: ['مدة الفيلم', '١٥ – ٣٠ ثانية', '٣٠ – ٦٠ ثانية', 'فيلم ٦٠ ثانية + ٣ إعلانات ١٥ ثانية']
      },
      {
        en: ['Visual Hook Variants', '1 Opening Hook', '2 Opening Hooks', '3+ A/B Testing Hooks'],
        ar: ['بدائل البداية', 'افتتاحية واحدة', 'افتتاحيتان للاختبار', '٣ افتتاحيات وأكثر للحملات الممولة']
      },
      {
        en: ['Sound & Voice', 'Music + SFX Mix', 'Voiceover / Music / SFX', 'Full Sound Design + VO + Subtitles'],
        ar: ['الصوت والتعليق', 'موسيقى + مؤثرات صوتية', 'تعليق صوتي + مكساج كامل', 'تصميم صوتي شامل + ترجمة نصية']
      }
    ],
    showcaseTitle: {
      en: '4. Real Client Example: Koshary Hend Cinema Ad',
      ar: '٤. مثال حقيقي من أعمالنا: إعلان مطعم كشري هند السينمائي'
    },
    showcaseBody: {
      en: 'Watch our real commercial film for Koshary Hend on the Our Work page to see how lighting, macro food framing, and rhythm combine in practice.',
      ar: 'شاهد إعلان مطعم كشري هند الفعلي في صفحة سابقة أعمالنا لترى تطبيق الإضاءة وتصوير التفاصيل والإيقاع الإعلاني على أرض الواقع.'
    },
    showcaseWorkUrl: '/work.html#examples',
    guaranteesTitle: { en: '5. Commercial Quality Guarantees', ar: '٥. ضمانات الجودة والشفافية' },
    guarantees: {
      en: [
        'Safe-zone framing compliant with Meta, TikTok, and YouTube overlays.',
        'Color accuracy preserving real brand packaging and product hues.',
        'Clear milestone sign-off from storyboard through final audio mix.',
        'Clean audio stems and unbranded masters available upon agreement.'
      ],
      ar: [
        'تصميم الكادرات بما يراعي مناطق الأمان لأزرار ونصوص منصات الإعلانات.',
        'دقة لونية تحافظ على الألوان الحقيقية للمنتج وهوية العلامة.',
        'مراحل اعتماد واضحة من الفكرة وحتى المكساج والتصدير النهائي.',
        'تسليم نسخ نظيفة ونسخ مخصصة حسب الاتفاق.'
      ]
    },
    faqs: [
      {
        q: { en: 'How long should a digital commercial video be?', ar: 'ما هي المدة المثالية لفيديو الإعلان التجاري؟' },
        a: {
          en: 'Most performance campaigns thrive with a 15–30 second punchy ad supported by a 45–60 second flagship storytelling cut.',
          ar: 'تتفوق الإعلانات المكثفة غالباً بين ١٥ و٣٠ ثانية للأداء المباشر، مع نسخة رئيسية بين ٤٥ و٦٠ ثانية لسرد قصة العلامة.'
        }
      },
      {
        q: { en: 'Can we test multiple hooks from the same shoot day?', ar: 'هل يمكن تصوير أكثر من بداية (Hook) في نفس يوم التصوير؟' },
        a: {
          en: 'Yes, planning 2–3 distinct opening shots during pre-production lets your marketing team A/B test ad creatives effortlessly.',
          ar: 'بالتأكيد، التخطيط المسبق لتصوير ٢–٣ بدايات مختلفة يمكّن فريق التسويق من اختبار الأداء دون إعادة التصوير.'
        }
      },
      {
        q: { en: 'Do you shoot restaurants, real estate, and physical products?', ar: 'هل تغطون قطاعات المطاعم والعقارات والمنتجات الاستهلاكية؟' },
        a: {
          en: 'Yes—as shown in our Capital Link 4K real estate ad and Koshary Hend commercial, we tailor lighting and motion to each industry.',
          ar: 'نعم، وكما يظهر في أعمالنا الحقيقية مثل Capital Link العقاري ومطعم كشري هند، نخصص المعدات والإضاءة لكل قطاع.'
        }
      },
      {
        q: { en: 'Can motion text or pricing callouts be included cleanly?', ar: 'هل يمكن إضافة نصوص وعناوين متحركة باحترافية؟' },
        a: {
          en: 'Yes, clean editorial typography and motion graphics are integrated during post-production without cluttering the footage.',
          ar: 'نعم، يتم تصميم خطوط وعناصر موشن جرافيك نظيفة ومتناسقة مع هوية العلامة أثناء المونتاج.'
        }
      },
      {
        q: { en: 'How fast can a commercial project start?', ar: 'كم يستغرق التحضير لبدء التصوير؟' },
        a: {
          en: 'Share your brief via WhatsApp or our Contact page and we outline the pre-production timeline right away.',
          ar: 'أرسل تفاصيل مشروعك عبر واتساب أو صفحة التواصل لنحدد الجدول الزمني للتجهيز والتصوير فوراً.'
        }
      }
    ],
    relatedSlugs: ['cinematic-production', 'professional-video-editing', 'social-media-content-production'],
    whatsappMessage: {
      en: 'Hello RASLAN MEDIA, I would like a consultation for Commercial Video Production.',
      ar: 'مرحباً رسلان ميديا، أرغب في استشارة حول خدمة إنتاج الفيديو الإعلاني.'
    }
  },
  {
    slug: 'professional-video-editing',
    serviceId: 'video-editing',
    categoryKey: 'post-ai',
    accent: 'purple',
    heroImage: '/assets/stills/still-color-suite.webp',
    readTime: { en: '6 min guide', ar: '٦ دقائق قراءة' },
    badge: { en: 'SERVICE GUIDE 03 · POST-PRODUCTION', ar: 'دليل الخدمة ٠٣ · المونتاج وما بعد الإنتاج' },
    title: {
      en: 'Professional Video Editing: Precision Pacing, Cinema Color & Sound Design',
      ar: 'المونتاج الاحترافي وما بعد الإنتاج: إيقاع بصري، تصحيح ألوان، وهندسة صوتية'
    },
    lead: {
      en: 'Inside the finishing suite: transforming raw camera footage into cohesive, emotionally sharp cinema masters.',
      ar: 'رحلة تحويل اللقطات الخام داخل جناح ما بعد الإنتاج إلى عمل متماسك الألوان والإيقاع والصوت.'
    },
    directAnswerTitle: { en: 'Direct Summary & Service Overview', ar: 'إجابة مباشرة وخلاصة عرض الخدمة' },
    directAnswer: {
      en: 'Professional Video Editing at RASLAN MEDIA goes far beyond cutting clips together—it encompasses story rhythm, multi-node color grading, sound layering, clean motion titles, and multi-format mastering.',
      ar: 'المونتاج في رسلان ميديا يتجاوز مجرد قص اللقطات؛ بل يشمل صياغة الإيقاع البصري، تصحيح الألوان السينمائي، بناء الطبقات الصوتية، دمج العناوين الحركية، وتصدير الماستر المتوافق مع كل شاشة.'
    },
    featuresTitle: { en: '1. Comprehensive Editing & Finishing Advantages', ar: '١. مميزات المونتاج الاحترافي وما بعد الإنتاج' },
    features: [
      {
        title: { en: 'Narrative & Retention Pacing', ar: 'إيقاع تحريري يحافظ على الانتباه' },
        detail: {
          en: 'Frame-accurate cuts synced to breath, motion velocity, and musical transients.',
          ar: 'توقيت دقيق للقطات متزامن مع الحركة والإيقاع الموسيقي دون ملل أو تشتيت.'
        }
      },
      {
        title: { en: 'Multi-Node Cinema Color Grading', ar: 'تصحيح ألوان سينمائي متعدد المراحل' },
        detail: {
          en: 'Matching exposure across cameras, sculpting contrast curves, and establishing an unmistakable visual palette.',
          ar: 'موازنة التعريض بين الكاميرات وضبط منحنيات التباين وبناء هوية لونية موحدة للعمل.'
        }
      },
      {
        title: { en: 'Layered Sound Design & Mixing', ar: 'هندسة ومكساج صوتي متكامل' },
        detail: {
          en: 'Clean dialogue leveling, risers, foley accents, and balanced loudness compliant with broadcast/social specs.',
          ar: 'تصفية الصوت البشري ودمج المؤثرات الانتقالية وموازنة مستويات الصوت للمنصات.'
        }
      },
      {
        title: { en: 'Editorial Motion & Cleanup', ar: 'تنظيف بصري وموشن جرافيك راقٍ' },
        detail: {
          en: 'Subtle speed ramping, stabilization, sensor cleanup, and crisp lower-thirds.',
          ar: 'معالجة الاهتزاز وتنعيم السرعات وإزالة العناصر غير المرغوبة وتصميم نصوص أنيقة.'
        }
      }
    ],
    workflowTitle: { en: '2. Numbered Post-Production Pipeline', ar: '٢. خطوات ما بعد الإنتاج المرقمة' },
    workflowSteps: [
      {
        title: { en: '01 — Footage Ingest, Sync & Selects', ar: '٠١ — فرز المواد ومزامنة الصوت والصورة' },
        detail: {
          en: 'Organizing raw camera reels, syncing multi-track audio, and curating peak takes.',
          ar: 'تنظيم اللقطات الخام ومزامنة المسارات الصوتية واختيار أقوى الأداءات والزوايا.'
        }
      },
      {
        title: { en: '02 — Assembly & Rhythm Rough Cut', ar: '٠٢ — بناء القصة والنسخة المبدئية' },
        detail: {
          en: 'Locking narrative structure, hook timing, and core pacing for client review.',
          ar: 'ترتيب الهيكل السردي وتوقيت البداية والإيقاع العام لمراجعته واعتماده.'
        }
      },
      {
        title: { en: '03 — Color Grading & Motion Polish', ar: '٠٣ — تصحيح الألوان واللمسات الحركية' },
        detail: {
          en: 'Calibrating look development across calibrated scopes and integrating graphics.',
          ar: 'معايرة الألوان عبر مؤشرات قياس دقيقة ودمج العناوين والمؤثرات البصرية.'
        }
      },
      {
        title: { en: '04 — Sound Mastering & Multi-Aspect Export', ar: '٠٤ — المكساج الصوتي والتصدير النهائي' },
        detail: {
          en: 'Final audio leveling, frame-by-frame QC, and clean encoding for each target channel.',
          ar: 'موازنة الصوت النهائية ومراجعة الجودة وتصدير النسخ لكل منصة مطلوبة.'
        }
      }
    ],
    midBannerTitle: {
      en: 'Already Filmed Footage That Needs Cinema-Level Finishing?',
      ar: 'لديك مادة مصورة وتحتاج إلى مونتاج وتلوين بمستوى سينمائي؟'
    },
    midBannerSub: {
      en: 'Send us your raw footage overview on WhatsApp to turn existing clips into a cohesive master cut.',
      ar: 'شاركنا تفاصيل اللقطات المصورة عبر واتساب لتحويلها إلى فيلم أو إعلان متكامل الإيقاع والألوان.'
    },
    tiersTitle: { en: '3. Post-Production Scope Comparison', ar: '٣. مقارنة مستويات المونتاج وما بعد الإنتاج' },
    tiersColumns: {
      en: ['Finishing Layer', 'Clean Editorial Cut', 'Commercial Finishing', 'Full Post Suite'],
      ar: ['مرحلة المعالجة', 'مونتاج تحريري', 'معالجة إعلانية كاملة', 'جناح ما بعد الإنتاج الشامل']
    },
    tiersRows: [
      {
        en: ['Color Work', 'Rec.709 Balance & Match', 'Custom Look & Skin Sculpting', 'Multi-Node Cinema Grade + Shot Matching'],
        ar: ['تصحيح الألوان', 'موازنة لونية أساسية', 'طابع لوني مخصص وتوازن البشرة', 'تدريج سينمائي متعدد العقد وتوحيد اللقطات']
      },
      {
        en: ['Audio Post', 'Music + Clean Dialogue', 'Music + SFX + Dialogue EQ', 'Full Foley, Risers, Mastering (-14 LUFS)'],
        ar: ['هندسة الصوت', 'موسيقى + تنقية الحوار', 'موسيقى + مؤثرات + معالجة الحوار', 'تصميم صوتي شامل ومكساج معاير للمنصات']
      },
      {
        en: ['Aspect Masters', '1 Primary Format', '2 Formats (16:9 + 9:16)', 'Full Multi-Platform Export Kit'],
        ar: ['مقاسات التصدير', 'مقاس واحد أساسي', 'مقاسان (عرضي + عمودي)', 'حزمة تصدير شاملة لكل المنصات']
      }
    ],
    showcaseTitle: {
      en: '4. Finishing Across Our Real Productions',
      ar: '٤. نتيجة المونتاج وتصحيح الألوان في أعمالنا'
    },
    showcaseBody: {
      en: 'Compare the editorial contrast between the sleek architectural pacing of Capital Link 4K and the rapid culinary rhythm of Koshary Hend on our Work page.',
      ar: 'لاحظ التنوع في الإيقاع البصري والتدريج اللوني بين هدوء وفخامة إعلان Capital Link وإيقاع إعلان كشري هند السريع في صفحة سابقة أعمالنا.'
    },
    showcaseWorkUrl: '/work.html',
    guaranteesTitle: { en: '5. Editorial Quality Guarantees', ar: '٥. ضمانات الجودة والدقة' },
    guarantees: {
      en: [
        'Zero flash frames, audio clipping, or jarring exposure jumps.',
        'Structured timecoded feedback rounds so revisions stay clear and fast.',
        'Consistent aspect ratio protection ensuring text stays readable everywhere.',
        'Safe project archiving during active production windows.'
      ],
      ar: [
        'خلو الماستر النهائي من الأخطاء الإطارية أو تشوه الصوت أو قفزات الإضاءة.',
        'مراجعات دقيقة مرتبطة بالتوقيت الزمني لتسريع التعديلات.',
        'حماية مناطق النصوص عبر جميع مقاسات الشاشات.',
        'أرشفة آمنة لمشروع المونتاج طوال فترة العمل والاعتماد.'
      ]
    },
    faqs: [
      {
        q: { en: 'Can RASLAN MEDIA edit raw footage shot by another crew?', ar: 'هل يمكنكم تنفيذ المونتاج وتصحيح الألوان لمواد مصورة مسبقاً؟' },
        a: {
          en: 'Yes, we regularly receive Log/RAW or Rec.709 footage from external teams and handle full assembly, grading, and sound mixing.',
          ar: 'نعم، نستقبل الملفات الخام من فرق تصوير خارجية ونتولى التوليف وتصحيح الألوان والهندسة الصوتية بالكامل.'
        }
      },
      {
        q: { en: 'How do you handle client feedback and revisions?', ar: 'كيف تتم مراجعة التعديلات أثناء المونتاج؟' },
        a: {
          en: 'We provide structured draft previews where you note exact timecodes so every adjustment is applied precisely.',
          ar: 'نرسل نسخ مراجعة منظمة لتسجيل الملاحظات بالدقيقة والثانية وتنفيذها بدقة.'
        }
      },
      {
        q: { en: 'Do you include Arabic and English subtitles or kinetic text?', ar: 'هل يشمل العمل إضافة الترجمة والنصوص الحركية؟' },
        a: {
          en: 'Yes, both clean editorial subtitles and bespoke animated motion typography are available.',
          ar: 'نعم، ندعم الترجمة النصية الواضحة وتصميم العناوين الحركية بالعربية والإنجليزية.'
        }
      },
      {
        q: { en: 'What codecs do you deliver?', ar: 'ما هي صيغ التسليم النهائية المتاحة؟' },
        a: {
          en: 'We deliver high-bitrate H.264/H.265 web masters as well as Apple ProRes masters when requested.',
          ar: 'نسلّم ملفات MP4 عالية الجودة للمنصات بالإضافة إلى نسخ ProRes عند الطلب.'
        }
      },
      {
        q: { en: 'Can you adapt one film into multiple social formats?', ar: 'هل يمكن تكييف فيلم واحد إلى مقاسات ريلز وشورتس؟' },
        a: {
          en: 'Yes, re-framing, custom title repositioning, and pacing cutdowns for 9:16, 4:5, and 16:9 are part of our finishing workflow.',
          ar: 'نعم، نعيد ضبط تكوين اللقطات والنصوص لتناسب مقاسات 9:16 و4:5 و16:9.'
        }
      }
    ],
    relatedSlugs: ['cinematic-production', 'ai-video-production', 'commercial-video-production'],
    whatsappMessage: {
      en: 'Hello RASLAN MEDIA, I would like to inquire about Professional Video Editing & Post-Production.',
      ar: 'مرحباً رسلان ميديا، أود الاستفسار عن خدمة المونتاج الاحترافي وتصحيح الألوان.'
    }
  },
  {
    slug: 'ai-video-production',
    serviceId: 'ai-video-production',
    categoryKey: 'post-ai',
    accent: 'magenta',
    heroImage: '/assets/stills/still-node-graph.webp',
    readTime: { en: '6 min guide', ar: '٦ دقائق قراءة' },
    badge: { en: 'SERVICE GUIDE 04 · AI VIDEO PRODUCTION', ar: 'دليل الخدمة ٠٤ · إنتاج الفيديو بالذكاء الاصطناعي' },
    title: {
      en: 'AI Video Production: Human Creative Direction Meets Generative Cinema',
      ar: 'إنتاج الفيديو بالذكاء الاصطناعي: دمج التوجيه السينمائي البشري مع قدرات التوليد الذكي'
    },
    lead: {
      en: 'How RASLAN MEDIA directs generative video pipelines without losing brand realism, visual coherence, or storytelling polish.',
      ar: 'كيف نوظف أدوات الذكاء الاصطناعي بإشراف إخراجي احترافي لإنتاج مشاهد إعلانية ومفاهيم بصرية متماسكة ومبهرة.'
    },
    directAnswerTitle: { en: 'Direct Summary & Service Overview', ar: 'إجابة مباشرة وخلاصة عرض الخدمة' },
    directAnswer: {
      en: 'AI Video Production at RASLAN MEDIA pairs art-directed prompt engineering, style consistency workflows, and traditional editing/color/sound finishing—turning ambitious visual concepts into sharp commercials and hybrid sequences.',
      ar: 'تجمع خدمة إنتاج الفيديو بالذكاء الاصطناعي في رسلان ميديا بين التوجيه الفني الدقيق، وضبط ثبات الهوية البصرية للمشاهد، والمعالجة الاحترافية بالمونتاج والألوان والصوت لإخراج أعمال متكاملة لا تبدو عشوائية.'
    },
    featuresTitle: { en: '1. Strategic Advantages of Directed AI Video', ar: '١. مميزات إنتاج الفيديو بالذكاء الاصطناعي' },
    features: [
      {
        title: { en: 'Human Art Direction First', ar: 'إشراف وإخراج فني بشري قبل الأدوات' },
        detail: {
          en: 'Every shot obeys composition, lighting continuity, and brand palette rather than generic AI randomness.',
          ar: 'كل لقطة تُبنى وفق قواعد التكوين السينمائي والإضاءة وهوية العلامة بعيداً عن العشوائية.'
        }
      },
      {
        title: { en: 'Impossible Sets & Rapid Prototyping', ar: 'عوالم إبداعية غير مقيدة بمكان أو تكلفة' },
        detail: {
          en: 'Visualize futuristic environments, surreal transitions, and seasonal concepts without physical set construction.',
          ar: 'بناء بيئات خيالية وانتقالات بصرية مبتكرة وتصورات إعلانية مسبقة في وقت قياسي.'
        }
      },
      {
        title: { en: 'Hybrid Live-Action + AI Blending', ar: 'الدمج الهجين بين التصوير الواقعي والذكاء الاصطناعي' },
        detail: {
          en: 'Combine real product footage with AI-generated atmospheres, backdrops, and motion extensions.',
          ar: 'دمج لقطات المنتج المصورة فعلياً مع خلفيات وأجواء بصرية مولدة بالذكاء الاصطناعي.'
        }
      },
      {
        title: { en: 'Full Post-Production Finishing', ar: 'مونتاج، تلوين، وتصميم صوتي سينمائي' },
        detail: {
          en: 'Color grading, upscaling, cleanup, and sound design elevate generated clips into unified brand cinema.',
          ar: 'تمر عبر نفس مراحل المونتاج وتصحيح الألوان والهندسة الصوتية لتظهر بجودة إعلانية موحدة.'
        }
      }
    ],
    workflowTitle: { en: '2. Numbered AI Production Workflow', ar: '٢. خطوات الإنتاج بالذكاء الاصطناعي المرقمة' },
    workflowSteps: [
      {
        title: { en: '01 — Concept Script & Visual Style Bible', ar: '٠١ — صياغة الفكرة وبناء المرجع البصري' },
        detail: {
          en: 'Locking story structure, palette, camera focal aesthetics, and brand continuity anchors.',
          ar: 'تحديد القصة، باليت الألوان، نوع العدسات المحاكى، والعناصر الثابتة للعلامة.'
        }
      },
      {
        title: { en: '02 — Controlled Keyframe & Motion Synthesis', ar: '٠٢ — توليد الإطارات المرجعية والحركة المضبوطة' },
        detail: {
          en: 'Iterative generation with consistency locks, camera-motion parameters, and defect filtering.',
          ar: 'توليد المشاهد على مراحل مع الحفاظ على تناسق العناصر واستبعاد أي تشوهات بصرية.'
        }
      },
      {
        title: { en: '03 — Hybrid Compositing & Upscaling', ar: '٠٣ — الدمج المركب ورفع الدقة البصرية' },
        detail: {
          en: 'Integrating real logos/products cleanly, enhancing sharpness, and matching grain.',
          ar: 'دمج المنتجات والشعارات الحقيقية بدقة، رفع الجودة، وتوحيد نسيج الصورة.'
        }
      },
      {
        title: { en: '04 — Editorial Rhythm, Color & Sound Mix', ar: '٠٤ — المونتاج والتدريج اللوني والصوت النهائي' },
        detail: {
          en: 'Assembling the cut with cinema sound design so every beat lands with weight.',
          ar: 'توليف اللقطات مع مؤثرات صوتية مخصصة وتدريج لوني يمنح العمل واقعيته.'
        }
      }
    ],
    midBannerTitle: {
      en: 'Want High-Impact AI Visuals That Still Look Like True Cinema?',
      ar: 'تريد فيديو بالذكاء الاصطناعي يظهر بجودة سينمائية حقيقية؟'
    },
    midBannerSub: {
      en: 'Share your product concept with our team on WhatsApp to design a custom AI or hybrid commercial.',
      ar: 'شاركنا فكرة مشروعك عبر واتساب لتصميم إنتاج ذكي أو هجين مخصص لعلامتك.'
    },
    tiersTitle: { en: '3. AI Production Scope Comparison', ar: '٣. مقارنة مستويات إنتاج الفيديو بالذكاء الاصطناعي' },
    tiersColumns: {
      en: ['Tier Focus', 'AI Concept Reel', 'Directed AI Commercial', 'Hybrid Real + AI Campaign'],
      ar: ['نطاق العمل', 'مفهوم بصري ذكي', 'إعلان موجه بالذكاء الاصطناعي', 'حملة هجينة (واقعي + ذكاء اصطناعي)']
    },
    tiersRows: [
      {
        en: ['Visual Pipeline', 'Consistent AI Sequence', 'Multi-Scene Directed Narrative', 'Real Product Shoot + AI Worlds'],
        ar: ['مسار التوليد', 'سلسلة مشاهد مترابطة', 'قصة متعددة المشاهد بإخراج متكامل', 'تصوير حقيقي للمنتج + عوالم ذكية']
      },
      {
        en: ['Finishing & Audio', 'Cut + Music + Basic Grade', 'Upscale + Grade + SFX + VO', 'Cinema Compositing + Full Audio Suite'],
        ar: ['المعالجة والصوت', 'مونتاج + موسيقى', 'رفع دقة + تلوين + تعليق ومؤثرات', 'تركيب بصري متقدم + هندسة صوتية شاملة']
      },
      {
        en: ['Best Use Case', 'Social Hooks & Pre-Vis', 'Digital Ads & Visual Teasers', 'Flagship Brand Launches'],
        ar: ['أفضل استخدام', 'تشويقات ومحتوى تفاعلي', 'إعلانات رقمية مبتكرة', 'حملات إطلاق رئيسية للعلامات']
      }
    ],
    showcaseTitle: {
      en: '4. Seamless Optical Transitions & Camera Worlds',
      ar: '٤. من الفكرة البصرية إلى تجربة الكاميرا التفاعلية'
    },
    showcaseBody: {
      en: 'Just like The Camera Journey on our homepage seamlessly transitions from hardware optics into studio production and finished commercial scenes, our AI pipeline unlocks smooth cross-world storytelling.',
      ar: 'كما ترى في رحلة الكاميرا على صفحتنا الرئيسية، نعتمد على سلاسة الانتقال بين العوالم البصرية وربط كل مشهد بما يليه دون انقطاع.'
    },
    showcaseWorkUrl: '/index.html',
    guaranteesTitle: { en: '5. AI Craft & Reliability Standards', ar: '٥. معايير الجودة في الإنتاج الذكي' },
    guarantees: {
      en: [
        'Strict human QA rejecting distorted hands, warped typography, or flickering textures.',
        'True brand logos and product labels composited cleanly rather than guessed by AI.',
        'Unified color grading across every scene so the piece feels cohesive.',
        'Clear alignment on usage rights and deliverable specs before launch.'
      ],
      ar: [
        'مراجعة بشرية صارمة لاستبعاد أي تشوهات حركية أو أخطاء في النصوص والشكل.',
        'تركيب الشعارات وتفاصيل المنتج الحقيقية بدقة بدلاً من توليدها عشوائياً.',
        'توحيد لوني شامل يربط كافة اللقطات في هوية بصرية واحدة.',
        'وضوح كامل في مواصفات التسليم وحقوق الاستخدام قبل الإطلاق.'
      ]
    },
    faqs: [
      {
        q: { en: 'Will AI distort my actual product logo or packaging?', ar: 'هل يغيّر الذكاء الاصطناعي شكل المنتج أو الشعار الحقيقي؟' },
        a: {
          en: 'Never—we composite or anchor your authentic product geometry and brand mark cleanly so packaging remains 100% accurate.',
          ar: 'لا؛ نحافظ على دقة المنتج والشعار الحقيقي عبر الدمج البصري والتركيب الاحترافي بدلاً من ترك الشكل للخوارزمية فقط.'
        }
      },
      {
        q: { en: 'Is AI video suitable for commercial advertising?', ar: 'هل يصلح فيديو الذكاء الاصطناعي للإعلانات التجارية الرسمية؟' },
        a: {
          en: 'Yes, especially when directed like cinema with consistent art direction, upscaling, color grading, and professional sound.',
          ar: 'نعم، عند إخراجه وفق قواعد السينما وتدعيمه بالتلوين والمونتاج والتصميم الصوتي الاحترافي يحقق جذباً عالياً للانتباه.'
        }
      },
      {
        q: { en: 'Can you blend real studio footage with AI environments?', ar: 'هل يمكن دمج تصويرنا الفعلي مع مشاهد ذكاء اصطناعي؟' },
        a: {
          en: 'Yes—hybrid production is one of our strongest workflows, merging real presenters or products with expansive environments.',
          ar: 'نعم، الإنتاج الهجين يجمع بين واقعية الممثل أو المنتج في الاستوديو وبين البيئات البصرية الواسعة.'
        }
      },
      {
        q: { en: 'How fast is AI video production compared to traditional location builds?', ar: 'ما ميزة الوقت في هذا النوع من الإنتاج؟' },
        a: {
          en: 'It eliminates physical set construction and multi-city travel while still preserving disciplined editorial review stages.',
          ar: 'يختصر وقت بناء الديكورات والتنقل بين المواقع مع الحفاظ على جودة المراجعة الإخراجية والفنية.'
        }
      },
      {
        q: { en: 'Can we start with a visual concept storyboard first?', ar: 'هل يمكن البدء بنموذج تصوري قبل تنفيذ الفيلم الكامل؟' },
        a: {
          en: 'Yes, we can generate a directed lookbook/storyboard treatment first for complete confidence before final rendering.',
          ar: 'بالتأكيد، نجهز لوحة مشاهد مبدئية لاعتماد الشكل النهائي قبل بدء التوليد والمونتاج.'
        }
      }
    ],
    relatedSlugs: ['creative-direction', 'professional-video-editing', 'social-media-content-production'],
    whatsappMessage: {
      en: 'Hello RASLAN MEDIA, I would like to explore AI Video Production for my brand.',
      ar: 'مرحباً رسلان ميديا، أرغب في الاستفسار عن إنتاج فيديو بالذكاء الاصطناعي لعلامتي التجارية.'
    }
  },
  {
    slug: 'commercial-photography',
    serviceId: 'commercial-photography',
    categoryKey: 'photo-social',
    accent: 'gold',
    heroImage: '/assets/stills/still-commercial-bottle.webp',
    readTime: { en: '5 min guide', ar: '٥ دقائق قراءة' },
    badge: { en: 'SERVICE GUIDE 05 · COMMERCIAL PHOTOGRAPHY', ar: 'دليل الخدمة ٠٥ · التصوير التجاري' },
    title: {
      en: 'Commercial Photography: Sculpted Light for Products, Hospitality & Brands',
      ar: 'التصوير التجاري الفوتوغرافي: إضاءة منحوتة للمنتجات والمطاعم والعلامات التجارية'
    },
    lead: {
      en: 'Precision still photography built around specular control, crisp retouching, and campaign-ready visual consistency.',
      ar: 'تصوير فوتوغرافي احترافي يتحكم في أدق الانعكاسات والخامات ليقدم صوراً جاهزة للحملات والمواقع والمتاجر.'
    },
    directAnswerTitle: { en: 'Direct Summary & Service Overview', ar: 'إجابة مباشرة وخلاصة عرض الخدمة' },
    directAnswer: {
      en: 'Commercial Photography at RASLAN MEDIA captures sharp, tactile still imagery for luxury products, culinary menus, architecture, and editorial brand lookbooks—finished with high-bit color retouching ready for print, e-commerce, and billboards.',
      ar: 'تقدم خدمة التصوير التجاري في رسلان ميديا صوراً ثابتة فائقة الدقة للمنتجات الفاخرة، قوائم المطاعم، المشاريع العقارية، والكتالوجات، مع معالجة لونية احترافية جاهزة للمتاجر الإلكترونية والحملات واللوحات الإعلانية.'
    },
    featuresTitle: { en: '1. Commercial Photography Advantages', ar: '١. مميزات التصوير التجاري الاحترافي' },
    features: [
      {
        title: { en: 'Specular & Glass Control', ar: 'تحكم دقيق في الانعكاسات والزجاج' },
        detail: {
          en: 'Diffused scrims and controlled rim reflections define bottle edges, metallic textures, and surface depth.',
          ar: 'توظيف المشتتات الضوئية لإبراز حواف الزجاج والمعادن دون انعكاسات عشوائية مشوشة.'
        }
      },
      {
        title: { en: 'Coordinated Styling & Art Direction', ar: 'تنسيق فني وإخراج بصري للصورة' },
        detail: {
          en: 'Surfaces, props, and color accents curated to tell your brand story in a single still frame.',
          ar: 'اختيار الأسطح والإكسسوارات وتدرج الألوان بما يعكس شخصية العلامة في لقطة واحدة.'
        }
      },
      {
        title: { en: 'Editorial High-Bit Retouching', ar: 'تنقيح ومعالجة لونية فائقة الدقة' },
        detail: {
          en: 'Removing dust micro-imperfections while preserving natural material texture and shadow detail.',
          ar: 'إزالة الشوائب المجهرية مع الحفاظ على ملمس الخامة الطبيعي وتفاصيل الظلال.'
        }
      },
      {
        title: { en: 'Unified Film + Stills Workflow', ar: 'تكامل التصوير الفوتوغرافي مع الفيديو' },
        detail: {
          en: 'Capture key campaign visuals alongside your commercial video shoot for seamless visual consistency.',
          ar: 'إمكانية التقاط الصور الإعلانية بالتوازي مع يوم تصوير الفيديو لضمان توحيد الإضاءة والمزاج البصري.'
        }
      }
    ],
    workflowTitle: { en: '2. Numbered Photography Workflow', ar: '٢. طريقة تنفيذ جلسات التصوير المرقمة' },
    workflowSteps: [
      {
        title: { en: '01 — Moodboard & Composition Plan', ar: '٠١ — لوحة الإلهام وتخطيط الزوايا' },
        detail: {
          en: 'Selecting surface palettes, prop styling, and target aspect ratios (web banners, square, portrait).',
          ar: 'تحديد الألوان والأسطح الداعمة ومقاسات التسليم المطلوبة للموقع والمنصات.'
        }
      },
      {
        title: { en: '02 — Studio / Location Lighting Setup', ar: '٠٢ — ضبط الإضاءة وتأسيس الكادر' },
        detail: {
          en: 'Tethering camera to calibrated screens for real-time sharpness and reflection checks.',
          ar: 'ربط الكاميرا بشاشات معايرة لمتابعة الحدة والانعكاسات أثناء الجلسة.'
        }
      },
      {
        title: { en: '03 — Tethered Multi-Angle Capture', ar: '٠٣ — التصوير المتعدد والمراجعة الفورية' },
        detail: {
          en: 'Executing hero frames, macro details, and clean isolated product angles.',
          ar: 'التقاط الصور الرئيسية ولقطات الماكرو والزوايا النظيفة للمتاجر.'
        }
      },
      {
        title: { en: '04 — Retouching & Multi-Resolution Delivery', ar: '٠٤ — المعالجة الفنية والتسليم متعدد الدقة' },
        detail: {
          en: 'Delivering print-grade high-res assets plus lightweight WebP/JPG sets optimized for web speed.',
          ar: 'تسليم نسخ عالية الدقة للطباعة ونسخ محسّنة وسريعة للمواقع والمتاجر.'
        }
      }
    ],
    midBannerTitle: {
      en: 'Elevate Your Product Catalogue & Campaign Key Visuals',
      ar: 'ارتقِ بصور منتجاتك وهويتك الإعلانية أمام عملائك'
    },
    midBannerSub: {
      en: 'Message us on WhatsApp with your SKU count or location scope to organize a tailored shoot.',
      ar: 'تواصل معنا عبر واتساب مع عدد المنتجات أو تفاصيل الموقع لتنسيق جلسة التصوير.'
    },
    tiersTitle: { en: '3. Photography Shoot Comparison', ar: '٣. مقارنة نطاقات التصوير الفوتوغرافي' },
    tiersColumns: {
      en: ['Dimension', 'E-Commerce Clean Pack', 'Editorial Product Set', 'Full Campaign Key Visuals'],
      ar: ['العنصر', 'باقة المتاجر النظيفة', 'تصوير منتجات إبداعي', 'حملة صور إعلانية متكاملة']
    },
    tiersRows: [
      {
        en: ['Styling & Props', 'Clean Studio Backdrops', 'Curated Props & Surfaces', 'Custom Set Design & Art Direction'],
        ar: ['الخلفيات والتنسيق', 'خلفيات استوديو نظيفة', 'خامات وإكسسوارات مختارة', 'تصميم ديكور خاص وإخراج فني']
      },
      {
        en: ['Retouching Level', 'Color Balance & Crop', 'Specular & Texture Polish', 'Composite & Ad Key-Visual Polish'],
        ar: ['مستوى المعالجة', 'ضبط الألوان والمقاسات', 'معالجة الانعكاسات والتفاصيل', 'دمج ومعالجة إعلانية فاخرة']
      },
      {
        en: ['Output Formats', 'Web Optimized Set', 'Web + Social Crops', 'Print Master + Digital Kit'],
        ar: ['صيغ التسليم', 'ملفات جاهزة للمتجر', 'ملفات ويب + مقاسات التواصل', 'نسخ طباعة فائقة الدقة + ملفات رقمية']
      }
    ],
    showcaseTitle: {
      en: '4. Precision Specular Craft in Practice',
      ar: '٤. دقة الإضاءة التجارية في أعمالنا'
    },
    showcaseBody: {
      en: 'From specular reflections in luxury product frames to appetite-focused hospitality angles, explore our visual work in Our Work.',
      ar: 'شاهد اهتمامنا بالتفاصيل والانعكاسات في سابقة أعمالنا ومشاهد الاستوديو الاحترافية.'
    },
    showcaseWorkUrl: '/work.html',
    guaranteesTitle: { en: '5. Photography Standards', ar: '٥. ضمانات الجودة والشفافية' },
    guarantees: {
      en: [
        'Tethered live preview on set so framing matches expectations immediately.',
        'True-to-life color calibration without distorted product hues.',
        'Clean organized folder delivery separated by print and web formats.',
        'Consistent lighting match across large product collections.'
      ],
      ar: [
        'معاينة مباشرة أثناء التصوير عبر شاشات معايرة للتأكد من النتيجة فوراً.',
        'ألوان صادقة تطابق المنتج الفعلي دون مبالغة تغير حقيقته.',
        'تسليم منظم ومرتب بين ملفات الطباعة وملفات الويب.',
        'ثبات الإضاءة وتوحيد الروح البصرية عبر كامل مجموعة المنتجات.'
      ]
    },
    faqs: [
      {
        q: { en: 'Do you handle both studio product shots and on-site hospitality/real estate?', ar: 'هل التصوير متاح داخل الاستوديو وفي المواقع الخارجية؟' },
        a: {
          en: 'Yes, we bring mobile studio strobes and modifiers on location or shoot inside controlled studio environments.',
          ar: 'نعم، نصور داخل الاستوديو أو ننتقل بمعدات الإضاءة الاحترافية إلى موقع المطعم أو المشروع العقاري.'
        }
      },
      {
        q: { en: 'Can photography happen on the same day as our commercial video?', ar: 'هل يمكن دمج التصوير الفوتوغرافي مع يوم تصوير الفيديو؟' },
        a: {
          en: 'Yes, coordinating film and stills in one shoot saves setup time and ensures identical lighting identity.',
          ar: 'نعم، تنفيذ الفوتوغرافيا بالتوازي مع الفيديو يوفر الوقت ويضمن تطابق الإضاءة بين كل مواد الحملة.'
        }
      },
      {
        q: { en: 'Do you provide images formatted specifically for web speed?', ar: 'هل تسلمون صوراً خفيفة ومهيأة لسرعة المتاجر الإلكترونية؟' },
        a: {
          en: 'Yes, alongside full-resolution masters we export optimized WebP/JPG sets ready for immediate upload.',
          ar: 'نعم، إلى جانب النسخ الأصلية عالية الدقة نصدر نسخ WebP/JPG سريعة التحميل.'
        }
      },
      {
        q: { en: 'Can we specify exact aspect ratios for banners and social feeds?', ar: 'هل يمكن تحديد مقاسات محددة للبانرات والإعلانات؟' },
        a: {
          en: 'Yes, just share your layout specs during pre-production so every shot leaves headroom for your graphics.',
          ar: 'نعم، يكفي تزويدنا بمقاسات الاستخدام لنراعي مساحات النصوص والتصميم داخل الكادر.'
        }
      },
      {
        q: { en: 'How are final photos selected for retouching?', ar: 'كيف يتم اختيار الصور النهائية للمعالجة؟' },
        a: {
          en: 'We present a curated proof gallery so you approve your exact favorites prior to final retouching.',
          ar: 'نعرض عليك معرض فرز منظماً لتختار اللقطات المفضلة قبل مرحلة التنقيح النهائي.'
        }
      }
    ],
    relatedSlugs: ['commercial-video-production', 'brand-campaign-production', 'creative-direction'],
    whatsappMessage: {
      en: 'Hello RASLAN MEDIA, I would like to book or inquire about Commercial Photography.',
      ar: 'مرحباً رسلان ميديا، أود الاستفسار عن خدمة التصوير التجاري الفوتوغرافي.'
    }
  },
  {
    slug: 'social-media-content-production',
    serviceId: 'social-media-content',
    categoryKey: 'photo-social',
    accent: 'orange',
    heroImage: '/assets/stills/still-splash-finale.webp',
    readTime: { en: '5 min guide', ar: '٥ دقائق قراءة' },
    badge: { en: 'SERVICE GUIDE 06 · SOCIAL MEDIA CONTENT', ar: 'دليل الخدمة ٠٦ · محتوى منصات التواصل' },
    title: {
      en: 'Social Media Content Production: Vertical Reels & Shorts Built for Retention',
      ar: 'إنتاج محتوى منصات التواصل: مقاطع ريلز وشورتس عمودية تخطف العين وتزيد التفاعل'
    },
    lead: {
      en: 'Bringing cinema lighting and sharp storytelling hooks into 9:16 vertical video built for Instagram, TikTok, and YouTube Shorts.',
      ar: 'نقل جودة الإضاءة السينمائية وصياغة الخطاف البصري إلى الفيديو الرأسي 9:16 لمنصات ريلز وتيك توك ويوتيوب شورتس.'
    },
    directAnswerTitle: { en: 'Direct Summary & Service Overview', ar: 'إجابة مباشرة وخلاصة عرض الخدمة' },
    directAnswer: {
      en: 'Social Media Content Production at RASLAN MEDIA transforms recurring brand presence into crisp, cinema-lit 9:16 Reels, Shorts, and multi-format visual series designed to hook attention immediately and elevate brand perception.',
      ar: 'تحوّل خدمة إنتاج محتوى منصات التواصل في رسلان ميديا حضورك اليومي على المنصات إلى مقاطع ريلز وشورتس مصورة بإضاءة سينمائية وبداية بصرية قوية تمنح علامتك ميزة واضحة وسط الزحام الرقمي.'
    },
    featuresTitle: { en: '1. Social Content Production Advantages', ar: '١. مميزات إنتاج محتوى منصات التواصل' },
    features: [
      {
        title: { en: 'First-2-Second Visual Hooks', ar: 'بداية بصرية خاطفة في أول ثانيتين' },
        detail: {
          en: 'Motion openings, crisp pacing, and dynamic framing engineered to reduce scroll-past drop-off.',
          ar: 'لقطات افتتاحية حركية ومشوقة تحفز المشاهد على التوقف ومتابعة المقطع للنهاية.'
        }
      },
      {
        title: { en: 'Native 9:16 Vertical Framing', ar: 'تكوين عمودي أصلي 9:16 دون قص مشوه' },
        detail: {
          en: 'Composed specifically for mobile screens with safe margin clearance above platform UI overlays.',
          ar: 'تصميم اللقطات خصيصاً لشاشة الهاتف مع احترام مناطق أزرار المنصات والنصوص.'
        }
      },
      {
        title: { en: 'Batch-Shoot Efficiency', ar: 'إنتاج حزمة مقاطع متكاملة في يوم تصوير واحد' },
        detail: {
          en: 'Smart shot scheduling captures multiple reels and cutdowns efficiently in a focused production block.',
          ar: 'جدولة ذكية تتيح إنتاج عدة مقاطع مترابطة بجودة عالية خلال جلسة تصوير مركزة.'
        }
      },
      {
        title: { en: 'Cinema Polish for Everyday Feeds', ar: 'جودة سينمائية ترفع قيمة العلامة في التايم لاين' },
        detail: {
          en: 'Stand out from shaky smartphone clips with sculpted lighting, crisp audio, and consistent color grading.',
          ar: 'التميز الواضح عن التصوير العشوائي عبر إضاءة نظيفة، صوت واضح، وتلوين موحد.'
        }
      }
    ],
    workflowTitle: { en: '2. Numbered Social Production Workflow', ar: '٢. طريقة تنفيذ محتوى المنصات المرقمة' },
    workflowSteps: [
      {
        title: { en: '01 — Content Pillars & Hook Scripting', ar: '٠١ — تحديد محاور المحتوى وكتابة الخطافات' },
        detail: {
          en: 'Mapping educational, behind-the-scenes, product spotlight, and conversion angles.',
          ar: 'توزيع الأفكار بين التوعوي، الكواليس، إبراز المنتج، والرسائل البيعية.'
        }
      },
      {
        title: { en: '02 — Compact Cinema Lighting & Audio Prep', ar: '٠٢ — تجهيز الإضاءة والصوت المخصص للريلز' },
        detail: {
          en: 'Fast-turn lighting setups allowing rapid transitions between scenes on shoot day.',
          ar: 'إعدادات إضاءة مرنة وسريعة تتيح التنقل بين عدة أفكار بسلاسة في نفس اليوم.'
        }
      },
      {
        title: { en: '03 — Vertical Dynamic Shooting', ar: '٠٣ — التصوير العمودي الحركي' },
        detail: {
          en: 'Capturing expressive B-roll, presenter segments, and punchy transition moves.',
          ar: 'التقاط مشاهد التقديم مع لقطات تفصيلية وانتقالات بصرية جذابة.'
        }
      },
      {
        title: { en: '04 — Fast-Cut Editing, Captions & Mastering', ar: '٠٤ — المونتاج السريع والترجمة والتصدير' },
        detail: {
          en: 'Tight rhythm, clean Arabic/English captions, sound cues, and sharp 9:16 mobile masters.',
          ar: 'توليف ديناميكي مع نصوص توضيحية ومؤثرات صوتية وتسليم ملفات 9:16 عالية النقاء.'
        }
      }
    ],
    midBannerTitle: {
      en: 'Ready to Upgrade Your Reels & YouTube Shorts Production?',
      ar: 'جاهز لنقل مقاطع الريلز والشورتس الخاصة بك إلى مستوى احترافي؟'
    },
    midBannerSub: {
      en: 'Chat with us on WhatsApp to plan a recurring monthly content shoot or vertical ad series.',
      ar: 'تواصل معنا عبر واتساب لتخطيط باقة إنتاج ريلز دورية أو سلسلة إعلانات عمودية.'
    },
    tiersTitle: { en: '3. Social Content Production Comparison', ar: '٣. مقارنة نطاقات إنتاج محتوى التواصل' },
    tiersColumns: {
      en: ['Scope Focus', 'Starter Reels Batch', 'Monthly Brand Series', 'Full Social + Ad Creative Kit'],
      ar: ['نطاق الإنتاج', 'حزمة ريلز تأسيسية', 'سلسلة محتوى شهرية', 'محتوى رقمي + إعلانات أداء']
    },
    tiersRows: [
      {
        en: ['Visual Framing', 'Native 9:16 Cinema Lit', 'Multi-Angle 9:16 + B-Roll', '9:16 + 4:5 + 16:9 Multi-Format'],
        ar: ['تكوين الصورة', 'تصوير 9:16 بإضاءة احترافية', 'تصوير متعدد الزوايا + لقطات داعمة', 'تنسيقات متعددة 9:16 و4:5 و16:9']
      },
      {
        en: ['Motion & Captions', 'Clean Dynamic Subtitles', 'Custom Brand Graphics + Hooks', 'A/B Hook Variants + Sound Polish'],
        ar: ['النصوص والحركة', 'ترجمة ونصوص جذابة', 'جرافيك متناسق مع الهوية', 'بدايات متعددة للاختبار + تصميم صوتي']
      },
      {
        en: ['Cadence', 'Single Shoot Bundle', 'Monthly Production Schedule', 'Continuous Campaign Pipeline'],
        ar: ['وتيرة العمل', 'دفعة تصوير واحدة', 'خطة إنتاج شهرية منتظمة', 'خط إنتاج مستمر للحملات']
      }
    ],
    showcaseTitle: {
      en: '4. Real Vertical Short Example: Behind-the-Scenes Commercial',
      ar: '٤. مثال عملي: مقطع شورتس كواليس تصوير الإعلانات التجارية'
    },
    showcaseBody: {
      en: 'Watch our real vertical YouTube Short ("How We Shoot Eye-Catching Ads That Drive Sales") right on our Our Work page.',
      ar: 'شاهد المقطع العمودي الفعلي (إزاي بنصور إعلانات تجارية تخطف العين وتزود المبيعات) في صفحة سابقة أعمالنا.'
    },
    showcaseWorkUrl: '/work.html#examples',
    guaranteesTitle: { en: '5. Social Production Quality Standards', ar: '٥. معايير الجودة والالتزام' },
    guarantees: {
      en: [
        'UI-safe text placement preventing captions from colliding with app buttons.',
        'Consistent sound loudness across clips so feeds never require volume adjusting.',
        'High-bitrate vertical exports engineered to resist platform re-compression.',
        'Clear monthly delivery calendar.'
      ],
      ar: [
        'توزيع النصوص في مناطق آمنة لا تتعارض مع أزرار تيك توك وإنستجرام.',
        'موازنة مستوى الصوت بين المقاطع لتجربة استماع مريحة.',
        'تصدير بدقة ومعدل بيانات مدروس يقاوم ضغط المنصات التلقائي.',
        'التزام تام بجدول التسليم المتفق عليه.'
      ]
    },
    faqs: [
      {
        q: { en: 'How many Reels can typically be filmed in one studio day?', ar: 'كم عدد مقاطع الريلز الممكن تصويرها في يوم واحد؟' },
        a: {
          en: 'With tight scripting and pre-planned lighting transitions, a focused half or full shoot day efficiently captures an entire multi-week batch.',
          ar: 'مع التحضير الجيد للسكربتات وترتيب الإضاءة، يمكن تصوير حزمة تكفي عدة أسابيع في جلسة تصوير واحدة منظمة.'
        }
      },
      {
        q: { en: 'Do you help write hooks and on-camera prompts?', ar: 'هل تساعدون في صياغة الأفكار والمقدمات؟' },
        a: {
          en: 'Yes, we structure concise hook lines and visual cues before camera roll so presenters feel natural and confident.',
          ar: 'نعم، نصيغ الجمل الافتتاحية ونرتب تسلسل النقاط قبل التصوير لتظهر أمام الكاميرا بثقة وسلاسة.'
        }
      },
      {
        q: { en: 'Can behind-the-scenes clips be produced alongside a main commercial?', ar: 'هل يمكن استخراج محتوى سوشيال ميديا من كواليس إعلان رئيسي؟' },
        a: {
          en: 'Yes—our BTS Short on Our Work demonstrates how set energy itself becomes engaging vertical content.',
          ar: 'نعم، ومقطع الكواليس الموجود في سابقة أعمالنا يوضح كيف تتحول أجواء التصوير لمحتوى جذاب.'
        }
      },
      {
        q: { en: 'Do you deliver clean non-watermarked versions for paid ads?', ar: 'هل تصلح المقاطع للحملات الإعلانية الممولة؟' },
        a: {
          en: 'Yes, all deliverables are rendered crisp, clean, and ready for organic reels or paid social distribution.',
          ar: 'نعم، تسلم كافة المقاطع نظيفة وبجودة عالية صالحة للنشر الطبيعي والحملات الممولة.'
        }
      },
      {
        q: { en: 'How can we book a recurring monthly package?', ar: 'كيف نحجز باقة تصوير شهرية منتظمة؟' },
        a: {
          en: 'Message us via WhatsApp or the Contact page specifying your monthly target output.',
          ar: 'راسلنا عبر واتساب أو نموذج التواصل بعدد المقاطع الشهرية المطلوبة وسنضع الخطة المناسبة.'
        }
      }
    ],
    relatedSlugs: ['commercial-video-production', 'brand-campaign-production', 'creative-direction'],
    whatsappMessage: {
      en: 'Hello RASLAN MEDIA, I would like to discuss Social Media Content Production (Reels / Shorts).',
      ar: 'مرحباً رسلان ميديا، أرغب في الاستفسار عن إنتاج محتوى منصات التواصل (ريلز / شورتس).'
    }
  },
  {
    slug: 'creative-direction',
    serviceId: 'creative-direction',
    categoryKey: 'strategy',
    accent: 'cyan',
    heroImage: '/assets/stills/still-lens-iris.webp',
    readTime: { en: '5 min guide', ar: '٥ دقائق قراءة' },
    badge: { en: 'SERVICE GUIDE 07 · CREATIVE DIRECTION', ar: 'دليل الخدمة ٠٧ · التوجيه الإبداعي' },
    title: {
      en: 'Creative Direction: Defining the Visual Language Before Cameras Roll',
      ar: 'التوجيه والإدارة الإبداعية: هندسة اللغة البصرية للعمل قبل دوران الكاميرا'
    },
    lead: {
      en: 'How director treatments, moodboards, color scripts, and unified art direction prevent wasted shoot hours and elevate every frame.',
      ar: 'كيف تصنع المعالجة الإخراجية ولوحات الإلهام وتصميم الهوية البصرية فرقاً جوهرياً قبل إنفاق دقيقة واحدة في التصوير.'
    },
    directAnswerTitle: { en: 'Direct Summary & Service Overview', ar: 'إجابة مباشرة وخلاصة عرض الخدمة' },
    directAnswer: {
      en: 'Creative Direction at RASLAN MEDIA acts as the architectural blueprint of your production—aligning concept, visual aesthetics, lighting mood, wardrobe/props, pacing, and brand tone so film, stills, and social assets speak with one unmistakable voice.',
      ar: 'التوجيه الإبداعي في رسلان ميديا هو المخطط الهندسي للإنتاج؛ يجمع الفكرة، والذوق البصري، ومزاج الإضاءة، والألوان، والإيقاع، حتى تتحدث أفلامك وصورك ومحتوى منصاتك بلغة بصرية واحدة متماسكة.'
    },
    featuresTitle: { en: '1. Creative Direction Advantages', ar: '١. مميزات التوجيه والإدارة الإبداعية' },
    features: [
      {
        title: { en: 'Bespoke Director Treatments', ar: 'ملفات معالجة إخراجية مخصصة' },
        detail: {
          en: 'Clear visual references, lens aesthetics, and scene-by-scene atmosphere maps before committing to set.',
          ar: 'مراجع بصرية واضحة وتصور مكتوب ومرسوم لكل مشهد قبل حجز الاستوديو والمعدات.'
        }
      },
      {
        title: { en: 'Cohesive Color & Mood Scripts', ar: 'تناسق لوني ومزاج بصري موحد' },
        detail: {
          en: 'Aligning set paint, lighting gels, wardrobe, and post-grade palette around brand psychology.',
          ar: 'تنسيق ألوان الموقع والملابس والإضاءة والتلوين اللاحق لتعزيز هوية العلامة التجارية.'
        }
      },
      {
        title: { en: 'Cross-Channel Brand Consistency', ar: 'توحيد الرؤية عبر الفيديو والفوتوغرافيا' },
        detail: {
          en: 'Ensuring your hero commercial, social reels, and website visuals look authored by one studio.',
          ar: 'ضمان انسجام الإعلان الرئيسي مع الصور والمقاطع القصيرة في نفس الخط الفني.'
        }
      },
      {
        title: { en: 'Zero Creative Guesswork on Set', ar: 'وضوح القرارات وتقليل الارتجال في الموقع' },
        detail: {
          en: 'Every department (camera, lighting, styling, post) works from one approved visual bible.',
          ar: 'كل أقسام الإنتاج تعمل وفق مرجع واحد معتمد مما يوفر الوقت ويرفع جودة النتيجة.'
        }
      }
    ],
    workflowTitle: { en: '2. Numbered Creative Direction Workflow', ar: '٢. خطوات التوجيه الإبداعي المرقمة' },
    workflowSteps: [
      {
        title: { en: '01 — Brand & Audience Immersion', ar: '٠١ — دراسة العلامة والجمهور المستهدف' },
        detail: {
          en: 'Analyzing positioning, competitors, and emotional triggers that set your brand apart.',
          ar: 'فهم تموضع العلامة والمنافسين وما يميز تجربتها البصرية في ذهن العميل.'
        }
      },
      {
        title: { en: '02 — Visual Concepting & Moodboarding', ar: '٠٢ — صياغة المفهوم وبناء لوحات الإلهام' },
        detail: {
          en: 'Presenting distinct creative avenues covering framing, lighting temperature, and pacing.',
          ar: 'تقديم خيارات إبداعية محددة تشمل التكوين، حرارة الإضاءة، وإيقاع السرد.'
        }
      },
      {
        title: { en: '03 — Storyboarding & Treatment Lock', ar: '٠٣ — الستوري بورد واعتماد المعالجة' },
        detail: {
          en: 'Translating the winning direction into actionable shot sequences and production specs.',
          ar: 'تحويل الاتجاه المختار إلى تسلسل لقطات قابل للتنفيذ ومواصفات دقيقة للطاقم.'
        }
      },
      {
        title: { en: '04 — Set & Post-Production Supervision', ar: '٠٤ — الإشراف الفني في التصوير والمونتاج' },
        detail: {
          en: 'Guiding cinematographers, stylists, editors, and colorists until the final master ships.',
          ar: 'مرافقة مراحل التصوير والتلوين والمونتاج لضمان بقاء الروح الإبداعية حتى النسخة النهائية.'
        }
      }
    ],
    midBannerTitle: {
      en: 'Need a Distinct Visual Identity for Your Next Campaign?',
      ar: 'تبحث عن رؤية إخراجية وهوية بصرية تفرّق حملتك القادمة؟'
    },
    midBannerSub: {
      en: 'Start a creative direction session with RASLAN MEDIA directly on WhatsApp.',
      ar: 'ابدأ جلسة توجيه إبداعي مع فريق رسلان ميديا مباشرة عبر واتساب.'
    },
    tiersTitle: { en: '3. Creative Direction Scope Comparison', ar: '٣. مقارنة مستويات التوجيه الإبداعي' },
    tiersColumns: {
      en: ['Deliverable', 'Visual Concept Brief', 'Full Director Treatment', 'End-to-End Campaign Direction'],
      ar: ['المخرج الإبداعي', 'مفهوم بصري مركز', 'معالجة إخراجية كاملة', 'إشراف إبداعي شامل للحملة']
    },
    tiersRows: [
      {
        en: ['Visual Decks', 'Moodboard + Concept Note', 'Treatment + Color Script + Storyboard', 'Full Campaign Bible + Shot Deck'],
        ar: ['الملفات الفنية', 'لوحة إلهام وفكرة مكتوبة', 'معالجة + خريطة ألوان + ستوري بورد', 'دليل الحملة الشامل + تسلسل اللقطات']
      },
      {
        en: ['Supervision', 'Pre-Production Handoff', 'Pre-Prod + On-Set Direction', 'Full Supervision Through Final Master'],
        ar: ['الإشراف التنفيذي', 'تسليم لما قبل التصوير', 'تجهيز + قيادة يوم التصوير', 'إشراف كامل حتى تسليم النسخة النهائية']
      }
    ],
    showcaseTitle: {
      en: '4. Direction Behind The Camera Journey',
      ar: '٤. كيف يظهر التوجيه الإبداعي في رحلة الكاميرا'
    },
    showcaseBody: {
      en: 'Notice how the visual language across our website—from the 3D prism palette to the 5-scene camera journey and our real commercials—shares one disciplined aesthetic.',
      ar: 'تأمل كيف يربط خط إبداعي واحد بين ألوان الشعار، مشاهد رحلة الكاميرا، وأعمالنا المنشورة في صفحة سابقة أعمالنا.'
    },
    showcaseWorkUrl: '/work.html',
    guaranteesTitle: { en: '5. Direction Clarity Guarantees', ar: '٥. ضمانات الوضوح الإبداعي' },
    guarantees: {
      en: [
        'Clear written & visual alignment before committing production budgets.',
        'Practical creative ideas engineered around real shoot feasibility.',
        'Consistent art direction bridging film, stills, and digital formats.',
        'Direct communication with the creative lead.'
      ],
      ar: [
        'وضوح كامل للفكرة البصرية قبل صرف ميزانيات التصوير.',
        'أفكار إبداعية قابلة للتنفيذ العملي دون تعقيد غير مبرر.',
        'اتساق فني يجمع الفيلم والصورة الفوتوغرافية ومنصات التواصل.',
        'تواصل مباشر مع المسؤول الإبداعي طوال مراحل المشروع.'
      ]
    },
    faqs: [
      {
        q: { en: 'Can we hire RASLAN MEDIA for Creative Direction even before full filming?', ar: 'هل يمكن البدء بخدمة التوجيه الإبداعي وبناء التصور قبل التعاقد على التصوير؟' },
        a: {
          en: 'Yes—defining the creative treatment first gives stakeholders complete clarity on scope, mood, and deliverables.',
          ar: 'نعم، بناء المعالجة الإخراجية أولاً يمنح أصحاب القرار رؤية واضحة للنطاق والميزانية والشكل النهائي.'
        }
      },
      {
        q: { en: 'What is inside a Director Treatment?', ar: 'ماذا يتضمن ملف المعالجة الإخراجية؟' },
        a: {
          en: 'Visual mood references, narrative outline, camera & lighting notes, color palette, and audio direction.',
          ar: 'يتضمن المراجع البصرية، ملخص السرد، أسلوب الكاميرا والإضاءة، باليت الألوان، وتصور الصوت.'
        }
      },
      {
        q: { en: 'Does creative direction work for both B2B brands and consumer products?', ar: 'هل تناسب الخدمة العلامات التجارية للشركات أم المنتجات الاستهلاكية؟' },
        a: {
          en: 'Both—from real estate developments like Capital Link to culinary consumer brands like Koshary Hend.',
          ar: 'كلاهما؛ كما يتضح بين الفخامة العقارية في Capital Link والحيوية الجماهيرية في كشري هند.'
        }
      },
      {
        q: { en: 'Do you incorporate our existing brand guidelines?', ar: 'هل تلتزمون بدليل الهوية البصرية الحالي لعلامتنا؟' },
        a: {
          en: 'Always—your typography, brand colors, and positioning sit at the center of our visual choices.',
          ar: 'دائماً؛ نرتكز على خطوطكم وألوانكم الرسمية ونترجمها إلى لغة سينمائية.'
        }
      },
      {
        q: { en: 'How do we kick off a Creative Direction brief?', ar: 'كيف نبدأ جلسة التوجيه الإبداعي؟' },
        a: {
          en: 'Send your brand overview via WhatsApp or our Contact form to schedule an initial alignment call.',
          ar: 'أرسل نبذة عن علامتك عبر واتساب أو صفحة التواصل لتحديد موعد الجلسة الأولى.'
        }
      }
    ],
    relatedSlugs: ['cinematic-production', 'brand-campaign-production', 'ai-video-production'],
    whatsappMessage: {
      en: 'Hello RASLAN MEDIA, I would like to discuss Creative Direction for an upcoming production.',
      ar: 'مرحباً رسلان ميديا، أود الاستفسار عن خدمة التوجيه والإدارة الإبداعية لمشروعنا القادم.'
    }
  },
  {
    slug: 'brand-campaign-production',
    serviceId: 'brand-campaign',
    categoryKey: 'strategy',
    accent: 'blue',
    heroImage: '/assets/stills/still-soundstage.webp',
    readTime: { en: '6 min guide', ar: '٦ دقائق قراءة' },
    badge: { en: 'SERVICE GUIDE 08 · BRAND CAMPAIGNS', ar: 'دليل الخدمة ٠٨ · الحملات الإعلانية المتكاملة' },
    title: {
      en: 'Brand Campaign Production: Unified Film, Stills & Multi-Channel Delivery',
      ar: 'إنتاج الحملات الإعلانية المتكاملة: فيلم رئيسي وفوتوغرافيا ومخرجات شاملة لكل قناة'
    },
    lead: {
      en: 'Executing hero brand films, vertical ad cutdowns, photography key visuals, and behind-the-scenes content in one coordinated campaign shoot.',
      ar: 'تنفيذ الفيلم الإعلاني الرئيسي، والمقاطع القصيرة، والصور الفوتوغرافية، وكواليس الحملة في خطة إنتاج موحدة وعالية الكفاءة.'
    },
    directAnswerTitle: { en: 'Direct Summary & Service Overview', ar: 'إجابة مباشرة وخلاصة عرض الخدمة' },
    directAnswer: {
      en: 'Brand Campaign Production unifies strategy, creative direction, cinematography, commercial photography, editing, and social cutdowns under one roof—giving brands a synchronized multi-channel asset library without fragmented vendors.',
      ar: 'توحد خدمة إنتاج الحملات الإعلانية المتكاملة التوجيه الإبداعي والتصوير السينمائي والفوتوغرافي والمونتاج وتجهيز نسخ المنصات تحت سقف واحد، لتخرج علامتك بمكتبة أصول متكاملة ومتناغمة لجميع قنوات الإطلاق.'
    },
    featuresTitle: { en: '1. Integrated Campaign Advantages', ar: '١. مميزات إنتاج الحملات الإعلانية المتكاملة' },
    features: [
      {
        title: { en: 'One Unified Creative & Visual Look', ar: 'لغة بصرية وهوية واحدة عبر كل القنوات' },
        detail: {
          en: 'Your YouTube hero commercial, Instagram Reels, website banners, and print key visuals match seamlessly.',
          ar: 'تطابق تام في الإضاءة والألوان بين الفيلم الرئيسي، الريلز، صور الموقع، والمطبوعات.'
        }
      },
      {
        title: { en: 'Maximized Shoot-Day Asset Yield', ar: 'أعلى عائد إنتاجي من كل يوم تصوير' },
        detail: {
          en: 'Simultaneous motion + stills workflows capture months of cohesive campaign deliverables cleanly.',
          ar: 'جدول منظم يلتقط الفيديو والفوتوغرافيا والكواليس معاً دون إهدار للوقت أو الميزانية.'
        }
      },
      {
        title: { en: 'Built for Paid Media & Brand Awareness', ar: 'مصممة لرفع الوعي والأداء الإعلاني معاً' },
        detail: {
          en: 'Includes storytelling hero films paired with punchy conversion cutdowns and alternative hooks.',
          ar: 'تشمل الفيلم التعريفي الرئيسي مع نسخ سريعة متعددة البدايات مهيأة للحملات الممولة.'
        }
      },
      {
        title: { en: 'Single-Point Studio Accountability', ar: 'مسؤولية وتنسيق مركزي عبر جهة واحدة' },
        detail: {
          en: 'One team managing direction, crew, finishing, and delivery instead of juggling separate freelancers.',
          ar: 'فريق واحد يدير التصوير والمونتاج والتسليم بدلاً من تشتيت العمل بين أطراف متعددة.'
        }
      }
    ],
    workflowTitle: { en: '2. Numbered Campaign Production Workflow', ar: '٢. مراحل إنتاج الحملة الإعلانية المرقمة' },
    workflowSteps: [
      {
        title: { en: '01 — Campaign Architecture & Asset Matrix', ar: '٠١ — هندسة الحملة ومصفوفة المخرجات' },
        detail: {
          en: 'Mapping every required film length, vertical reel, and still photo format before pre-production.',
          ar: 'حصر كل المقاسات والأطوال والصور المطلوبة لكل منصة قبل وضع جدول التصوير.'
        }
      },
      {
        title: { en: '02 — Unified Pre-Production & Casting/Locations', ar: '٠٢ — التجهيز الموحد للمواقع والطاقم' },
        detail: {
          en: 'Locking schedules, lighting rigs, styling, and director treatment across both motion and stills teams.',
          ar: 'تنسيق المواقع والإضاءة والديكور والجدول الزمني المشترك بين فريقي الفيديو والفوتوغرافيا.'
        }
      },
      {
        title: { en: '03 — Orchestrated Multi-Asset Shoot', ar: '٠٣ — تنفيذ التصوير المتزامن' },
        detail: {
          en: 'Shooting hero film sequences, stills key visuals, and vertical social hooks cleanly on schedule.',
          ar: 'تنفيذ مشاهد الفيلم واللقطات الفوتوغرافية ومقتطفات الريلز في تسلسل متناغم.'
        }
      },
      {
        title: { en: '04 — Master Finishing & Campaign Kit Handover', ar: '٠٤ — المعالجة النهائية وتسليم حقيبة الحملة' },
        detail: {
          en: 'Organized folder delivery containing graded films, social cutdowns, sound mixes, and retouched photos.',
          ar: 'تسليم مكتبة الحملة مرتبة بالكامل بين الأفلام، النسخ القصيرة، والصور المعالجة.'
        }
      }
    ],
    midBannerTitle: {
      en: 'Launching a Season, Product Line, or Brand Re-Introduction?',
      ar: 'تستعد لإطلاق موسم جديد أو خط منتجات أو حملة كبرى؟'
    },
    midBannerSub: {
      en: 'Connect on WhatsApp with RASLAN MEDIA to build an end-to-end campaign production roadmap.',
      ar: 'تواصل معنا عبر واتساب لبناء خارطة إنتاج متكاملة لحملتك القادمة.'
    },
    tiersTitle: { en: '3. Campaign Scope Comparison', ar: '٣. مقارنة نطاقات إنتاج الحملات المتكاملة' },
    tiersColumns: {
      en: ['Campaign Element', 'Launch Capsule', 'Growth Omni-Channel', 'Flagship Brand Campaign'],
      ar: ['عناصر الحملة', 'حملة إطلاق مكثفة', 'حملة متعددة القنوات', 'حملة علامة رئيسية شاملة']
    },
    tiersRows: [
      {
        en: ['Video Assets', '1×30s Ad + 2 Reels', '1×45s Hero + 4 Cutdowns', '1×60s Cinema Film + 6+ Reels & Hooks'],
        ar: ['أصول الفيديو', 'إعلان ٣٠ث + ٢ ريلز', 'فيلم ٤٥ث + ٤ نسخ قصيرة', 'فيلم سينمائي ٦٠ث + ٦ مقاطع وبدايات بديلة']
      },
      {
        en: ['Photography', '10 Key Product Stills', '20 Campaign Stills', 'Full Editorial + Product + BTS Stills'],
        ar: ['التصوير الفوتوغرافي', '١٠ صور رئيسية', '٢٠ صورة للحملة', 'تغطية شاملة للمنتج والموقع والكواليس']
      },
      {
        en: ['Direction & Post', 'Treatment + Grade + Mix', 'Full Direction + Multi-Format Post', 'Dedicated Art Direction + Complete Suite'],
        ar: ['الإخراج والإنهاء', 'معالجة + تلوين + صوت', 'إخراج وتوليف متعدد المقاسات', 'إدارة إبداعية مخصصة + تشطيب كامل']
      }
    ],
    showcaseTitle: {
      en: '4. Real Productions Ready for Multi-Channel Rollout',
      ar: '٤. نماذج حقيقية من إنتاجنا للحملات التجارية'
    },
    showcaseBody: {
      en: 'Explore our flagship Capital Link 4K commercial alongside our Koshary Hend and behind-the-scenes productions in Our Work.',
      ar: 'استعرض إعلان Capital Link 4K ومطعم كشري هند وكواليس الإعلانات التجارية داخل صفحة سابقة أعمالنا.'
    },
    showcaseWorkUrl: '/work.html',
    guaranteesTitle: { en: '5. Campaign Delivery Guarantees', ar: '٥. ضمانات إنتاج الحملات' },
    guarantees: {
      en: [
        'All deliverables cross-checked against your campaign media plan.',
        'Unified visual look across cinema film, reels, and still photography.',
        'Strict adherence to agreed launch windows and milestone approvals.',
        'Clean, well-labeled asset architecture ready for media buyers and designers.'
      ],
      ar: [
        'مطابقة جميع المخرجات مع خطة النشر والإعلانات الممولة.',
        'وحدة بصرية كاملة بين الفيلم الرئيسي والمقاطع القصيرة والصور.',
        'التزام صارم بمواعيد الإطلاق ومراحل الاعتماد المجدولة.',
        'تسليم ملفات منظمة ومسمّاة بدقة لسهولة استخدام فريق التسويق والمصممين.'
      ]
    },
    faqs: [
      {
        q: { en: 'Why produce a campaign together instead of separate shoots?', ar: 'ما ميزة إنتاج الحملة كاملة دفعة واحدة؟' },
        a: {
          en: 'Combining hero film, vertical ads, and photography into one planned shoot saves studio/crew duplication and guarantees identical visual quality everywhere.',
          ar: 'الدمج في خطة موحدة يوفر تكرار تكاليف التجهيز والمواقع ويضمن تطابق الجودة والهوية في كل القنوات.'
        }
      },
      {
        q: { en: 'Can we align deliverables with our performance marketing agency?', ar: 'هل يمكن التنسيق مع فريق التسويق أو الميديا باير؟' },
        a: {
          en: 'Yes—in fact, Raslan Marketing / Raslan Media builds creatives engineered directly for conversion performance alongside brand storytelling.',
          ar: 'نعم بالتأكيد؛ ننسق مع خطة الإعلانات لتوفير بدايات اختبار ومقاسات مخصصة لرفع العائد.'
        }
      },
      {
        q: { en: 'Are AI visual sequences or motion graphics available inside campaigns?', ar: 'هل يمكن دمج لقطات ذكاء اصطناعي أو موشن جرافيك ضمن الحملة؟' },
        a: {
          en: 'Yes, we can blend live-action cinematography, commercial photography, AI transitions, and motion graphics seamlessly.',
          ar: 'نعم، يمكن المزج بين التصوير الواقعي والفوتوغرافيا ومؤثرات الذكاء الاصطناعي والموشن في حملة واحدة.'
        }
      },
      {
        q: { en: 'How far in advance should we book a full campaign shoot?', ar: 'كم المدة المفضلة للتحضير قبل بدء الحملة؟' },
        a: {
          en: 'Early outreach allows smooth location scouting, treatment sign-off, and multi-asset scheduling prior to your launch date.',
          ar: 'يفضل التواصل المبكر لإتاحة الوقت الكافي لمعاينة المواقع واعتماد المعالجة قبل موعد الإطلاق.'
        }
      },
      {
        q: { en: 'Where do we start scoping our campaign?', ar: 'كيف نبدأ تسعير وتخطيط الحملة؟' },
        a: {
          en: 'Click WhatsApp Consultation or Request Custom Offer with your target launch date and deliverable wishlist.',
          ar: 'اضغط على استشارة واتساب أو اطلب عرض مخصص وحدد موعد الإطلاق والمخرجات المطلوبة.'
        }
      }
    ],
    relatedSlugs: ['creative-direction', 'cinematic-production', 'commercial-video-production'],
    whatsappMessage: {
      en: 'Hello RASLAN MEDIA, I would like to plan a full Brand Campaign Production.',
      ar: 'مرحباً رسلان ميديا، أرغب في التخطيط لإنتاج حملة إعلانية متكاملة لعلامتنا التجارية.'
    }
  }
];
