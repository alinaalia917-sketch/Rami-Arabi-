import React, { useMemo, useState } from 'react';
import { Check, Plus, Search, X } from 'lucide-react';
import {
  Language,
  SALON_SERVICES,
  ServiceCategory,
  UI_COPY,
} from '../data/salonData';

interface ServiceMenuProps {
  lang: Language;
  selectedServiceIds: string[];
  onToggleService: (id: string) => void;
  onClearServices: () => void;
  onOpenBooking: () => void;
}

export const ServiceMenu: React.FC<ServiceMenuProps> = ({
  lang,
  selectedServiceIds,
  onToggleService,
  onClearServices,
  onOpenBooking,
}) => {
  const [category, setCategory] = useState<ServiceCategory>('all');
  const [query, setQuery] = useState('');

  const copy = UI_COPY[lang].menu;

  const filteredServices = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SALON_SERVICES.filter((srv) => {
      const catMatch = category === 'all' || srv.category === category;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        srv.name.en.toLowerCase().includes(q) ||
        srv.name.ar.toLowerCase().includes(q) ||
        srv.description.en.toLowerCase().includes(q) ||
        srv.description.ar.toLowerCase().includes(q) ||
        srv.category.toLowerCase().includes(q) ||
        (q.includes('hijab') && srv.hijabiFriendly)
      );
    });
  }, [category, query]);

  const selectedTotals = useMemo(() => {
    const items = SALON_SERVICES.filter((s) => selectedServiceIds.includes(s.id));
    return {
      count: items.length,
      aed: items.reduce((sum, s) => sum + s.priceAed, 0),
      mins: items.reduce((sum, s) => sum + s.durationMin, 0),
    };
  }, [selectedServiceIds]);

  const categoryLabels: Record<ServiceCategory, string> = {
    all: copy.categories.all,
    hair: copy.categories.hair,
    bridal: copy.categories.bridal,
    nails: copy.categories.nails,
    skincare: copy.categories.skincare,
  };

  return (
    <section id="services" className="py-20 md:py-28 bg-[#FAF8F5]">
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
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

          {/* Search Input */}
          <div className="relative w-full lg:w-80 shrink-0">
            <Search className="w-4 h-4 text-[#1C1917]/45 absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={copy.searchPlaceholder}
              aria-label={copy.searchPlaceholder}
              className="w-full ps-10 pe-9 py-2.5 rounded-lg bg-[#F2ECE4]/70 border border-[#1C1917]/12 text-sm text-[#1C1917] placeholder:text-[#1C1917]/45 focus:outline-none focus:border-[#C5A059]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute top-1/2 -translate-y-1/2 end-3 text-[#1C1917]/50 hover:text-[#1C1917] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-8 pb-4 border-b border-[#1C1917]/10">
          {(Object.keys(categoryLabels) as ServiceCategory[]).map((catKey) => {
            const active = category === catKey;
            return (
              <button
                key={catKey}
                type="button"
                onClick={() => setCategory(catKey)}
                className={`px-4 py-2 rounded-lg text-xs md:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#1C1917] text-[#FAF8F5]'
                    : 'bg-[#F2ECE4]/70 text-[#1C1917]/75 hover:text-[#1C1917] hover:bg-[#F2ECE4]'
                }`}
              >
                {categoryLabels[catKey]}
              </button>
            );
          })}
        </div>

        {/* Live Estimator Strip (shows when >= 1 treatment selected) */}
        {selectedTotals.count > 0 && (
          <div className="mb-8 p-4 md:p-5 rounded-xl bg-[#1C1917] text-[#FAF8F5] flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <div>
                <span className="text-xs text-[#C5A059] block">
                  {selectedTotals.count} {copy.estimatorReady}
                </span>
                <span className="text-lg font-semibold tabular-nums">
                  AED {selectedTotals.aed.toLocaleString()}
                </span>
              </div>
              <div className="text-xs text-[#FAF8F5]/75 tabular-nums">
                {selectedTotals.mins} {lang === 'en' ? 'mins estimated' : 'دقيقة تقريباً'} ·{' '}
                {lang === 'en' ? 'Tabby 4× AED' : 'تابي ٤×'}{' '}
                {Math.round(selectedTotals.aed / 4).toLocaleString()}
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onClearServices}
                className="px-3.5 py-2 text-xs font-medium text-[#FAF8F5]/75 hover:text-[#FAF8F5] cursor-pointer"
              >
                {copy.clearSelection}
              </button>
              <button
                type="button"
                onClick={onOpenBooking}
                className="btn-gold-sheen px-5 py-2.5 rounded-lg bg-[#C5A059] hover:bg-[#B08B45] text-[#1C1917] text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copy.proceedBooking}
              </button>
            </div>
          </div>
        )}

        {/* Service Cards Grid */}
        {filteredServices.length === 0 ? (
          <div className="py-14 text-center rounded-xl bg-[#F2ECE4]/50 border border-[#1C1917]/10">
            <p className="text-sm text-[#1C1917]/75 mb-4">{copy.noResults}</p>
            <button
              type="button"
              onClick={() => {
                setCategory('all');
                setQuery('');
              }}
              className="px-4 py-2 rounded-lg bg-[#1C1917] text-[#FAF8F5] text-xs font-medium cursor-pointer"
            >
              {copy.categories.all}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredServices.map((srv) => {
              const isSelected = selectedServiceIds.includes(srv.id);
              const tabbyEach = Math.round(srv.priceAed / 4);
              return (
                <article
                  key={srv.id}
                  className={`p-6 rounded-xl border transition-all flex flex-col justify-between ${
                    isSelected
                      ? 'bg-[#F2ECE4] border-[#C5A059]'
                      : 'bg-[#F2ECE4]/45 border-[#1C1917]/10 hover:border-[#1C1917]/25'
                  }`}
                >
                  <div>
                    {/* Quiet unboxed metadata line */}
                    <div className="flex items-center gap-2 text-xs text-[#1C1917]/60 mb-2.5 tabular-nums">
                      <span>{categoryLabels[srv.category]}</span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {srv.durationMin} {lang === 'en' ? 'mins' : 'دقيقة'}
                      </span>
                      {srv.kerastasePartner && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-[#9E7B36] font-medium">Kérastase</span>
                        </>
                      )}
                    </div>

                    <h3 className="font-display text-2xl font-medium text-[#1C1917] leading-snug mb-2">
                      {srv.name[lang]}
                    </h3>

                    <p className="text-xs md:text-sm text-[#1C1917]/70 leading-relaxed mb-5">
                      {srv.description[lang]}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#1C1917]/10">
                    <div className="flex items-baseline justify-between gap-2 mb-3">
                      <div>
                        <span className="text-[11px] text-[#1C1917]/55 block">
                          {copy.startingFrom}
                        </span>
                        <span className="text-lg font-semibold text-[#1C1917] tabular-nums">
                          AED {srv.priceAed.toLocaleString()}
                        </span>
                      </div>
                      <p className="text-[11px] text-[#1C1917]/65 text-end tabular-nums">
                        {copy.tabbyPrefix} AED {tabbyEach.toLocaleString()}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onToggleService(srv.id)}
                      className={`w-full py-2.5 px-4 rounded-lg text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-[#1C1917] text-[#FAF8F5]'
                          : 'bg-[#FAF8F5] text-[#1C1917] border border-[#1C1917]/15 hover:border-[#C5A059] hover:bg-[#C5A059]/15'
                      }`}
                    >
                      {isSelected ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#C5A059]" />
                          <span>{copy.addedBooking}</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5" />
                          <span>{copy.addBooking}</span>
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
