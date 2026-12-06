import React from 'react';
import { Printer, ShieldCheck, X } from 'lucide-react';
import {
  BRIDAL_VIP_PACKAGES,
  Language,
  SALON_CONTACT,
  SALON_IMAGES,
} from '../data/salonData';

interface BrochureModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  onBookPackage: (serviceIds: string[], hijabiSuite: boolean) => void;
}

export const BrochureModal: React.FC<BrochureModalProps> = ({
  isOpen,
  onClose,
  lang,
  onBookPackage,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1C1917]/65 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={
        lang === 'en'
          ? 'Bridal & VIP Packages Brochure'
          : 'كتيّب باقات العرائس وكبار الشخصيات'
      }
    >
      <div className="absolute inset-0" onClick={onClose} />

      <div className="relative z-10 w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-xl bg-[#FAF8F5] text-[#1C1917] border border-[#1C1917]/15 shadow-2xl">
        {/* Header Banner */}
        <div className="relative h-48 overflow-hidden bg-[#1C1917]">
          <img
            src={SALON_IMAGES.bridalEditorial}
            alt="Rami Arabi Bridal Atelier"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-[50%_22%] opacity-70"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1C1917] via-[#1C1917]/40 to-transparent" />
          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'en' ? 'Close brochure' : 'إغلاق'}
            className="absolute top-4 right-4 w-9 h-9 rounded-lg bg-[#FAF8F5]/90 text-[#1C1917] flex items-center justify-center hover:bg-[#FAF8F5] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
          <div className="absolute bottom-5 left-6 right-6 text-[#FAF8F5]">
            <p className="text-xs tracking-[0.18em] text-[#C5A059] font-medium mb-1">
              {lang === 'en'
                ? 'Rami Arabi Atelier · Anantara Downtown Dubai'
                : 'أتيليه رامي عربي · أنانتارا داون تاون دبي'}
            </p>
            <h3 className="font-display text-3xl font-medium">
              {lang === 'en'
                ? '2026 Bridal & VIP Hotel Guest Dossier'
                : 'دليل العرائس وضيوف الفندق VIP'}
            </h3>
          </div>
        </div>

        <div className="p-6 md:p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {BRIDAL_VIP_PACKAGES.map((pkg) => (
              <div
                key={pkg.id}
                className="p-6 rounded-xl bg-[#F2ECE4]/75 border border-[#1C1917]/10 flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs text-[#C5A059] font-medium mb-1">
                    {pkg.tier[lang]} · {pkg.durationLabel[lang]}
                  </p>
                  <h4 className="font-display text-2xl font-medium text-[#1C1917] mb-2">
                    {pkg.name[lang]}
                  </h4>
                  <p className="text-xs text-[#1C1917]/70 leading-relaxed mb-4">
                    {pkg.tagline[lang]}
                  </p>

                  <ul className="space-y-2 mb-5">
                    {pkg.includes.map((inc) => (
                      <li
                        key={inc.en}
                        className="text-xs text-[#1C1917]/85 flex items-start gap-2"
                      >
                        <span className="text-[#C5A059] font-bold">·</span>
                        <span>{inc[lang]}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-[#1C1917]/10">
                  <div className="flex items-baseline justify-between mb-3">
                    <span className="text-lg font-semibold tabular-nums">
                      AED {pkg.priceAed.toLocaleString()}
                    </span>
                    <span className="text-[11px] text-[#1C1917]/60 tabular-nums">
                      {lang === 'en' ? 'Tabby 4× AED' : 'تابي ٤×'}{' '}
                      {Math.round(pkg.priceAed / 4).toLocaleString()}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onBookPackage(pkg.serviceIds, pkg.hijabiSuiteIncluded);
                    }}
                    className="btn-gold-sheen w-full py-2.5 px-4 rounded-lg bg-[#C5A059] hover:bg-[#B08B45] text-[#1C1917] text-xs font-semibold cursor-pointer"
                  >
                    {lang === 'en' ? 'Reserve This Package' : 'احجزي هذه الباقة'}
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-lg bg-[#F2ECE4]/50 border border-[#1C1917]/10 text-xs">
            <div className="flex items-center gap-2.5 text-[#1C1917]/80">
              <ShieldCheck className="w-4 h-4 text-[#C5A059] shrink-0" />
              <span>
                {lang === 'en'
                  ? `In-suite bridal hotel preparation at Anantara Downtown Dubai available upon concierge request (${SALON_CONTACT.phoneDisplay}).`
                  : `تتوفر خدمة تحضير العروس داخل أجنحة فندق أنانتارا داون تاون دبي عند الطلب (${SALON_CONTACT.phoneDisplay}).`}
              </span>
            </div>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-[#1C1917]/15 font-medium hover:bg-[#F2ECE4] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>{lang === 'en' ? 'Save / Print PDF' : 'حفظ / طباعة'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
