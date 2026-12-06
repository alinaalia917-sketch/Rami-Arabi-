import React, { useState } from 'react';
import {
  Car,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { Language, SALON_CONTACT, UI_COPY } from '../data/salonData';

interface ConciergeMapSectionProps {
  lang: Language;
  onOpenBooking: () => void;
}

type MapPinId = 'lounge' | 'entrance' | 'valet';

export const ConciergeMapSection: React.FC<ConciergeMapSectionProps> = ({
  lang,
  onOpenBooking,
}) => {
  const [activePin, setActivePin] = useState<MapPinId>('lounge');
  const copy = UI_COPY[lang].concierge;

  const pinDetails: Record<
    MapPinId,
    { title: string; detail: string; coordinates: string }
  > = {
    lounge: {
      title:
        lang === 'en'
          ? 'Rami Arabi Beauty Salon — 1st Floor'
          : 'صالون رامي عربي — الطابق الأول',
      detail:
        lang === 'en'
          ? 'Ascend the central Anantara Downtown Dubai Lobby elevators directly to the 1st Floor Women’s Sanctuary.'
          : 'اصعدي بالمصاعد الرئيسية في بهو فندق أنانتارا داون تاون دبي إلى الطابق الأول.',
      coordinates: '25.1886° N, 55.2724° E',
    },
    entrance: {
      title:
        lang === 'en'
          ? 'Anantara Hotel Main Entrance'
          : 'المدخل الرئيسي لفندق أنانتارا',
      detail:
        lang === 'en'
          ? 'Located on Al Khaleej Al Tejari 1 St off Marasi Drive, Business Bay — 4 minutes from Dubai Mall.'
          : 'يقع على شارع الخليج التجاري ١ المتفرع من مراسي درايف، ٤ دقائق عن دبي مول.',
      coordinates: 'Al Khaleej Al Tejari 1 St',
    },
    valet: {
      title:
        lang === 'en'
          ? 'Complimentary Valet Drop-Off'
          : 'خدمة صف السيارات المجانية',
      detail:
        lang === 'en'
          ? 'Hand your keys to Anantara Bell Desk & present your ticket at our reception for full validation.'
          : 'سلّمي مفاتيحكِ لموظفي الفندق وقدّمي التذكرة للاستقبال لتوثيق المواقف مجاناً.',
      coordinates: 'Porte-Cochère Valet',
    },
  };

  return (
    <section
      id="location"
      className="py-20 md:py-28 bg-[#FAF8F5] border-t border-[#1C1917]/8"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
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
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href={SALON_CONTACT.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#1C1917]/15 text-xs font-semibold hover:bg-[#F2ECE4] transition-colors whitespace-nowrap"
            >
              <ExternalLink className="w-3.5 h-3.5 text-[#C5A059]" />
              <span>{copy.directionsCta}</span>
            </a>
            <a
              href={`https://wa.me/${SALON_CONTACT.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold-sheen inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#C5A059] hover:bg-[#B08B45] text-[#1C1917] text-xs font-semibold whitespace-nowrap"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>{copy.whatsappCta}</span>
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Interactive Styled Business Bay Architectural Map */}
          <div className="lg:col-span-7 rounded-xl overflow-hidden border border-[#1C1917]/12 bg-[#F2ECE4] flex flex-col justify-between">
            <div className="relative h-[340px] md:h-[380px] w-full overflow-hidden bg-[#EBE3D8]">
              {/* Architectural Street Grid & Dubai Water Canal Vector */}
              <svg
                viewBox="0 0 800 460"
                className="w-full h-full object-cover"
                aria-label="Business Bay Map around Anantara Downtown Dubai Hotel"
              >
                <rect width="800" height="460" fill="#EAE1D5" />
                {/* Dubai Water Canal curve */}
                <path
                  d="M -20 385 Q 240 340 480 390 T 830 355 L 830 470 L -20 470 Z"
                  fill="#D7CFC3"
                />
                <text
                  x="560"
                  y="418"
                  fill="#6E655B"
                  fontSize="12"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                  letterSpacing="2"
                >
                  DUBAI WATER CANAL · MARASI DRIVE
                </text>

                {/* Major Roads */}
                <path
                  d="M 0 110 L 800 85"
                  stroke="#FAF8F5"
                  strokeWidth="12"
                  fill="none"
                />
                <path
                  d="M 180 0 L 220 460"
                  stroke="#FAF8F5"
                  strokeWidth="14"
                  fill="none"
                />
                <path
                  d="M 520 0 L 495 460"
                  stroke="#FAF8F5"
                  strokeWidth="10"
                  fill="none"
                />
                <path
                  d="M 0 255 L 800 230"
                  stroke="#FAF8F5"
                  strokeWidth="16"
                  fill="none"
                />

                {/* Street Labels */}
                <text
                  x="275"
                  y="224"
                  fill="#6E655B"
                  fontSize="11"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                  letterSpacing="1.6"
                >
                  AL KHALEEJ AL TEJARI 1 ST
                </text>
                <text
                  x="55"
                  y="95"
                  fill="#6E655B"
                  fontSize="11"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                  letterSpacing="1.5"
                >
                  DOWNTOWN · BURJ KHALIFA (4 MIN)
                </text>

                {/* Anantara Building Footprint */}
                <rect
                  x="315"
                  y="148"
                  width="145"
                  height="88"
                  rx="8"
                  fill="#1C1917"
                  fillOpacity="0.08"
                  stroke="#C5A059"
                  strokeWidth="1.5"
                />
                <text
                  x="387"
                  y="196"
                  textAnchor="middle"
                  fill="#1C1917"
                  fontSize="12"
                  fontWeight="600"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  ANANTARA HOTEL
                </text>
              </svg>

              {/* Interactive Map Pins */}
              <button
                type="button"
                onClick={() => setActivePin('lounge')}
                className={`absolute top-[33%] left-[47%] -translate-x-1/2 -translate-y-1/2 px-3 py-1.5 rounded-lg text-xs font-semibold shadow-md transition-transform cursor-pointer flex items-center gap-1.5 ${
                  activePin === 'lounge'
                    ? 'bg-[#1C1917] text-[#FAF8F5] scale-105'
                    : 'bg-[#FAF8F5] text-[#1C1917] border border-[#1C1917]/20'
                }`}
              >
                <MapPin className="w-3.5 h-3.5 text-[#C5A059]" />
                <span>{lang === 'en' ? '1st Fl. Salon' : 'الصالون ط١'}</span>
              </button>

              <button
                type="button"
                onClick={() => setActivePin('entrance')}
                className={`absolute top-[52%] left-[44%] -translate-x-1/2 -translate-y-1/2 px-3 py-1.5 rounded-lg text-xs font-semibold shadow-md transition-transform cursor-pointer ${
                  activePin === 'entrance'
                    ? 'bg-[#1C1917] text-[#FAF8F5] scale-105'
                    : 'bg-[#FAF8F5] text-[#1C1917] border border-[#1C1917]/20'
                }`}
              >
                {lang === 'en' ? 'Hotel Entrance' : 'مدخل الفندق'}
              </button>

              <button
                type="button"
                onClick={() => setActivePin('valet')}
                className={`absolute top-[52%] left-[63%] -translate-x-1/2 -translate-y-1/2 px-3 py-1.5 rounded-lg text-xs font-semibold shadow-md transition-transform cursor-pointer ${
                  activePin === 'valet'
                    ? 'bg-[#1C1917] text-[#FAF8F5] scale-105'
                    : 'bg-[#FAF8F5] text-[#1C1917] border border-[#1C1917]/20'
                }`}
              >
                {lang === 'en' ? 'Free Valet' : 'فاليه مجاني'}
              </button>
            </div>

            {/* Pin Detail Readout Bar */}
            <div className="p-5 bg-[#FAF8F5] border-t border-[#1C1917]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs text-[#C5A059] font-medium tabular-nums">
                  {pinDetails[activePin].coordinates}
                </p>
                <h3 className="text-base font-semibold text-[#1C1917] mt-0.5">
                  {pinDetails[activePin].title}
                </h3>
                <p className="text-xs text-[#1C1917]/70 mt-1">
                  {pinDetails[activePin].detail}
                </p>
              </div>
              <button
                type="button"
                onClick={onOpenBooking}
                className="px-4 py-2 rounded-lg bg-[#1C1917] text-[#FAF8F5] text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer hover:bg-[#1C1917]/90"
              >
                {lang === 'en' ? 'Schedule Visit' : 'تحديد موعد'}
              </button>
            </div>
          </div>

          {/* Concierge Info Cards */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            <div className="p-5 rounded-xl bg-[#F2ECE4]/65 border border-[#1C1917]/10">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#C5A059] shrink-0 mt-1" />
                <div>
                  <h3 className="text-sm font-semibold text-[#1C1917] mb-1">
                    {copy.hotelEntranceTitle}
                  </h3>
                  <p className="text-xs text-[#1C1917]/70 leading-relaxed mb-2">
                    {copy.hotelEntranceDesc}
                  </p>
                  <p className="text-[11px] text-[#1C1917]/55">
                    {lang === 'en' ? SALON_CONTACT.addressEn : SALON_CONTACT.addressAr}
                  </p>
                </div>
              </div>
            </div>

            <div className="p-5 rounded-xl bg-[#F2ECE4]/65 border border-[#1C1917]/10">
              <div className="flex items-start gap-3">
                <Car className="w-4 h-4 text-[#C5A059] shrink-0 mt-1" />
                <div>
                  <h3 className="text-sm font-semibold text-[#1C1917] mb-1">
                    {copy.valetTitle}
                  </h3>
                  <p className="text-xs text-[#1C1917]/70 leading-relaxed">
                    {copy.valetDesc}
                  </p>
                </div>
              </div>
            </div>

            <div className="p-5 rounded-xl bg-[#F2ECE4]/65 border border-[#1C1917]/10">
              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#C5A059] shrink-0 mt-1" />
                <div>
                  <h3 className="text-sm font-semibold text-[#1C1917] mb-1">
                    {copy.hoursTitle}
                  </h3>
                  <p className="text-xs text-[#1C1917]/75 tabular-nums">
                    {lang === 'en' ? SALON_CONTACT.hoursEn : SALON_CONTACT.hoursAr}
                  </p>
                </div>
              </div>
            </div>

            <div className="p-5 rounded-xl bg-[#F2ECE4]/65 border border-[#1C1917]/10">
              <h3 className="text-sm font-semibold text-[#1C1917] mb-3">
                {copy.contactTitle}
              </h3>
              <div className="space-y-2 text-xs">
                <a
                  href={SALON_CONTACT.phoneHref}
                  className="flex items-center gap-2.5 text-[#1C1917]/80 hover:text-[#1C1917]"
                >
                  <Phone className="w-3.5 h-3.5 text-[#C5A059]" />
                  <span className="tabular-nums" dir="ltr">
                    {SALON_CONTACT.phoneDisplay}
                  </span>
                </a>
                <a
                  href={`https://wa.me/${SALON_CONTACT.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-[#1C1917]/80 hover:text-[#1C1917]"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#C5A059]" />
                  <span className="tabular-nums" dir="ltr">
                    {SALON_CONTACT.whatsappDisplay}
                  </span>
                </a>
                <a
                  href={`mailto:${SALON_CONTACT.email}`}
                  className="flex items-center gap-2.5 text-[#1C1917]/80 hover:text-[#1C1917]"
                >
                  <Mail className="w-3.5 h-3.5 text-[#C5A059]" />
                  <span>{SALON_CONTACT.email}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
