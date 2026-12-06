export type Language = 'en' | 'ar';

export type ServiceCategory = 'all' | 'hair' | 'bridal' | 'nails' | 'skincare';

export interface LocalizedText {
  en: string;
  ar: string;
}

export interface SalonService {
  id: string;
  category: Exclude<ServiceCategory, 'all'>;
  name: LocalizedText;
  description: LocalizedText;
  durationMin: number;
  priceAed: number;
  featured?: boolean;
  kerastasePartner?: boolean;
  hijabiFriendly?: boolean;
}

export interface StylistOption {
  id: string;
  name: LocalizedText;
  role: LocalizedText;
  specialty: LocalizedText;
  image?: string;
}

export interface TransformationCase {
  id: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  durationLabel: LocalizedText;
  beforeImage: string;
  afterImage: string;
  imagePositionClass?: string;
  beforeCssFilter?: string;
  afterCssFilter?: string;
  beforeOverlayClass?: string;
  afterOverlayClass?: string;
  beforeLabel: LocalizedText;
  afterLabel: LocalizedText;
  highlights: Array<{
    title: LocalizedText;
    detail: LocalizedText;
  }>;
  recommendedServiceIds: string[];
}

export interface BridalVipPackage {
  id: string;
  tier: LocalizedText;
  name: LocalizedText;
  tagline: LocalizedText;
  priceAed: number;
  durationLabel: LocalizedText;
  includes: LocalizedText[];
  serviceIds: string[];
  hijabiSuiteIncluded: boolean;
}

export interface ClientReview {
  id: string;
  author: string;
  context: LocalizedText;
  rating: number;
  quote: LocalizedText;
}

export interface SalonReel {
  id: string;
  handle: string;
  title: LocalizedText;
  category: LocalizedText;
  duration: string;
  image: string;
  serviceId: string;
}

export const SALON_IMAGES = {
  heroLounge: '/src/assets/images/hero_salon_lounge_1796549304157.jpg',
  hijabiSuite: '/src/assets/images/hijabi_private_suite_1796549305025.jpg',
  balayageBefore: '/src/assets/images/hair_balayage_before_1796549304391.jpg',
  balayageAfter: '/src/assets/images/hair_balayage_after_1796549305232.jpg',
  bridalEditorial: '/src/assets/images/bridal_glam_editorial_1796549305736.jpg',
  founderRami: '/src/assets/images/stylist_rami_atelier_1796549306467.jpg',
} as const;

export const SALON_CONTACT = {
  brandName: 'Rami Arabi Beauty Salon',
  phoneDisplay: '+971 4 589 0555',
  phoneHref: 'tel:+97145890555',
  whatsappDisplay: '+971 52 347 1785',
  whatsappNumber: '971523471785',
  email: 'info@ramiarabi.com',
  instagramHandle: '@rami.arabi.salon',
  instagramUrl: 'https://www.instagram.com/rami.arabi.salon',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Anantara+Downtown+Dubai+Hotel+Business+Bay+Dubai',
  addressEn:
    '1st Floor, Anantara Downtown Dubai Hotel (Hotel Entrance), Al Khaleej Al Tejari 1 St, Marasi Drive, Business Bay, Dubai, UAE',
  addressAr:
    'الطابق الأول، فندق أنانتارا داون تاون دبي (مدخل الفندق)، شارع الخليج التجاري ١، مراسي درايف، الخليج التجاري، دبي، الإمارات',
  hoursEn: 'Open Daily (Monday – Sunday), 10:30 AM – 9:00 PM',
  hoursAr: 'مفتوح يومياً (الإثنين – الأحد)، ١٠:٣٠ صباحاً – ٩:٠٠ مساءً',
} as const;

export const SALON_SERVICES: SalonService[] = [
  {
    id: 'signature-cut-blowout',
    category: 'hair',
    name: { en: 'Signature Cut & Sculpted Blowout', ar: 'قصّة التوقيع وتصفيف هوليوود' },
    description: {
      en: 'Architectural dry-and-wet tailoring followed by our signature bouncy brush finish.',
      ar: 'قص احترافي مخصص لملامح الوجه مع تصفيف فاخر يمنح الشعر كثافة ولمعاناً.',
    },
    durationMin: 60,
    priceAed: 420,
    featured: true,
    hijabiFriendly: true,
  },
  {
    id: 'hollywood-blowout',
    category: 'hair',
    name: { en: 'Hollywood Red-Carpet Blowout', ar: 'تصفيف هوليوود للسجادة الحمراء' },
    description: {
      en: 'Weightless root lift, silk-wrapped waves, and humidity-shield gloss for Dubai evenings.',
      ar: 'تموجات حريرية بكثافة طبيعية مع حماية من الرطوبة تدوم طوال المساء.',
    },
    durationMin: 50,
    priceAed: 290,
    hijabiFriendly: true,
  },
  {
    id: 'balayage-ombre',
    category: 'hair',
    name: { en: 'Dimensional Balayage & Ombré', ar: 'بالياج وأومبري ثلاثي الأبعاد' },
    description: {
      en: 'Hand-painted sunlit champagne or caramel ribbons blended seamlessly with root shadow.',
      ar: 'تلوين يدوي متدرج بدرجات الشامبين والكراميل مع دمج طبيعي للجذور.',
    },
    durationMin: 180,
    priceAed: 1250,
    featured: true,
    kerastasePartner: true,
    hijabiFriendly: true,
  },
  {
    id: 'root-touchup',
    category: 'hair',
    name: { en: 'Luminous Root Touch-Up & Gloss', ar: 'تغطية الجذور مع ملمع الشعر' },
    description: {
      en: 'Precision ammonia-free root coverage paired with an acidic shine glaze.',
      ar: 'تغطية دقيقة للجذور خالية من الأمونيا مع ملمع يعزز نعومة الشعر.',
    },
    durationMin: 90,
    priceAed: 480,
    hijabiFriendly: true,
  },
  {
    id: 'kerastase-chronologiste',
    category: 'hair',
    name: { en: 'Kérastase Fusio-Dose & Chronologiste Ritual', ar: 'طقس كيراستاس كرونولوجيست وفيوزيو دوز' },
    description: {
      en: 'Custom caviar-pearl molecular scalp & fiber restoration curated by UAE Brand Ambassador Rami Arabi.',
      ar: 'جلسة ترميم عميق لفروة الرأس وألياف الشعر بتقنية الكافيار من كيراستاس.',
    },
    durationMin: 60,
    priceAed: 550,
    featured: true,
    kerastasePartner: true,
    hijabiFriendly: true,
  },
  {
    id: 'nano-capsule-extensions',
    category: 'hair',
    name: { en: 'Micro & Nano Capsule Hair Extensions', ar: 'توصيلات الشعر بكبسولات النانو والمايكرو' },
    description: {
      en: 'Undetectable Slavic virgin hair bonds matched to your tone for weightless volume & length.',
      ar: 'خصلات شعر طبيعي غير مرئية بكبسولات دقيقة تمنح طولاً وكثافة متجانسة.',
    },
    durationMin: 150,
    priceAed: 2400,
    hijabiFriendly: true,
  },
  {
    id: 'royal-bridal-package',
    category: 'bridal',
    name: { en: 'Royal Bridal Hair & Couture Makeup', ar: 'باقة العروس الملكية للشعر والمكياج' },
    description: {
      en: 'Full bridal transformation in our Private VIP Suite including veil pinning, lashes & trial consultation.',
      ar: 'إطلالة زفاف متكاملة في الجناح الخاص مع تثبيت الطرحة وتجربة استشارية.',
    },
    durationMin: 210,
    priceAed: 3800,
    featured: true,
    hijabiFriendly: true,
  },
  {
    id: 'soft-glam-makeup',
    category: 'bridal',
    name: { en: 'Signature Dubai Soft Glam', ar: 'مكياج سوفت غلام الفاخر' },
    description: {
      en: 'Luminous skin-first complexion, diffused espresso liner, and custom silk lashes.',
      ar: 'بشرة متوهجة طبيعية مع تحديد ناعم للعينين ورموش حريرية مصممة خصيصاً.',
    },
    durationMin: 75,
    priceAed: 750,
    featured: true,
    hijabiFriendly: true,
  },
  {
    id: 'red-carpet-evening',
    category: 'bridal',
    name: { en: 'Red Carpet Evening Makeup', ar: 'مكياج السهرة والسجادة الحمراء' },
    description: {
      en: 'High-definition sculpted glamour engineered for gala photography and long Dubai nights.',
      ar: 'مكياج سهرات متقن بثبات عالٍ وإشراقة متوازنة تحت إضاءة التصوير.',
    },
    durationMin: 90,
    priceAed: 950,
    hijabiFriendly: true,
  },
  {
    id: 'russian-manicure',
    category: 'nails',
    name: { en: 'Precision Russian E-File Manicure', ar: 'مانيكير روسي دقيق' },
    description: {
      en: 'Ultra-clean cuticle refinement and seamless close-to-skin gel polish application.',
      ar: 'تنظيف دقيق لجلد الأظافر وطلاء جل متناسق يدوم طويلاً.',
    },
    durationMin: 60,
    priceAed: 240,
    featured: true,
    hijabiFriendly: true,
  },
  {
    id: 'rubber-base-chrome',
    category: 'nails',
    name: { en: 'Rubber Base Gel & French / Chrome Art', ar: 'طلاء رابر بيس مع فرنش أو كروم' },
    description: {
      en: 'Strengthening structured overlay finished with micro-French tips or pearl chrome glaze.',
      ar: 'تقوية للأظافر بطبقة مرنة مع لمسة فرنش ناعمة أو لمعان اللؤلؤ.',
    },
    durationMin: 75,
    priceAed: 310,
    hijabiFriendly: true,
  },
  {
    id: 'volume-lash-extensions',
    category: 'nails',
    name: { en: 'Classic & Cashmere Volume Lashes', ar: 'تركيب رموش كلاسيك وفوليوم كشمير' },
    description: {
      en: 'Featherlight cashmere fans tailored to eye symmetry for effortless morning definition.',
      ar: 'رموش كشمير خفيفة الوزن مصممة حسب شكل العين لإطلالة جذابة يومياً.',
    },
    durationMin: 90,
    priceAed: 490,
    hijabiFriendly: true,
  },
  {
    id: 'lash-lift-brow-lamination',
    category: 'nails',
    name: { en: 'Keratin Lash Lift, Tint & Brow Lamination', ar: 'رفع الرموش بالكيراتين وتصفيف الحواجب' },
    description: {
      en: 'Dual-ritual natural lash curl, custom brow sculpting, and nourishing peptide veil.',
      ar: 'تشكيل وتثبيت طبيعي للحواجب مع رفع وتقوية الرموش بالكيراتين.',
    },
    durationMin: 60,
    priceAed: 420,
    hijabiFriendly: true,
  },
  {
    id: 'hydra-glow-facial',
    category: 'skincare',
    name: { en: 'Hydra-Glow Deep Cleansing Facial', ar: 'فيشل هيدرا غلو للتنظيف العميق' },
    description: {
      en: 'Vortex lymphatic extraction, hyaluronic infusion, and cryo-wand glass-skin sculpting.',
      ar: 'تنظيف عميق للمسام مع ترطيب مكثف بالهيالورونيك ونحت بارد للبشرة.',
    },
    durationMin: 60,
    priceAed: 650,
    featured: true,
    hijabiFriendly: true,
  },
  {
    id: 'dermaplaning-anti-aging',
    category: 'skincare',
    name: { en: 'Dermaplaning & Anti-Aging Rituel', ar: 'ديرمابلانينغ وطقس مقاومة علامات التقدم' },
    description: {
      en: 'Velvet cellular resurfacing paired with peptide collagen mask and LED phototherapy.',
      ar: 'تقشير سطحي لطيف مع قناع الكولاجين والببتيدات لإشراقة فورية.',
    },
    durationMin: 75,
    priceAed: 780,
    hijabiFriendly: true,
  },
  {
    id: 'relaxing-body-massage',
    category: 'skincare',
    name: { en: 'Aromatherapy Full-Body Silk Massage', ar: 'مساج استرخائي كامل للجسم بالزيوت العطرية' },
    description: {
      en: 'Slow warm-oil Swedish & Thai fusion in our tranquil treatment room for deep tension release.',
      ar: 'جلسة استرخاء هادئة بالزيوت الدافئة لإزالة التوتر واستعادة التوازن.',
    },
    durationMin: 60,
    priceAed: 490,
    hijabiFriendly: true,
  },
];

export const STYLIST_OPTIONS: StylistOption[] = [
  {
    id: 'rami-arabi',
    name: { en: 'Rami Arabi', ar: 'رامي عربي' },
    role: {
      en: 'Founder & Creative Director · Kérastase UAE Ambassador',
      ar: 'المؤسس والمدير الإبداعي · سفير كيراستاس الإمارات',
    },
    specialty: {
      en: 'Signature Cuts, Editorial Color & VIP Consultations',
      ar: 'القصات المميزة، الألوان الإبداعية واستشارات كبار الشخصيات',
    },
    image: SALON_IMAGES.founderRami,
  },
  {
    id: 'senior-stylist',
    name: { en: 'Senior Color & Extension Specialist', ar: 'أخصائية الألوان وتوصيلات الشعر' },
    role: {
      en: 'Master Colorist · Female Team Available for Hijabi Suite',
      ar: 'خبيرة ألوان معتمدة · متاحة للجناح الخاص للمحجبات',
    },
    specialty: {
      en: 'Dimensional Balayage, Nano Capsules & Kérastase Rituals',
      ar: 'البالياج المتدرج، كبسولات النانو وطقوس كيراستاس',
    },
  },
  {
    id: 'bridal-director',
    name: { en: 'Bridal & Glam Director', ar: 'مديرة إطلالات العرائس والمكياج' },
    role: {
      en: 'Lead Editorial Artist · Private Suite Specialist',
      ar: 'خبيرة التجميل الأولى · متخصصة الجناح الخاص',
    },
    specialty: {
      en: 'Royal Bridal Packages, Soft Glam & Red Carpet Styling',
      ar: 'باقات الزفاف الملكية، سوفت غلام وإطلالات السجادة الحمراء',
    },
  },
  {
    id: 'any-available',
    name: { en: 'Any Available Master Stylist', ar: 'أول خبيرة متاحة في التخصص' },
    role: {
      en: 'Priority Concierge Matching',
      ar: 'تنسيق فوري حسب الموعد المناسب',
    },
    specialty: {
      en: 'Matched seamlessly to your selected treatments & room preference',
      ar: 'اختيار أمثل بناءً على الخدمات المختارة وخصوصية الجناح',
    },
  },
];

export const TRANSFORMATION_CASES: TransformationCase[] = [
  {
    id: 'balayage-transformation',
    title: {
      en: 'Champagne Balayage & Kérastase Mirror Gloss',
      ar: 'بالياج الشامبين مع ملمع كيراستاس الحريري',
    },
    subtitle: {
      en: 'Seamless root shadow melt eliminating warm brassiness with multidimensional ribbons.',
      ar: 'دمج انسيابي للجذور يزيل النحاسية ويمنح خصلات متناغمة طبيعية.',
    },
    durationLabel: { en: '3 hrs 15 mins · In-Salon', ar: '٣ ساعات و١٥ دقيقة' },
    beforeImage: SALON_IMAGES.balayageAfter,
    afterImage: SALON_IMAGES.balayageAfter,
    imagePositionClass: 'object-center',
    beforeCssFilter: 'saturate(0.76) sepia(0.34) hue-rotate(-14deg) brightness(0.90) contrast(0.93)',
    afterCssFilter: 'contrast(1.06) saturate(1.10) brightness(1.03)',
    beforeOverlayClass: 'bg-amber-950/10 mix-blend-multiply',
    afterOverlayClass: 'bg-gradient-to-tr from-transparent via-white/5 to-[#FAF8F5]/10',
    beforeLabel: { en: 'Before', ar: 'قبل' },
    afterLabel: { en: 'After', ar: 'بعد' },
    highlights: [
      {
        title: { en: 'Zero Harsh Lines', ar: 'تدرج خالٍ من الحدود' },
        detail: {
          en: 'Hand-feathered root melt grows out gracefully for up to 16 weeks.',
          ar: 'نمو طبيعي متدرج يحافظ على جمال اللون حتى ١٦ أسبوعاً.',
        },
      },
      {
        title: { en: 'Neutralized Brass', ar: 'معادلة الدرجات النحاسية' },
        detail: {
          en: 'Custom cool-beige and champagne pearl toning tailored to undertone.',
          ar: 'تونر خاص بدرجات البيج البارد واللؤلؤي يلائم البشرة.',
        },
      },
      {
        title: { en: 'Kérastase Bond Shield', ar: 'حماية ألياف كيراستاس' },
        detail: {
          en: 'Fusio-Dose lipid sealing locks elasticity and luminous reflection.',
          ar: 'ترميم فوري يعيد مرونة الشعر ولمعانه الصحي.',
        },
      },
      {
        title: { en: 'Hollywood Wave Finish', ar: 'تموجات هوليوود النهائية' },
        detail: {
          en: 'Polished brush-set movement with humidity protection.',
          ar: 'تصفيف متماسك ومقاوم للرطوبة بأناقة طبيعية.',
        },
      },
    ],
    recommendedServiceIds: ['balayage-ombre', 'kerastase-chronologiste'],
  },
  {
    id: 'nano-extension-transformation',
    title: {
      en: 'Micro & Nano Capsule Volume Transformation',
      ar: 'تحول الكثافة والطول بكبسولات النانو',
    },
    subtitle: {
      en: 'Custom shade-matched virgin strands delivering natural length with invisible bonds.',
      ar: 'تطابق لوني دقيق يمنح طولاً وكثافة طبيعية بكبسولات غير مرئية.',
    },
    durationLabel: { en: '2 hrs 30 mins · Private Suite Available', ar: 'ساعتان ونصف' },
    beforeImage: SALON_IMAGES.balayageBefore,
    afterImage: SALON_IMAGES.balayageBefore,
    imagePositionClass: 'object-center',
    beforeCssFilter: 'saturate(0.60) brightness(0.87) contrast(0.90)',
    afterCssFilter: 'saturate(1.22) brightness(1.06) contrast(1.09) sepia(0.06)',
    beforeOverlayClass: 'bg-[#1C1917]/12',
    afterOverlayClass: 'bg-gradient-to-tr from-transparent via-[#C5A059]/8 to-white/10',
    beforeLabel: { en: 'Consultation', ar: 'قبل التركيب' },
    afterLabel: { en: 'Nano & Gloss', ar: 'بعد الكبسولات' },
    highlights: [
      {
        title: { en: '0.8mm Nano Bonds', ar: 'كبسولات دقيقة ٠.٨ ملم' },
        detail: {
          en: 'Featherlight Italian keratin tips remain completely hidden even in updos.',
          ar: 'رؤوس كيراتين خفيفة لا تظهر حتى مع تسريحات الرفع.',
        },
      },
      {
        title: { en: 'Custom Color Blend', ar: 'مزج لوني متطابق' },
        detail: {
          en: 'Three complementary champagne tones layered for natural depth.',
          ar: 'دمج ثلاث درجات لونية لتبدو الخصلات كشعركِ الطبيعي.',
        },
      },
      {
        title: { en: 'Zero Tension Comfort', ar: 'راحة تامة لفروة الرأس' },
        detail: {
          en: 'Ergonomic sectioning protects delicate hairlines.',
          ar: 'توزيع مدروس يحمي بصيلات الشعر الأمامية.',
        },
      },
      {
        title: { en: '4–5 Month Longevity', ar: 'ثبات ٤ إلى ٥ أشهر' },
        detail: {
          en: 'Reusable Slavic strands maintained with gentle Kérastase care.',
          ar: 'شعر طبيعي قابل لإعادة التركيب مع عناية كيراستاس.',
        },
      },
    ],
    recommendedServiceIds: ['nano-capsule-extensions', 'signature-cut-blowout'],
  },
  {
    id: 'bridal-glam-transformation',
    title: {
      en: 'Royal Bridal Glass-Skin & Couture Waves',
      ar: 'إطلالة العروس الملكية وبشرة الزجاج المتوهجة',
    },
    subtitle: {
      en: 'From hydrated bare canvas to camera-ready editorial radiance inside our Private VIP Suite.',
      ar: 'إشراقة عروس متكاملة مع تموجات فاخرة داخل جناحنا الخاص.',
    },
    durationLabel: { en: '3 hrs 30 mins · Private Hijabi Suite', ar: '٣ ساعات ونصف · جناح خاص' },
    beforeImage: SALON_IMAGES.bridalEditorial,
    afterImage: SALON_IMAGES.bridalEditorial,
    imagePositionClass: 'object-[50%_20%]',
    beforeCssFilter: 'saturate(0.42) brightness(0.90) contrast(0.89) sepia(0.10)',
    afterCssFilter: 'saturate(1.12) contrast(1.05) brightness(1.03)',
    beforeOverlayClass: 'bg-[#1C1917]/8',
    afterOverlayClass: 'bg-gradient-to-tr from-transparent via-white/5 to-[#C5A059]/8',
    beforeLabel: { en: 'Prep Canvas', ar: 'قبل الإطلالة' },
    afterLabel: { en: 'Bridal Glam', ar: 'إطلالة العروس' },
    highlights: [
      {
        title: { en: 'Hydra-Prep Complexion', ar: 'تحضير البشرة بالترطيب' },
        detail: {
          en: 'Cooling cryo-prep and peptide primer ensure zero creasing for 16 hours.',
          ar: 'تحضير بارد يمنح ثباتاً مثالياً للمكياج لمدة ١٦ ساعة.',
        },
      },
      {
        title: { en: 'Custom Lash Architecture', ar: 'تصميم رموش مخصص' },
        detail: {
          en: 'Individual silk flares placed to elongate and lift naturally.',
          ar: 'توزيع خصلات فردية تبرز جمال العينين بنعومة.',
        },
      },
      {
        title: { en: 'Couture Pearl Pinning', ar: 'تثبيت الإكسسوار والطرحة' },
        detail: {
          en: 'Balanced anchorage for heavy embroidered veils and headpieces.',
          ar: 'تثبيت متقن للطرحة وتاج اللؤلؤ دون شد.',
        },
      },
      {
        title: { en: '100% Private Suite', ar: 'خصوصية تامة ١٠٠٪' },
        detail: {
          en: 'Dedicated enclosed sanctuary at Anantara Downtown Dubai.',
          ar: 'جناح مغلق بالكامل لراحتكِ وخصوصيتكِ.',
        },
      },
    ],
    recommendedServiceIds: ['royal-bridal-package', 'hydra-glow-facial'],
  },
];

export const BRIDAL_VIP_PACKAGES: BridalVipPackage[] = [
  {
    id: 'royal-bride',
    tier: { en: 'Bridal Couture', ar: 'باقة العروس الملكية' },
    name: { en: 'The Anantara Royal Bride', ar: 'عروس أنانتارا الملكية' },
    tagline: {
      en: 'Complete wedding-day mastery in our enclosed Private Hijabi VIP Suite with trial session.',
      ar: 'إطلالة يوم الزفاف الكاملة في جناح المحجبات الخاص مع جلسة تجربة مسبقة.',
    },
    priceAed: 4950,
    durationLabel: { en: 'Half-Day Sanctuary', ar: 'نصف يوم متكامل' },
    includes: [
      { en: 'Pre-wedding hair & makeup trial consultation', ar: 'جلسة تجربة استشارية للشعر والمكياج' },
      { en: 'Kérastase Chronologiste brilliance ritual 48h prior', ar: 'جلسة كيراستاس كرونولوجيست قبل الزفاف بـ ٤٨ ساعة' },
      { en: 'Bridal hair architecture, veil & tiara pinning', ar: 'تصفيف العروس وتثبيت الطرحة والتاج' },
      { en: 'Couture bridal makeup + Russian manicure & chrome finish', ar: 'مكياج عروس فاخر مع مانيكير روسي' },
    ],
    serviceIds: ['royal-bridal-package', 'kerastase-chronologiste', 'russian-manicure'],
    hijabiSuiteIncluded: true,
  },
  {
    id: 'vip-hotel-guest',
    tier: { en: 'VIP Hotel Suite', ar: 'باقة ضيوف الفندق' },
    name: { en: 'Business Bay Evening Sovereign', ar: 'باقة السهرة التنفيذية' },
    tagline: {
      en: 'Curated 3-hour pre-gala preparation for Anantara residents & Business Bay guests.',
      ar: 'تحضير متكامل خلال ٣ ساعات لسهرات دبي وحفلات العشاء.',
    },
    priceAed: 1650,
    durationLabel: { en: '3 Hours · Express Luxury', ar: '٣ ساعات · فخامة متكاملة' },
    includes: [
      { en: 'Hydra-Glow instant glass-skin facial prep', ar: 'فيشل هيدرا غلو لإشراقة فورية' },
      { en: 'Signature Hollywood blowout & silk finishing serum', ar: 'تصفيف هوليوود الحريري' },
      { en: 'Dubai Soft Glam makeup & custom lash flares', ar: 'مكياج سوفت غلام مع رموش طبيعية' },
      { en: 'Complimentary Anantara valet parking validation', ar: 'خدمة صف السيارات المجانية في فندق أنانتارا' },
    ],
    serviceIds: ['hydra-glow-facial', 'hollywood-blowout', 'soft-glam-makeup'],
    hijabiSuiteIncluded: false,
  },
];

export const CLIENT_REVIEWS: ClientReview[] = [
  {
    id: 'rev-1',
    author: 'Noura Al Maktoum',
    context: {
      en: 'Private Hijabi Suite · Dimensional Balayage',
      ar: 'الجناح الخاص للمحجبات · بالياج ثلاثي الأبعاد',
    },
    rating: 5,
    quote: {
      en: 'Having a completely enclosed private suite inside Anantara Downtown Dubai changed everything for me. The female team worked seamlessly, and my champagne balayage has zero brassiness even two months later.',
      ar: 'وجود جناح مغلق بالكامل داخل أنانتارا داون تاون دبي منحني راحة وخصوصية تامة. النتيجة مذهلة واللون حافظ على نقائه بعد شهرين.',
    },
  },
  {
    id: 'rev-2',
    author: 'Elena Rostova',
    context: {
      en: 'Kérastase Chronologiste & Signature Cut',
      ar: 'طقس كيراستاس وقصة التوقيع',
    },
    rating: 5,
    quote: {
      en: 'Rami personally assessed my hair elasticity before touching the scissors. The Chronologiste ritual paired with his dry-cut layering gave my fine hair effortless movement without losing length.',
      ar: 'رامي قيّم صحة شعري بدقة قبل القص. جلسة كيراستاس مع قصته الاحترافية أعادت لشعري الحيوية والكثافة دون فقدان الطول.',
    },
  },
  {
    id: 'rev-3',
    author: 'Salma Haddad',
    context: {
      en: 'Royal Bridal Package · Anantara Suite',
      ar: 'باقة العروس الملكية',
    },
    rating: 5,
    quote: {
      en: 'Calm, punctual, and five-star from valet drop-off to final veil pin. My soft glam stayed luminous through an outdoor Business Bay reception and my Russian manicure looked immaculate.',
      ar: 'هدوء ودقة من لحظة تسليم السيارة لخدمة الفاليه حتى تثبيت الطرحة. المكياج بقي متوهجاً طوال الحفل.',
    },
  },
  {
    id: 'rev-4',
    author: 'Chloe Kensington',
    context: {
      en: 'Nano Capsule Extensions · 4x Tabby Split',
      ar: 'كبسولات النانو للشعر · تقسيط تابي',
    },
    rating: 5,
    quote: {
      en: 'The color match on my nano-capsule extensions is undetectable even in harsh Dubai sunlight. Being able to split the investment cleanly across four Tabby installments made the decision effortless.',
      ar: 'تطابق اللون في كبسولات النانو غير مرئي تماماً حتى في ضوء النهار، وإمكانية الدفع عبر تابي على ٤ دفعات كانت سلسة للغاية.',
    },
  },
];

export const SALON_REELS: SalonReel[] = [
  {
    id: 'reel-1',
    handle: '@rami.arabi.salon',
    title: { en: 'Golden Hour Champagne Balayage', ar: 'بالياج الشامبين في ضوء الغروب' },
    category: { en: 'Hair & Color', ar: 'الشعر والألوان' },
    duration: '0:24',
    image: SALON_IMAGES.balayageAfter,
    serviceId: 'balayage-ombre',
  },
  {
    id: 'reel-2',
    handle: '@rami.arabi.salon',
    title: { en: 'Inside the Private Hijabi VIP Suite', ar: 'جولة داخل جناح المحجبات الخاص' },
    category: { en: 'Private Sanctuary', ar: 'جناح الخصوصية' },
    duration: '0:31',
    image: SALON_IMAGES.hijabiSuite,
    serviceId: 'kerastase-chronologiste',
  },
  {
    id: 'reel-3',
    handle: '@rami.arabi.salon',
    title: { en: 'Anantara Royal Bridal Morning', ar: 'صباح العروس في أنانتارا دبي' },
    category: { en: 'Bridal Couture', ar: 'إطلالة العروس' },
    duration: '0:28',
    image: SALON_IMAGES.bridalEditorial,
    serviceId: 'royal-bridal-package',
  },
  {
    id: 'reel-4',
    handle: '@rami.arabi.salon',
    title: { en: 'Rami Arabi · Kérastase Protocol', ar: 'رامي عربي · بروتوكول كيراستاس' },
    category: { en: 'Master Atelier', ar: 'المدير الإبداعي' },
    duration: '0:36',
    image: SALON_IMAGES.founderRami,
    serviceId: 'signature-cut-blowout',
  },
];

export const UI_COPY = {
  en: {
    nav: {
      services: 'Services',
      transformations: 'Transformations',
      bridal: 'Bridal & VIP',
      quiz: 'Look Finder',
      location: 'Concierge',
      bookNow: 'Book Now',
    },
    hero: {
      kicker: '1st Floor, Anantara Downtown Dubai Hotel · Business Bay',
      title: 'Quiet Luxury Hair, Bridal & Beauty Sanctuary',
      subtitle:
        'Founded by Official Kérastase UAE Brand Ambassador Rami Arabi. Experience red-carpet artistry in our sunlit Business Bay lounge or fully enclosed Private Hijabi VIP Suite.',
      primaryCta: 'Reserve Your Appointment',
      secondaryCta: 'Explore Service Menu',
      trust: [
        { value: '4.8★', label: 'Google Rating · 750+ Verified Reviews' },
        { value: 'Kérastase', label: 'Official UAE Brand Ambassador' },
        { value: 'Private Suite', label: 'Dedicated Enclosed Hijabi Room' },
        { value: 'Tabby 0%', label: '4 Interest-Free Splits & Free Valet' },
      ],
    },
    spotlight: {
      hijabiTag: 'Complete Privacy & Comfort',
      hijabiTitle: 'The Private Hijabi VIP Suite',
      hijabiDesc:
        'A sound-insulated, fully enclosed sanctuary with private wash basin, discreet corridor access, and an all-female master team.',
      hijabiCta: 'Book Private Suite',
      kerastaseTag: 'Official UAE Brand Ambassador',
      kerastaseTitle: 'Kérastase Chronologiste & Balayage',
      kerastaseDesc:
        'Bespoke dimensional color paired with caviar-pearl molecular restoration for mirror-gloss shine in Dubai’s climate.',
      kerastaseCta: 'Book Kérastase Ritual',
    },
    menu: {
      eyebrow: 'Curated Treatment Menu',
      title: 'Services Tailored to Dubai Radiance',
      subtitle:
        'Select one or multiple treatments to calculate live duration, AED pricing, and 0% Tabby installments before opening your booking.',
      searchPlaceholder: 'Search balayage, hijabi, Russian manicure, bridal...',
      categories: {
        all: 'All Treatments',
        hair: 'Hair & Color',
        bridal: 'Bridal & Glam',
        nails: 'Nails & Lashes',
        skincare: 'Skincare & Spa',
      },
      tabbyPrefix: 'Or 4 interest-free payments of',
      startingFrom: 'From',
      addBooking: '+ Add to Booking',
      addedBooking: 'Selected',
      estimatorReady: 'treatments selected',
      proceedBooking: 'Continue to Booking',
      clearSelection: 'Clear',
      noResults: 'No treatments matched your search. Clear filters to view the full menu.',
    },
    slider: {
      eyebrow: 'Verified Salon Results',
      title: 'Real Transformations, Unretouched Precision',
      subtitle:
        'Drag the central handle to compare raw consultation hair against finished Rami Arabi atelier results.',
    },
    quiz: {
      eyebrow: 'Personalized Consultation',
      title: 'Find Your Signature Look',
      subtitle:
        'Answer three quick questions to receive a curated Rami Arabi ritual with transparent AED pricing and one-click reservation.',
      stepLabel: 'Question',
      restart: 'Retake Consultation',
      resultTitle: 'Your Recommended Salon Ritual',
      bookRitual: 'Book This Ritual',
      hijabiNote: 'Includes Private Hijabi VIP Suite option pre-selected.',
    },
    about: {
      eyebrow: 'Founder & Brand Authority',
      title: 'Rami Arabi — Official Kérastase UAE Brand Ambassador',
      body: 'Blending Parisian haute-coiffure precision with five-star Dubai hospitality, Rami Arabi leads a handpicked team of colorists, bridal artists, and skincare specialists inside Anantara Downtown Dubai Hotel.',
      stats: [
        { value: '4.8★', label: 'Google Verified (750+ Reviews)' },
        { value: '15+ Yrs', label: 'Celebrity & Bridal Craft' },
        { value: '100%', label: 'Private Hijabi Room Option' },
      ],
      packagesEyebrow: 'Editorial Bridal & VIP Packages',
      viewBrochure: 'View Luxury Brochure',
      bookPackage: 'Reserve Package',
    },
    reelsAndReviews: {
      reelsEyebrow: '@rami.arabi.salon',
      reelsTitle: 'Atelier Moments in Business Bay',
      reviewsEyebrow: 'Client Voices',
      reviewsTitle: 'Trusted by 750+ Women Across Dubai',
    },
    concierge: {
      eyebrow: 'Visit & Concierge',
      title: 'Anantara Downtown Dubai Hotel, Business Bay',
      subtitle:
        'Arrive seamlessly via the main Hotel Entrance on Al Khaleej Al Tejari 1 St with complimentary valet validation.',
      directionsCta: 'Open in Google Maps',
      whatsappCta: 'Concierge WhatsApp',
      hotelEntranceTitle: 'Hotel Entrance Arrival',
      hotelEntranceDesc:
        'Enter via Anantara Downtown Dubai Hotel Lobby. Take the central guest elevators to the 1st Floor Women’s Lounge.',
      valetTitle: 'Complimentary Valet Parking',
      valetDesc:
        'Present your valet ticket at our salon reception desk for full complimentary parking validation during your visit.',
      hoursTitle: 'Daily Operating Hours',
      contactTitle: 'Direct Salon Desk',
    },
  },
  ar: {
    nav: {
      services: 'الخدمات',
      transformations: 'نتائج التحول',
      bridal: 'العرائس وVIP',
      quiz: 'استشارة سريعة',
      location: 'الموقع',
      bookNow: 'احجزي الآن',
    },
    hero: {
      kicker: 'الطابق الأول، فندق أنانتارا داون تاون دبي · الخليج التجاري',
      title: 'فخامة هادئة للشعر، العرائس والجمال',
      subtitle:
        'بإشراف رامي عربي، السفير الرسمي لكيراستاس في الإمارات. اختبري إبداع الخبراء في صالتنا المطلة على داون تاون دبي أو في جناح المحجبات الخاص المغلق بالكامل.',
      primaryCta: 'احجزي موعدكِ الآن',
      secondaryCta: 'استكشفي قائمة الخدمات',
      trust: [
        { value: '4.8★', label: 'تقييم جوجل · أكثر من ٧٥٠ مراجعة' },
        { value: 'Kérastase', label: 'السفير الرسمي في الإمارات' },
        { value: 'جناح خاص', label: 'غرفة محجبات مغلقة بالكامل' },
        { value: 'تابي 0%', label: '٤ دفعات بدون فوائد وفاليه مجاني' },
      ],
    },
    spotlight: {
      hijabiTag: 'خصوصية وراحة تامة',
      hijabiTitle: 'جناح المحجبات الخاص VIP',
      hijabiDesc:
        'مساحة معزولة ومغلقة بالكامل مع حوض غسيل خاص، دخول هادئ، وفريق نسائي متخصص لراحتكِ.',
      hijabiCta: 'احجزي الجناح الخاص',
      kerastaseTag: 'السفير الرسمي لكيراستاس الإمارات',
      kerastaseTitle: 'كيراستاس كرونولوجيست والبالياج',
      kerastaseDesc:
        'تلوين ثلاثي الأبعاد مع ترميم جزيئي يمنح شعركِ لمعاناً حريرياً مقاوماً لمناخ دبي.',
      kerastaseCta: 'احجزي طقس كيراستاس',
    },
    menu: {
      eyebrow: 'قائمة العناية المختارة',
      title: 'خدمات مصممة لإشراقتكِ في دبي',
      subtitle:
        'اختاري خدمة أو أكثر لحساب المدة الإجمالية، السعر بالدرهم، وأقساط تابي قبل تأكيد الموعد.',
      searchPlaceholder: 'ابحثي عن بالياج، محجبات، مانيكير روسي، عروس...',
      categories: {
        all: 'جميع الخدمات',
        hair: 'الشعر والألوان',
        bridal: 'العرائس والمكياج',
        nails: 'الأظافر والرموش',
        skincare: 'البشرة والسبا',
      },
      tabbyPrefix: 'أو ٤ دفعات شهرية بقيمة',
      startingFrom: 'تبدأ من',
      addBooking: '+ أضيفي للحجز',
      addedBooking: 'تمت الإضافة',
      estimatorReady: 'خدمات مختارة',
      proceedBooking: 'متابعة الحجز',
      clearSelection: 'مسح',
      noResults: 'لم يتم العثور على خدمات مطابقة. امسحي البحث لعرض القائمة الكاملة.',
    },
    slider: {
      eyebrow: 'نتائج موثقة من الصالون',
      title: 'تحولات حقيقية بدقة متناهية',
      subtitle:
        'اسحبي المؤشر للمقارنة بين الشعر قبل الجلسة والنتيجة النهائية في أتيليه رامي عربي.',
    },
    quiz: {
      eyebrow: 'استشارة ذكية مخصصة',
      title: 'اكتشفي إطلالتكِ المثالية',
      subtitle:
        'أجيبي على ثلاثة أسئلة سريعة للحصول على توصية مخصصة مع السعر بالدرهم وحجز بنقرة واحدة.',
      stepLabel: 'السؤال',
      restart: 'إعادة الاستشارة',
      resultTitle: 'التوصية المصممة لكِ',
      bookRitual: 'احجزي هذه الباقة',
      hijabiNote: 'تشمل تفضيل جناح المحجبات الخاص تلقائياً.',
    },
    about: {
      eyebrow: 'المؤسس والريادة',
      title: 'رامي عربي — السفير الرسمي لكيراستاس الإمارات',
      body: 'يمزج رامي عربي بين دقة التصفيف الباريسي وضيافة دبي الفاخرة، ليقود نخبة من خبيرات الألوان والعرائس والعناية بالبشرة في فندق أنانتارا داون تاون دبي.',
      stats: [
        { value: '4.8★', label: 'تقييم جوجل (٧٥٠+ مراجعة)' },
        { value: '15+ عاماً', label: 'خبرة في إطلالات المشاهير' },
        { value: '100%', label: 'خصوصية جناح المحجبات' },
      ],
      packagesEyebrow: 'باقات العرائس وكبار الشخصيات',
      viewBrochure: 'عرض الكتيّب الفاخر',
      bookPackage: 'احجزي الباقة',
    },
    reelsAndReviews: {
      reelsEyebrow: '@rami.arabi.salon',
      reelsTitle: 'لحظات من داخل الصالون',
      reviewsEyebrow: 'آراء ضيفاتنا',
      reviewsTitle: 'ثقة أكثر من ٧٥٠ سيدة في دبي',
    },
    concierge: {
      eyebrow: 'الموقع وخدمة الكونسيرج',
      title: 'فندق أنانتارا داون تاون دبي، الخليج التجاري',
      subtitle:
        'وصول سلس عبر مدخل الفندق الرئيسي في شارع الخليج التجاري ١ مع خدمة صف السيارات المجانية.',
      directionsCta: 'افتحي في خرائط جوجل',
      whatsappCta: 'محادثة واتساب الفورية',
      hotelEntranceTitle: 'مدخل الفندق',
      hotelEntranceDesc:
        'الدخول من بهو فندق أنانتارا داون تاون دبي ثم التوجه بالمصعد الرئيسي إلى الطابق الأول.',
      valetTitle: 'صف سيارات مجاني',
      valetDesc:
        'قدّمي تذكرة الفاليه في مكتب الاستقبال لتوثيق المواقف المجانية طوال زيارتكِ.',
      hoursTitle: 'ساعات العمل اليومية',
      contactTitle: 'التواصل المباشر',
    },
  },
} as const;
