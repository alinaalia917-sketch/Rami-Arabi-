import React, { useMemo, useState } from 'react';
import {
  Calendar,
  Check,
  Clock,
  Info,
  MessageCircle,
  ShieldCheck,
  User,
  X,
} from 'lucide-react';
import {
  Language,
  SALON_CONTACT,
  SALON_SERVICES,
  STYLIST_OPTIONS,
  ServiceCategory,
} from '../data/salonData';

interface BookingDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  selectedServiceIds: string[];
  onToggleService: (id: string) => void;
  hijabiRoom: boolean;
  onToggleHijabiRoom: (val: boolean) => void;
}

const TIME_SLOTS = [
  '10:30 AM',
  '11:30 AM',
  '12:30 PM',
  '02:00 PM',
  '03:30 PM',
  '05:00 PM',
  '06:30 PM',
  '07:30 PM',
  '08:30 PM',
];

function buildNext14Days(lang: Language) {
  const days: Array<{ iso: string; label: string; sub: string }> = [];
  const base = new Date();
  for (let i = 0; i < 14; i++) {
    const d = new Date(base);
    d.setDate(base.getDate() + i);
    const iso = d.toISOString().split('T')[0];
    const weekday = d.toLocaleDateString(lang === 'ar' ? 'ar-AE' : 'en-AE', {
      weekday: 'short',
    });
    const dayNum = d.toLocaleDateString(lang === 'ar' ? 'ar-AE' : 'en-AE', {
      day: 'numeric',
      month: 'short',
    });
    days.push({ iso, label: weekday, sub: dayNum });
  }
  return days;
}

export const BookingDrawer: React.FC<BookingDrawerProps> = ({
  isOpen,
  onClose,
  lang,
  selectedServiceIds,
  onToggleService,
  hijabiRoom,
  onToggleHijabiRoom,
}) => {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [filterCat, setFilterCat] = useState<ServiceCategory>('all');
  const [showHijabiTooltip, setShowHijabiTooltip] = useState(false);
  const [stylistId, setStylistId] = useState(STYLIST_OPTIONS[0].id);

  const upcomingDays = useMemo(() => buildNext14Days(lang), [lang]);
  const [selectedDate, setSelectedDate] = useState(upcomingDays[1]?.iso ?? upcomingDays[0].iso);
  const [selectedTime, setSelectedTime] = useState('02:00 PM');

  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [clientNotes, setClientNotes] = useState('');
  const [formError, setFormError] = useState('');
  const [confirmedRef, setConfirmedRef] = useState<string | null>(null);

  const selectedServices = useMemo(
    () => SALON_SERVICES.filter((s) => selectedServiceIds.includes(s.id)),
    [selectedServiceIds]
  );

  const totalAed = useMemo(
    () => selectedServices.reduce((sum, s) => sum + s.priceAed, 0),
    [selectedServices]
  );

  const totalMin = useMemo(
    () => selectedServices.reduce((sum, s) => sum + s.durationMin, 0),
    [selectedServices]
  );

  const filteredServices = useMemo(() => {
    if (filterCat === 'all') return SALON_SERVICES;
    return SALON_SERVICES.filter((s) => s.category === filterCat);
  }, [filterCat]);

  const activeStylist = STYLIST_OPTIONS.find((s) => s.id === stylistId) ?? STYLIST_OPTIONS[0];
  const activeDateObj = upcomingDays.find((d) => d.iso === selectedDate) ?? upcomingDays[0];

  const whatsappUrl = useMemo(() => {
    const servicesText =
      selectedServices.length > 0
        ? selectedServices.map((s) => `• ${s.name.en} (AED ${s.priceAed})`).join('\n')
        : '• Salon Consultation';
    const message = [
      'Hello Rami Arabi Beauty Salon Concierge,',
      'I would like to confirm an appointment at Anantara Downtown Dubai:',
      '',
      `Guest: ${clientName || 'VIP Guest'}`,
      `Phone: ${clientPhone || 'Provided upon chat'}`,
      `Date & Time: ${activeDateObj.sub} (${activeDateObj.label}) at ${selectedTime}`,
      `Stylist: ${activeStylist.name.en}`,
      `Private Hijabi VIP Suite: ${hijabiRoom ? 'Yes — Enclosed Suite Requested' : 'Main Women Lounge'}`,
      '',
      'Selected Treatments:',
      servicesText,
      '',
      `Estimated Total: AED ${totalAed.toLocaleString()} (${totalMin} mins)`,
      clientNotes ? `Notes: ${clientNotes}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    return `https://wa.me/${SALON_CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;
  }, [
    selectedServices,
    clientName,
    clientPhone,
    activeDateObj,
    selectedTime,
    activeStylist,
    hijabiRoom,
    totalAed,
    totalMin,
    clientNotes,
  ]);

  if (!isOpen) return null;

  const handleOnlineConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName.trim() || clientPhone.trim().length < 7) {
      setFormError(
        lang === 'en'
          ? 'Please enter your name and a valid contact phone number.'
          : 'يرجى إدخال الاسم ورقم هاتف صحيح للتأكيد.'
      );
      return;
    }
    setFormError('');
    const refCode = `RA-${Math.floor(10000 + Math.random() * 89999)}`;
    setConfirmedRef(refCode);
  };

  const resetAndClose = () => {
    setConfirmedRef(null);
    setStep(1);
    onClose();
  };

  const stepLabels =
    lang === 'en'
      ? ['Treatments', 'Hijabi Suite', 'Stylist & Time', 'Confirm']
      : ['الخدمات', 'جناح المحجبات', 'الخبير والموعد', 'التأكيد'];

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#1C1917]/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={lang === 'en' ? 'Appointment Concierge' : 'حجز الموعد'}
    >
      <div className="absolute inset-0" onClick={resetAndClose} />

      <div className="relative z-10 w-full max-w-xl bg-[#FAF8F5] text-[#1C1917] h-full flex flex-col shadow-2xl border-s border-[#1C1917]/10">
        {/* Drawer Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-[#1C1917]/10 bg-[#FAF8F5]">
          <div>
            <p className="text-xs tracking-[0.16em] text-[#C5A059] font-medium">
              {lang === 'en' ? 'Anantara Downtown Dubai' : 'فندق أنانتارا داون تاون دبي'}
            </p>
            <h2 className="font-display text-2xl font-medium text-[#1C1917]">
              {lang === 'en' ? 'Reservation Concierge' : 'تنسيق موعدكِ'}
            </h2>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label={lang === 'en' ? 'Close drawer' : 'إغلاق'}
            className="w-10 h-10 rounded-lg border border-[#1C1917]/12 flex items-center justify-center hover:bg-[#F2ECE4] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Stepper */}
        {!confirmedRef && (
          <div className="grid grid-cols-4 gap-2 px-6 py-3 bg-[#F2ECE4]/65 border-b border-[#1C1917]/8">
            {stepLabels.map((lbl, idx) => {
              const sNum = (idx + 1) as 1 | 2 | 3 | 4;
              const active = step === sNum;
              const passed = step > sNum;
              return (
                <button
                  key={lbl}
                  type="button"
                  onClick={() => setStep(sNum)}
                  className={`py-2 px-2 rounded-md text-xs font-medium transition-colors text-center truncate cursor-pointer ${
                    active
                      ? 'bg-[#1C1917] text-[#FAF8F5]'
                      : passed
                      ? 'bg-[#C5A059]/20 text-[#1C1917]'
                      : 'text-[#1C1917]/55 hover:text-[#1C1917]'
                  }`}
                >
                  {idx + 1}. {lbl}
                </button>
              );
            })}
          </div>
        )}

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {confirmedRef ? (
            <div className="py-8 text-center">
              <div className="w-12 h-12 rounded-full bg-[#C5A059]/20 text-[#1C1917] flex items-center justify-center mx-auto mb-5">
                <Check className="w-6 h-6 text-[#C5A059]" />
              </div>
              <p className="text-xs tracking-[0.16em] text-[#C5A059] font-medium mb-2">
                {lang === 'en' ? 'Reservation Confirmed' : 'تم تأكيد الحجز'}
              </p>
              <h3 className="font-display text-3xl font-medium text-[#1C1917] mb-2">
                {lang === 'en'
                  ? `We look forward to welcoming you, ${clientName}`
                  : `يسعدنا استقبالكِ، ${clientName}`}
              </h3>
              <p className="text-xs text-[#1C1917]/65 tabular-nums mb-6">
                {lang === 'en' ? 'Reference' : 'رقم الحجز'}: {confirmedRef}
              </p>

              <div className="text-start bg-[#F2ECE4]/70 border border-[#1C1917]/10 rounded-xl p-5 space-y-3 mb-6 text-sm">
                <div className="flex justify-between gap-4">
                  <span className="text-[#1C1917]/65">
                    {lang === 'en' ? 'Date & Time' : 'التاريخ والوقت'}
                  </span>
                  <span className="font-medium tabular-nums">
                    {activeDateObj.sub} · {selectedTime}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#1C1917]/65">
                    {lang === 'en' ? 'Stylist' : 'الخبير'}
                  </span>
                  <span className="font-medium">{activeStylist.name[lang]}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#1C1917]/65">
                    {lang === 'en' ? 'Suite' : 'الجناح'}
                  </span>
                  <span className="font-medium">
                    {hijabiRoom
                      ? lang === 'en'
                        ? 'Private Hijabi VIP Suite'
                        : 'جناح المحجبات الخاص VIP'
                      : lang === 'en'
                      ? 'Main Women’s Lounge'
                      : 'الصالة الرئيسية للسيدات'}
                  </span>
                </div>
                <div className="pt-3 border-t border-[#1C1917]/10 flex justify-between gap-4">
                  <span className="font-semibold">
                    {lang === 'en' ? 'Estimated Total' : 'الإجمالي التقديري'}
                  </span>
                  <span className="font-semibold tabular-nums">
                    AED {totalAed.toLocaleString()} ({totalMin}{' '}
                    {lang === 'en' ? 'min' : 'د'})
                  </span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-[#1C1917] text-[#FAF8F5] text-xs font-semibold hover:bg-[#1C1917]/90 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#C5A059]" />
                  <span>
                    {lang === 'en' ? 'Send Copy via WhatsApp' : 'إرسال نسخة عبر واتساب'}
                  </span>
                </a>
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="flex-1 py-3 px-4 rounded-lg border border-[#1C1917]/15 text-xs font-semibold hover:bg-[#F2ECE4] transition-colors cursor-pointer"
                >
                  {lang === 'en' ? 'Return to Salon' : 'العودة للرئيسية'}
                </button>
              </div>
            </div>
          ) : step === 1 ? (
            <div>
              <h3 className="font-display text-2xl font-medium mb-1">
                {lang === 'en' ? 'Select Your Treatments' : 'اختاري الخدمات المطلوبة'}
              </h3>
              <p className="text-xs text-[#1C1917]/65 mb-4">
                {lang === 'en'
                  ? 'Select one or multiple services for combined duration & AED calculation.'
                  : 'يمكنكِ اختيار أكثر من خدمة لحساب الوقت والتكلفة الإجمالية.'}
              </p>

              {/* Category Filter */}
              <div className="flex flex-wrap gap-1.5 mb-4">
                {(
                  [
                    ['all', lang === 'en' ? 'All' : 'الكل'],
                    ['hair', lang === 'en' ? 'Hair & Color' : 'الشعر'],
                    ['bridal', lang === 'en' ? 'Bridal & Glam' : 'العرائس'],
                    ['nails', lang === 'en' ? 'Nails & Lashes' : 'الأظافر'],
                    ['skincare', lang === 'en' ? 'Skincare & Spa' : 'البشرة'],
                  ] as const
                ).map(([cat, label]) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setFilterCat(cat)}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      filterCat === cat
                        ? 'bg-[#1C1917] text-[#FAF8F5]'
                        : 'bg-[#F2ECE4] text-[#1C1917]/75 hover:text-[#1C1917]'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <div className="space-y-2.5">
                {filteredServices.map((srv) => {
                  const picked = selectedServiceIds.includes(srv.id);
                  return (
                    <button
                      key={srv.id}
                      type="button"
                      onClick={() => onToggleService(srv.id)}
                      className={`w-full text-start p-4 rounded-lg border transition-colors flex items-start justify-between gap-4 cursor-pointer ${
                        picked
                          ? 'bg-[#F2ECE4] border-[#C5A059]'
                          : 'bg-white/60 border-[#1C1917]/10 hover:border-[#1C1917]/25'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div
                          className={`mt-0.5 w-5 h-5 rounded flex items-center justify-center border shrink-0 ${
                            picked
                              ? 'bg-[#C5A059] border-[#C5A059] text-[#1C1917]'
                              : 'border-[#1C1917]/25 bg-transparent'
                          }`}
                        >
                          {picked && <Check className="w-3.5 h-3.5" />}
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-[#1C1917]">
                            {srv.name[lang]}
                          </p>
                          <p className="text-xs text-[#1C1917]/60 mt-0.5">
                            {srv.durationMin} {lang === 'en' ? 'mins' : 'دقيقة'}
                          </p>
                        </div>
                      </div>
                      <span className="text-sm font-semibold tabular-nums whitespace-nowrap shrink-0">
                        AED {srv.priceAed.toLocaleString()}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : step === 2 ? (
            <div>
              <h3 className="font-display text-2xl font-medium mb-2">
                {lang === 'en' ? 'Suite Privacy Preference' : 'تفضيل خصوصية الجناح'}
              </h3>
              <p className="text-xs text-[#1C1917]/65 mb-6">
                {lang === 'en'
                  ? 'Every treatment at Rami Arabi can be performed in our sunlit main women’s lounge or our private enclosed suite.'
                  : 'تتوفر جميع الخدمات إما في الصالة الرئيسية للسيدات أو داخل جناح المحجبات المغلق بالكامل.'}
              </p>

              <div className="p-5 rounded-xl bg-[#F2ECE4]/80 border border-[#1C1917]/10 mb-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <ShieldCheck className="w-5 h-5 text-[#C5A059] shrink-0 mt-0.5" />
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="text-base font-semibold text-[#1C1917]">
                          {lang === 'en'
                            ? 'Request Private Hijabi Room'
                            : 'طلب غرفة المحجبات الخاصة VIP'}
                        </h4>
                        <button
                          type="button"
                          onClick={() => setShowHijabiTooltip((v) => !v)}
                          aria-label="Private Hijabi Room details"
                          className="text-[#1C1917]/60 hover:text-[#1C1917] cursor-pointer"
                        >
                          <Info className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-xs text-[#1C1917]/70 mt-1 leading-relaxed">
                        {lang === 'en'
                          ? 'Fully enclosed VIP sanctuary with private wash basin & dedicated female stylists.'
                          : 'جناح خاص مغلق بالكامل مع حوض غسيل منفصل وفريق خبيرات نسائي بالكامل.'}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    role="switch"
                    aria-checked={hijabiRoom}
                    onClick={() => onToggleHijabiRoom(!hijabiRoom)}
                    className={`w-12 h-7 rounded-full transition-colors p-1 shrink-0 cursor-pointer ${
                      hijabiRoom ? 'bg-[#C5A059]' : 'bg-[#1C1917]/20'
                    }`}
                  >
                    <span
                      className={`block w-5 h-5 rounded-full bg-[#FAF8F5] transition-transform ${
                        hijabiRoom
                          ? lang === 'ar'
                            ? '-translate-x-5'
                            : 'translate-x-5'
                          : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>

                {(showHijabiTooltip || hijabiRoom) && (
                  <div className="mt-4 pt-4 border-t border-[#1C1917]/10 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#1C1917]/80">
                    <div>
                      <p className="font-semibold text-[#1C1917] mb-0.5">
                        {lang === 'en' ? '100% Visual & Sound Privacy' : 'خصوصية بصرية وصوتية كاملة'}
                      </p>
                      <p>
                        {lang === 'en'
                          ? 'Floor-to-ceiling acoustic walls & blackout sheer drapery.'
                          : 'جدران عازلة وستائر مزدوجة من السقف للأرض.'}
                      </p>
                    </div>
                    <div>
                      <p className="font-semibold text-[#1C1917] mb-0.5">
                        {lang === 'en' ? 'All-Female Master Team' : 'فريق نسائي متخصص'}
                      </p>
                      <p>
                        {lang === 'en'
                          ? 'Private hair wash chair and discreet Anantara corridor entry.'
                          : 'مغسلة شعر داخلية ومدخل خاص هادئ.'}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <div className="p-4 rounded-lg border border-[#1C1917]/10 text-xs text-[#1C1917]/70 leading-relaxed">
                {lang === 'en'
                  ? 'Note: No additional surcharge is added for reserving the Private Hijabi VIP Suite. Simply toggle above so our reception prepares your suite prior to valet arrival.'
                  : 'ملاحظة: لا توجد أي رسوم إضافية لحجز جناح المحجبات الخاص. فقط قومي بتفعيل الخيار ليتم تجهيز الجناح قبل وصولكِ.'}
              </div>
            </div>
          ) : step === 3 ? (
            <div className="space-y-6">
              <div>
                <h3 className="font-display text-2xl font-medium mb-3">
                  {lang === 'en' ? 'Preferred Specialist' : 'اختيار الخبير أو الخبيرة'}
                </h3>
                <div className="space-y-2.5">
                  {STYLIST_OPTIONS.map((sty) => {
                    const active = stylistId === sty.id;
                    return (
                      <button
                        key={sty.id}
                        type="button"
                        onClick={() => setStylistId(sty.id)}
                        className={`w-full text-start p-3.5 rounded-lg border transition-colors flex items-center gap-3 cursor-pointer ${
                          active
                            ? 'bg-[#F2ECE4] border-[#C5A059]'
                            : 'bg-white/60 border-[#1C1917]/10 hover:border-[#1C1917]/25'
                        }`}
                      >
                        {sty.image ? (
                          <img
                            src={sty.image}
                            alt={sty.name[lang]}
                            referrerPolicy="no-referrer"
                            className="w-11 h-11 rounded-full object-cover shrink-0"
                          />
                        ) : (
                          <div className="w-11 h-11 rounded-full bg-[#1C1917]/8 flex items-center justify-center shrink-0">
                            <User className="w-4 h-4 text-[#1C1917]/70" />
                          </div>
                        )}
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-semibold text-[#1C1917]">
                            {sty.name[lang]}
                          </p>
                          <p className="text-xs text-[#1C1917]/65 truncate">
                            {sty.role[lang]}
                          </p>
                        </div>
                        {active && <Check className="w-4 h-4 text-[#C5A059] shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Calendar className="w-4 h-4 text-[#C5A059]" />
                  <h4 className="text-sm font-semibold">
                    {lang === 'en' ? 'Select Date' : 'اختاري التاريخ'}
                  </h4>
                </div>
                <div className="flex gap-2 overflow-x-auto pb-2">
                  {upcomingDays.map((day) => {
                    const active = selectedDate === day.iso;
                    return (
                      <button
                        key={day.iso}
                        type="button"
                        onClick={() => setSelectedDate(day.iso)}
                        className={`px-3.5 py-2.5 rounded-lg border text-center shrink-0 transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#1C1917] text-[#FAF8F5] border-[#1C1917]'
                            : 'bg-white/70 border-[#1C1917]/10 text-[#1C1917] hover:border-[#C5A059]'
                        }`}
                      >
                        <span className="block text-[11px] opacity-75">{day.label}</span>
                        <span className="block text-xs font-semibold tabular-nums mt-0.5">
                          {day.sub}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Clock className="w-4 h-4 text-[#C5A059]" />
                  <h4 className="text-sm font-semibold">
                    {lang === 'en'
                      ? 'Select Time Slot (10:30 AM – 8:30 PM)'
                      : 'اختاري الوقت المناسب'}
                  </h4>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {TIME_SLOTS.map((slot) => {
                    const active = selectedTime === slot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setSelectedTime(slot)}
                        className={`py-2.5 px-2 rounded-lg border text-xs font-medium tabular-nums transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#C5A059] text-[#1C1917] border-[#C5A059] font-semibold'
                            : 'bg-white/70 border-[#1C1917]/10 text-[#1C1917] hover:border-[#1C1917]/30'
                        }`}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          ) : (
            <form id="booking-confirm-form" onSubmit={handleOnlineConfirm} className="space-y-4">
              <h3 className="font-display text-2xl font-medium">
                {lang === 'en' ? 'Guest Details & Confirmation' : 'بيانات الضيفة وتأكيد الحجز'}
              </h3>

              {/* Summary box */}
              <div className="p-4 rounded-lg bg-[#F2ECE4]/80 border border-[#1C1917]/10 text-xs space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-[#1C1917]/65">
                    {lang === 'en' ? 'Date & Time' : 'الموعد'}
                  </span>
                  <span className="font-medium tabular-nums">
                    {activeDateObj.sub} · {selectedTime}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#1C1917]/65">
                    {lang === 'en' ? 'Suite' : 'الجناح'}
                  </span>
                  <span className="font-medium">
                    {hijabiRoom
                      ? lang === 'en'
                        ? 'Private Hijabi VIP Suite'
                        : 'جناح المحجبات الخاص'
                      : lang === 'en'
                      ? 'Main Women’s Lounge'
                      : 'الصالة الرئيسية'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#1C1917]/65">
                    {lang === 'en' ? 'Treatments' : 'الخدمات'}
                  </span>
                  <span className="font-medium tabular-nums">
                    {selectedServices.length || 1} ({totalMin || 45}{' '}
                    {lang === 'en' ? 'mins' : 'د'})
                  </span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium mb-1.5">
                  {lang === 'en' ? 'Full Name *' : 'الاسم الكامل *'}
                </label>
                <input
                  type="text"
                  required
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder={lang === 'en' ? 'e.g., Amira Al Hashimi' : 'مثال: أميرة الهاشمي'}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#1C1917]/15 text-sm focus:outline-none focus:border-[#C5A059]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium mb-1.5">
                    {lang === 'en' ? 'Mobile / WhatsApp *' : 'رقم الجوال / واتساب *'}
                  </label>
                  <input
                    type="tel"
                    required
                    value={clientPhone}
                    onChange={(e) => setClientPhone(e.target.value)}
                    placeholder="+971 50 000 0000"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#1C1917]/15 text-sm focus:outline-none focus:border-[#C5A059]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1.5">
                    {lang === 'en' ? 'Email (Optional)' : 'البريد الإلكتروني (اختياري)'}
                  </label>
                  <input
                    type="email"
                    value={clientEmail}
                    onChange={(e) => setClientEmail(e.target.value)}
                    placeholder="guest@domain.com"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#1C1917]/15 text-sm focus:outline-none focus:border-[#C5A059]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium mb-1.5">
                  {lang === 'en'
                    ? 'Valet, Hair History, or Bridal Notes'
                    : 'ملاحظات إضافية أو تفاصيل الفاليه'}
                </label>
                <textarea
                  rows={2}
                  value={clientNotes}
                  onChange={(e) => setClientNotes(e.target.value)}
                  placeholder={
                    lang === 'en'
                      ? 'Optional preferences for your stylist...'
                      : 'أي تفضيلات إضافية لفريقنا...'
                  }
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#1C1917]/15 text-sm focus:outline-none focus:border-[#C5A059]"
                />
              </div>

              {formError && (
                <p className="text-xs text-red-700 font-medium">{formError}</p>
              )}
            </form>
          )}
        </div>

        {/* Drawer Footer */}
        {!confirmedRef && (
          <div className="px-6 py-4 border-t border-[#1C1917]/10 bg-[#FAF8F5]">
            <div className="flex items-center justify-between text-xs mb-3">
              <div>
                <span className="text-[#1C1917]/65">
                  {selectedServices.length}{' '}
                  {lang === 'en' ? 'selected' : 'خدمات'} · {totalMin}{' '}
                  {lang === 'en' ? 'mins' : 'دقيقة'}
                </span>
                {hijabiRoom && (
                  <span className="ms-2 text-[#C5A059] font-medium">
                    · {lang === 'en' ? 'Hijabi Suite' : 'جناح خاص'}
                  </span>
                )}
              </div>
              <div className="text-end">
                <span className="text-base font-semibold tabular-nums">
                  AED {totalAed.toLocaleString()}
                </span>
                {totalAed > 0 && (
                  <span className="block text-[11px] text-[#1C1917]/60 tabular-nums">
                    {lang === 'en' ? 'Tabby 4× AED' : 'تابي ٤×'}{' '}
                    {Math.round(totalAed / 4).toLocaleString()}
                  </span>
                )}
              </div>
            </div>

            {step < 4 ? (
              <div className="flex items-center gap-3">
                {step > 1 && (
                  <button
                    type="button"
                    onClick={() => setStep((s) => (s - 1) as 1 | 2 | 3)}
                    className="px-4 py-3 rounded-lg border border-[#1C1917]/15 text-xs font-semibold hover:bg-[#F2ECE4] transition-colors cursor-pointer"
                  >
                    {lang === 'en' ? 'Back' : 'السابق'}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setStep((s) => (s + 1) as 2 | 3 | 4)}
                  className="btn-gold-sheen flex-1 py-3 px-5 rounded-lg bg-[#C5A059] hover:bg-[#B08B45] text-[#1C1917] text-xs font-semibold cursor-pointer"
                >
                  {lang === 'en' ? 'Continue' : 'التالي'}
                </button>
              </div>
            ) : (
              <div className="flex flex-col sm:flex-row gap-2.5">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-[#1C1917] text-[#FAF8F5] text-xs font-semibold hover:bg-[#1C1917]/90 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#C5A059]" />
                  <span>
                    {lang === 'en'
                      ? 'Confirm via Instant WhatsApp'
                      : 'تأكيد فوري عبر واتساب'}
                  </span>
                </a>
                <button
                  type="submit"
                  form="booking-confirm-form"
                  className="btn-gold-sheen flex-1 py-3 px-4 rounded-lg bg-[#C5A059] hover:bg-[#B08B45] text-[#1C1917] text-xs font-semibold cursor-pointer"
                >
                  {lang === 'en' ? 'Confirm Online' : 'تأكيد الحجز أونلاين'}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
