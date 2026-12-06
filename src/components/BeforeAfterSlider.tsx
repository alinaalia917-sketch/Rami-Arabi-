import React, { useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { Language, TRANSFORMATION_CASES, UI_COPY } from '../data/salonData';

interface BeforeAfterSliderProps {
  lang: Language;
  onBookServices: (serviceIds: string[], hijabiSuite?: boolean) => void;
}

export const BeforeAfterSlider: React.FC<BeforeAfterSliderProps> = ({
  lang,
  onBookServices,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [sliderPos, setSliderPos] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const activeCase = TRANSFORMATION_CASES[activeIndex];
  const copy = UI_COPY[lang].slider;
  const imgPositionClass = activeCase.imagePositionClass ?? 'object-center';

  const updatePosition = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(4, Math.min(96, raw));
    setSliderPos(clamped);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    updatePosition(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updatePosition(e.clientX);
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setSliderPos((p) => Math.max(4, p - 4));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setSliderPos((p) => Math.min(96, p + 4));
    } else if (e.key === 'Home') {
      e.preventDefault();
      setSliderPos(92);
    } else if (e.key === 'End') {
      e.preventDefault();
      setSliderPos(8);
    }
  };

  const quickPresets = [
    {
      id: 'before',
      label: activeCase.beforeLabel[lang],
      targetPos: 92,
      isActive: sliderPos >= 82,
    },
    {
      id: 'split',
      label: '50 / 50',
      targetPos: 50,
      isActive: sliderPos > 18 && sliderPos < 82,
    },
    {
      id: 'after',
      label: activeCase.afterLabel[lang],
      targetPos: 8,
      isActive: sliderPos <= 18,
    },
  ];

  const smoothTransition = isDragging
    ? ''
    : 'transition-[clip-path,left] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]';

  return (
    <section
      id="transformations"
      className="py-20 md:py-28 bg-[#FAF8F5] border-t border-[#1C1917]/8"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="max-w-2xl mx-auto text-center mb-10">
          <p className="text-xs tracking-[0.18em] text-[#C5A059] font-medium mb-3">
            {copy.eyebrow}
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-medium text-[#1C1917] leading-tight mb-4">
            {copy.title}
          </h2>
          <p className="text-sm md:text-base text-[#1C1917]/70 leading-relaxed">
            {copy.subtitle}
          </p>
        </div>

        {/* Preset Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
          {TRANSFORMATION_CASES.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveIndex(idx);
                  setSliderPos(50);
                }}
                className={`px-4 py-2 text-xs md:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#1C1917] text-[#FAF8F5]'
                    : 'bg-[#F2ECE4] text-[#1C1917]/75 hover:text-[#1C1917]'
                }`}
              >
                {item.title[lang]}
              </button>
            );
          })}
        </div>

        {/* Comparison Viewport & Quick-Compare Controls */}
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between gap-4 mb-3">
            <span className="text-xs text-[#1C1917]/60 tabular-nums">
              {lang === 'en' ? 'Drag handle or choose view' : 'اسحبي المؤشر أو اختاري العرض'}
            </span>
            <div
              role="group"
              aria-label={lang === 'en' ? 'Quick comparison presets' : 'أوضاع المقارنة السريعة'}
              className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#F2ECE4] border border-[#1C1917]/10"
            >
              {quickPresets.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => {
                    setIsDragging(false);
                    setSliderPos(preset.targetPos);
                  }}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                    preset.isActive
                      ? 'bg-[#1C1917] text-[#FAF8F5]'
                      : 'text-[#1C1917]/70 hover:text-[#1C1917]'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          <div
            ref={containerRef}
            dir="ltr"
            role="slider"
            tabIndex={0}
            aria-label={activeCase.title[lang]}
            aria-valuemin={4}
            aria-valuemax={96}
            aria-valuenow={Math.round(sliderPos)}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onKeyDown={handleKeyDown}
            className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#F2ECE4] border border-[#1C1917]/10 select-none touch-none cursor-ew-resize focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A059]"
          >
            {/* After Layer (Aligned Full Canvas) */}
            <img
              src={activeCase.afterImage}
              alt={`${activeCase.title[lang]} - ${activeCase.afterLabel[lang]}`}
              referrerPolicy="no-referrer"
              draggable={false}
              style={
                activeCase.afterCssFilter
                  ? { filter: activeCase.afterCssFilter }
                  : undefined
              }
              className={`absolute inset-0 w-full h-full object-cover ${imgPositionClass}`}
            />
            {activeCase.afterOverlayClass && (
              <div
                className={`pointer-events-none absolute inset-0 ${activeCase.afterOverlayClass}`}
              />
            )}

            {/* Before Layer (Exact Same Aligned Photo clipped cleanly on the left) */}
            <div
              className={`absolute inset-0 ${smoothTransition}`}
              style={{
                clipPath: `inset(0 ${100 - sliderPos}% 0 0)`,
              }}
            >
              <img
                src={activeCase.beforeImage}
                alt={`${activeCase.title[lang]} - ${activeCase.beforeLabel[lang]}`}
                referrerPolicy="no-referrer"
                draggable={false}
                style={
                  activeCase.beforeCssFilter
                    ? { filter: activeCase.beforeCssFilter }
                    : undefined
                }
                className={`w-full h-full object-cover ${imgPositionClass}`}
              />
              {activeCase.beforeOverlayClass && (
                <div
                  className={`pointer-events-none absolute inset-0 ${activeCase.beforeOverlayClass}`}
                />
              )}
            </div>

            {/* Subtle Edge Labels */}
            <span
              className={`pointer-events-none absolute top-4 left-4 bg-[#1C1917]/80 backdrop-blur-sm text-[#FAF8F5] text-xs font-medium px-3 py-1 rounded-md transition-opacity duration-150 ${
                sliderPos < 16 ? 'opacity-0' : 'opacity-100'
              }`}
            >
              {activeCase.beforeLabel[lang]}
            </span>
            <span
              className={`pointer-events-none absolute top-4 right-4 bg-[#FAF8F5]/90 backdrop-blur-sm text-[#1C1917] text-xs font-medium px-3 py-1 rounded-md transition-opacity duration-150 ${
                sliderPos > 84 ? 'opacity-0' : 'opacity-100'
              }`}
            >
              {activeCase.afterLabel[lang]}
            </span>

            {/* Vertical Divider & Brushed Gold Drag Handle */}
            <div
              className={`pointer-events-none absolute top-0 bottom-0 w-px bg-[#FAF8F5] shadow-[0_0_12px_rgba(28,25,23,0.45)] ${smoothTransition}`}
              style={{ left: `${sliderPos}%` }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-[#FAF8F5] text-[#1C1917] border border-[#C5A059] shadow-lg flex items-center justify-center">
                <MoveHorizontal className="w-4 h-4 text-[#1C1917]" />
              </div>
            </div>
          </div>

          {/* Summary Strip + 4 Editorial Outcome Cards */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-6 pb-6 border-b border-[#1C1917]/10">
            <div>
              <h3 className="font-display text-2xl font-medium text-[#1C1917]">
                {activeCase.title[lang]}
              </h3>
              <p className="text-xs text-[#1C1917]/60 mt-1">
                {activeCase.durationLabel[lang]} · {activeCase.subtitle[lang]}
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                onBookServices(
                  activeCase.recommendedServiceIds,
                  activeCase.id === 'bridal-glam-transformation'
                )
              }
              className="btn-gold-sheen px-5 py-2.5 bg-[#C5A059] hover:bg-[#B08B45] text-[#1C1917] text-xs font-semibold rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
            >
              {lang === 'en' ? 'Book This Transformation' : 'احجزي هذا التحول'}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
            {activeCase.highlights.map((hl, i) => (
              <div
                key={hl.title.en}
                className="p-4 rounded-lg bg-[#F2ECE4]/70 border border-[#1C1917]/8"
              >
                <p className="text-xs text-[#C5A059] font-medium tabular-nums mb-1.5">
                  0{i + 1}
                </p>
                <h4 className="text-sm font-semibold text-[#1C1917] mb-1">
                  {hl.title[lang]}
                </h4>
                <p className="text-xs text-[#1C1917]/70 leading-relaxed">
                  {hl.detail[lang]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
