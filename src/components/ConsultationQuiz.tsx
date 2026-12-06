import React, { useMemo, useState } from 'react';
import { ArrowRight, Check, RotateCcw, ShieldCheck } from 'lucide-react';
import { Language, SALON_SERVICES, UI_COPY } from '../data/salonData';

interface ConsultationQuizProps {
  lang: Language;
  onBookRecommendation: (serviceIds: string[], hijabiSuite: boolean) => void;
}

type ConcernChoice = 'fine' | 'dry' | 'color' | 'bridal';
type VibeChoice = 'paris' | 'hollywood' | 'softglam' | 'glassskin';
type OccasionChoice = 'everyday' | 'gala' | 'wedding' | 'hijabi';

export const ConsultationQuiz: React.FC<ConsultationQuizProps> = ({
  lang,
  onBookRecommendation,
}) => {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [concern, setConcern] = useState<ConcernChoice | null>(null);
  const [vibe, setVibe] = useState<VibeChoice | null>(null);
  const [occasion, setOccasion] = useState<OccasionChoice | null>(null);

  const copy = UI_COPY[lang].quiz;

  const questions = {
    1: {
      prompt: {
        en: 'What is your primary hair or beauty focus today?',
        ar: 'ما هو تركيزكِ الأساسي لجمالكِ اليوم؟',
      },
      options: [
        {
          id: 'fine' as ConcernChoice,
          title: { en: 'Volume & Effortless Movement', ar: 'كثافة وحركة طبيعية للشعر' },
          sub: { en: 'Fine or flat hair needing architectural lift', ar: 'شعر خفيف يحتاج لحيوية وكثافة' },
        },
        {
          id: 'dry' as ConcernChoice,
          title: { en: 'Repair & Mirror-Gloss Hydration', ar: 'ترميم وترطيب فائق اللمعان' },
          sub: { en: 'Heat-stressed or desert-dry strands', ar: 'شعر جاف متأثر بالحرارة والمناخ' },
        },
        {
          id: 'color' as ConcernChoice,
          title: { en: 'Dimensional Sunlit Color', ar: 'تلوين متدرج خالٍ من النحاسية' },
          sub: { en: 'Eliminate brassiness with seamless root melt', ar: 'دمج جذور طبيعي ودرجات شامبين' },
        },
        {
          id: 'bridal' as ConcernChoice,
          title: { en: 'Event Complexion & Red-Carpet Glam', ar: 'إشراقة البشرة ومكياج المناسبات' },
          sub: { en: 'Luminous skin prep, lashes & couture finish', ar: 'تحضير البشرة ومكياج متقن' },
        },
      ],
    },
    2: {
      prompt: {
        en: 'Which finished aesthetic speaks to your personal style?',
        ar: 'أي أسلوب جمالي يعكس ذوقكِ الشخصي؟',
      },
      options: [
        {
          id: 'paris' as VibeChoice,
          title: { en: 'Quiet Parisian Balayage', ar: 'بالياج باريسي هادئ' },
          sub: { en: 'Lived-in champagne tones with sleek movement', ar: 'درجات شامبين ناعمة وتدرج طبيعي' },
        },
        {
          id: 'hollywood' as VibeChoice,
          title: { en: 'Dubai Hollywood Blowout', ar: 'تصفيف هوليوود الفاخر' },
          sub: { en: 'Full root bounce and silk-wrapped waves', ar: 'تموجات ممتلئة بلمعان حريري' },
        },
        {
          id: 'softglam' as VibeChoice,
          title: { en: 'Luminous Soft Glam', ar: 'مكياج سوفت غلام متوهج' },
          sub: { en: 'Skin-first radiance with espresso eye definition', ar: 'بشرة متألقة مع تحديد ناعم للعينين' },
        },
        {
          id: 'glassskin' as VibeChoice,
          title: { en: 'Sculpted Glass-Skin & Nails', ar: 'نضارة البشرة والمانيكير الروسي' },
          sub: { en: 'Clean Russian cuticle craft & cryo hydration', ar: 'عناية دقيقة بالأظافر وترطيب عميق' },
        },
      ],
    },
    3: {
      prompt: {
        en: 'What is the occasion & your suite preference?',
        ar: 'ما هي المناسبة وتفضيل الخصوصية؟',
      },
      options: [
        {
          id: 'everyday' as OccasionChoice,
          title: { en: 'Elevated Everyday Maintenance', ar: 'عناية دورية راقية' },
          sub: { en: 'Sunlit main Business Bay lounge', ar: 'في الصالة الرئيسية بالخليج التجاري' },
        },
        {
          id: 'gala' as OccasionChoice,
          title: { en: 'Dubai Dinner, Gala or Hotel Stay', ar: 'حفل عشاء أو سهرة في دبي' },
          sub: { en: 'Long-wear polish & humidity protection', ar: 'ثبات طويل ومقاومة للرطوبة' },
        },
        {
          id: 'wedding' as OccasionChoice,
          title: { en: 'Bridal, Engagement or Family Celebration', ar: 'زفاف، خطوبة أو مناسبة عائلية' },
          sub: { en: 'High-definition longevity & private comfort', ar: 'ثبات فائق للتصوير والاحتفالات' },
        },
        {
          id: 'hijabi' as OccasionChoice,
          title: { en: 'Private Hijabi VIP Suite Preferred', ar: 'تفضيل جناح المحجبات الخاص' },
          sub: { en: 'Fully enclosed sanctuary with female master team', ar: 'جناح مغلق بالكامل مع طاقم نسائي' },
        },
      ],
    },
  };

  const recommendation = useMemo(() => {
    const ids = new Set<string>();
    if (concern === 'color') ids.add('balayage-ombre');
    if (concern === 'dry') ids.add('kerastase-chronologiste');
    if (concern === 'fine') ids.add('nano-capsule-extensions');
    if (concern === 'bridal') ids.add('hydra-glow-facial');

    if (vibe === 'paris') ids.add('signature-cut-blowout');
    if (vibe === 'hollywood') ids.add('hollywood-blowout');
    if (vibe === 'softglam') ids.add('soft-glam-makeup');
    if (vibe === 'glassskin') ids.add('russian-manicure');

    if (occasion === 'wedding') {
      ids.clear();
      ids.add('royal-bridal-package');
      ids.add('kerastase-chronologiste');
    } else if (occasion === 'gala' && !ids.has('soft-glam-makeup')) {
      ids.add('soft-glam-makeup');
    }

    if (ids.size === 0) {
      ids.add('kerastase-chronologiste');
      ids.add('signature-cut-blowout');
    }

    const picked = SALON_SERVICES.filter((s) => ids.has(s.id)).slice(0, 3);
    const totalAed = picked.reduce((acc, s) => acc + s.priceAed, 0);
    const totalMin = picked.reduce((acc, s) => acc + s.durationMin, 0);
    const hijabiSuite = occasion === 'hijabi' || occasion === 'wedding';

    return { picked, totalAed, totalMin, hijabiSuite };
  }, [concern, vibe, occasion]);

  const handleSelectOption = (choice: string) => {
    if (step === 1) {
      setConcern(choice as ConcernChoice);
      setStep(2);
    } else if (step === 2) {
      setVibe(choice as VibeChoice);
      setStep(3);
    } else if (step === 3) {
      setOccasion(choice as OccasionChoice);
      setStep(4);
    }
  };

  const resetQuiz = () => {
    setConcern(null);
    setVibe(null);
    setOccasion(null);
    setStep(1);
  };

  return (
    <section
      id="quiz"
      className="py-20 md:py-24 bg-[#F2ECE4] border-t border-[#1C1917]/8"
    >
      <div className="max-w-[1000px] mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-xs tracking-[0.18em] text-[#C5A059] font-medium mb-3">
            {copy.eyebrow}
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-medium text-[#1C1917] leading-tight mb-3">
            {copy.title}
          </h2>
          <p className="text-sm md:text-base text-[#1C1917]/70 leading-relaxed">
            {copy.subtitle}
          </p>
        </div>

        <div className="bg-[#FAF8F5] rounded-xl border border-[#1C1917]/10 p-6 md:p-10">
          {/* Progress Indicator */}
          <div className="flex items-center justify-between gap-4 pb-6 mb-6 border-b border-[#1C1917]/10">
            <div className="flex items-center gap-2">
              {[1, 2, 3].map((num) => (
                <button
                  key={num}
                  type="button"
                  disabled={num > step && step < 4}
                  onClick={() => {
                    if (num <= step || step === 4) setStep(num as 1 | 2 | 3);
                  }}
                  className={`h-8 px-3 rounded-md text-xs font-medium tabular-nums transition-colors whitespace-nowrap shrink-0 ${
                    step === num
                      ? 'bg-[#1C1917] text-[#FAF8F5]'
                      : step > num
                      ? 'bg-[#C5A059]/20 text-[#1C1917] cursor-pointer'
                      : 'bg-[#F2ECE4] text-[#1C1917]/40'
                  }`}
                >
                  0{num}
                </button>
              ))}
            </div>
            {step > 1 && (
              <button
                type="button"
                onClick={resetQuiz}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1C1917]/70 hover:text-[#1C1917] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{copy.restart}</span>
              </button>
            )}
          </div>

          {step === 1 || step === 2 || step === 3 ? (
            <div>
              <p className="text-xs text-[#C5A059] font-medium mb-2">
                {copy.stepLabel} {step} / 3
              </p>
              <h3 className="font-display text-2xl md:text-3xl font-medium text-[#1C1917] mb-6">
                {questions[step].prompt[lang]}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {questions[step].options.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleSelectOption(opt.id)}
                    className="group text-start p-5 rounded-lg bg-[#F2ECE4]/55 hover:bg-[#F2ECE4] border border-[#1C1917]/10 hover:border-[#C5A059] transition-all cursor-pointer flex items-start justify-between gap-4"
                  >
                    <div>
                      <p className="text-base font-semibold text-[#1C1917] mb-1">
                        {opt.title[lang]}
                      </p>
                      <p className="text-xs text-[#1C1917]/65 leading-relaxed">
                        {opt.sub[lang]}
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#C5A059] shrink-0 mt-1 transition-transform group-hover:translate-x-1 rtl:rotate-180" />
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div>
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
                <div>
                  <p className="text-xs text-[#C5A059] font-medium mb-1">
                    {copy.resultTitle}
                  </p>
                  <h3 className="font-display text-2xl md:text-3xl font-medium text-[#1C1917]">
                    {lang === 'en'
                      ? 'Your Bespoke Rami Arabi Ritual'
                      : 'طقسكِ المصمم من رامي عربي'}
                  </h3>
                </div>
                <div className="text-start md:text-end">
                  <p className="text-xl font-semibold text-[#1C1917] tabular-nums">
                    AED {recommendation.totalAed.toLocaleString()}
                  </p>
                  <p className="text-xs text-[#1C1917]/60 tabular-nums">
                    {recommendation.totalMin}{' '}
                    {lang === 'en' ? 'mins' : 'دقيقة'} ·{' '}
                    {lang === 'en' ? 'Tabby 4x AED' : 'تابي ٤×'}{' '}
                    {Math.round(recommendation.totalAed / 4).toLocaleString()}
                  </p>
                </div>
              </div>

              <div className="space-y-3 mb-6">
                {recommendation.picked.map((srv) => (
                  <div
                    key={srv.id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-lg bg-[#F2ECE4]/60 border border-[#1C1917]/8"
                  >
                    <div className="flex items-start gap-3">
                      <Check className="w-4 h-4 text-[#C5A059] mt-0.5 shrink-0" />
                      <div>
                        <p className="text-sm font-semibold text-[#1C1917]">
                          {srv.name[lang]}
                        </p>
                        <p className="text-xs text-[#1C1917]/65 mt-0.5">
                          {srv.description[lang]}
                        </p>
                      </div>
                    </div>
                    <div className="text-xs font-medium text-[#1C1917] tabular-nums whitespace-nowrap shrink-0">
                      {srv.durationMin} {lang === 'en' ? 'min' : 'د'} · AED{' '}
                      {srv.priceAed.toLocaleString()}
                    </div>
                  </div>
                ))}
              </div>

              {recommendation.hijabiSuite && (
                <div className="flex items-center gap-2.5 text-xs text-[#1C1917] bg-[#C5A059]/15 px-4 py-3 rounded-lg mb-6">
                  <ShieldCheck className="w-4 h-4 text-[#C5A059] shrink-0" />
                  <span>{copy.hijabiNote}</span>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={resetQuiz}
                  className="text-xs font-medium text-[#1C1917]/70 hover:text-[#1C1917] underline underline-offset-4 cursor-pointer"
                >
                  {copy.restart}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onBookRecommendation(
                      recommendation.picked.map((s) => s.id),
                      recommendation.hijabiSuite
                    )
                  }
                  className="btn-gold-sheen px-6 py-3 bg-[#C5A059] hover:bg-[#B08B45] text-[#1C1917] text-sm font-semibold rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copy.bookRitual}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
