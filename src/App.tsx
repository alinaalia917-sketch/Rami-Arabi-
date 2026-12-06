import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Calendar,
  Instagram,
  Menu,
  MessageCircle,
  Play,
  ShieldCheck,
  Star,
  X,
} from 'lucide-react';
import {
  BRIDAL_VIP_PACKAGES,
  CLIENT_REVIEWS,
  Language,
  SALON_CONTACT,
  SALON_IMAGES,
  SALON_REELS,
  UI_COPY,
} from './data/salonData';
import { ServiceMenu } from './components/ServiceMenu';
import { BeforeAfterSlider } from './components/BeforeAfterSlider';
import { ConsultationQuiz } from './components/ConsultationQuiz';
import { BookingDrawer } from './components/BookingDrawer';
import { BrochureModal } from './components/BrochureModal';
import { ConciergeMapSection } from './components/ConciergeMapSection';

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [scrolled, setScrolled] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const [selectedServiceIds, setSelectedServiceIds] = useState<string[]>([
    'kerastase-chronologiste',
  ]);
  const [hijabiRoom, setHijabiRoom] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [brochureOpen, setBrochureOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  const copy = UI_COPY[lang];

  const handleToggleService = (id: string) => {
    setSelectedServiceIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleBookWithPreset = (serviceIds: string[], preferHijabi = false) => {
    if (serviceIds.length > 0) {
      setSelectedServiceIds(serviceIds);
    }
    setHijabiRoom(preferHijabi);
    setBookingOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1C1917] pb-16 md:pb-0">
      {/* Glassmorphic Sticky Top Navigation (3-Zone Contract) */}
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-200 ${
          scrolled
            ? 'bg-[#FAF8F5]/90 backdrop-blur-md border-b border-[#1C1917]/10 py-3.5'
            : 'bg-[#1C1917]/40 backdrop-blur-sm border-b border-white/10 py-4'
        }`}
      >
        <div className="max-w-[1200px] mx-auto px-6 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element Brand Wordmark */}
          <a
            href="#top"
            className={`font-display text-2xl font-semibold tracking-tight whitespace-nowrap shrink-0 transition-colors ${
              scrolled ? 'text-[#1C1917]' : 'text-[#FAF8F5]'
            }`}
          >
            Rami Arabi
          </a>

          {/* Zone 2: 5 clean single-line navigation links */}
          <nav
            className={`hidden md:flex items-center gap-6 text-sm font-medium ${
              scrolled ? 'text-[#1C1917]/75' : 'text-[#FAF8F5]/85'
            }`}
          >
            <a
              href="#services"
              className="hover:text-[#C5A059] transition-colors whitespace-nowrap shrink-0"
            >
              {copy.nav.services}
            </a>
            <a
              href="#transformations"
              className="hover:text-[#C5A059] transition-colors whitespace-nowrap shrink-0"
            >
              {copy.nav.transformations}
            </a>
            <a
              href="#bridal"
              className="hover:text-[#C5A059] transition-colors whitespace-nowrap shrink-0"
            >
              {copy.nav.bridal}
            </a>
            <a
              href="#quiz"
              className="hover:text-[#C5A059] transition-colors whitespace-nowrap shrink-0"
            >
              {copy.nav.quiz}
            </a>
            <a
              href="#location"
              className="hover:text-[#C5A059] transition-colors whitespace-nowrap shrink-0"
            >
              {copy.nav.location}
            </a>
          </nav>

          {/* Zone 3: Primary CTA + clean EN/AR toggle */}
          <div className="flex items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={() => setLang((prev) => (prev === 'en' ? 'ar' : 'en'))}
              className={`text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                scrolled
                  ? 'text-[#1C1917]/75 hover:text-[#1C1917]'
                  : 'text-[#FAF8F5]/85 hover:text-[#FAF8F5]'
              }`}
              aria-label="Toggle language between English and Arabic"
            >
              {lang === 'en' ? 'EN | عربي' : 'عربي | EN'}
            </button>

            <button
              type="button"
              onClick={() => setBookingOpen(true)}
              className="btn-gold-sheen hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-[#C5A059] hover:bg-[#B08B45] text-[#1C1917] text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copy.nav.bookNow}
            </button>

            <button
              type="button"
              onClick={() => setMobileNavOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className={`md:hidden p-2 rounded-lg cursor-pointer ${
                scrolled ? 'text-[#1C1917]' : 'text-[#FAF8F5]'
              }`}
            >
              {mobileNavOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Menu */}
        {mobileNavOpen && (
          <div className="md:hidden bg-[#FAF8F5] text-[#1C1917] border-t border-[#1C1917]/10 px-6 py-4 space-y-3">
            <a
              href="#services"
              onClick={() => setMobileNavOpen(false)}
              className="block py-2 text-sm font-medium border-b border-[#1C1917]/8"
            >
              {copy.nav.services}
            </a>
            <a
              href="#transformations"
              onClick={() => setMobileNavOpen(false)}
              className="block py-2 text-sm font-medium border-b border-[#1C1917]/8"
            >
              {copy.nav.transformations}
            </a>
            <a
              href="#bridal"
              onClick={() => setMobileNavOpen(false)}
              className="block py-2 text-sm font-medium border-b border-[#1C1917]/8"
            >
              {copy.nav.bridal}
            </a>
            <a
              href="#quiz"
              onClick={() => setMobileNavOpen(false)}
              className="block py-2 text-sm font-medium border-b border-[#1C1917]/8"
            >
              {copy.nav.quiz}
            </a>
            <a
              href="#location"
              onClick={() => setMobileNavOpen(false)}
              className="block py-2 text-sm font-medium"
            >
              {copy.nav.location}
            </a>
          </div>
        )}
      </header>

      {/* Hero Section (Inspired by editorial full-bleed dark contrast header in reference) */}
      <section
        id="top"
        className="relative min-h-[680px] lg:min-h-[760px] flex flex-col justify-between bg-[#1C1917] text-[#FAF8F5] overflow-hidden pt-28"
      >
        <img
          src={SALON_IMAGES.heroLounge}
          alt="Rami Arabi Beauty Salon Lounge at Anantara Downtown Dubai Hotel"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-60 scale-[1.01]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1C1917] via-[#1C1917]/55 to-[#1C1917]/40" />

        <div className="relative z-10 max-w-[1200px] w-full mx-auto px-6 py-16 md:py-24 my-auto">
          <p className="text-xs tracking-[0.2em] text-[#C5A059] font-medium mb-4">
            {copy.hero.kicker}
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-7xl font-medium text-[#FAF8F5] leading-[1.06] max-w-3xl mb-6">
            {copy.hero.title}
          </h1>
          <p className="text-sm sm:text-base text-[#FAF8F5]/85 max-w-xl leading-relaxed mb-8">
            {copy.hero.subtitle}
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => setBookingOpen(true)}
              className="btn-gold-sheen px-7 py-3.5 rounded-lg bg-[#C5A059] hover:bg-[#B08B45] text-[#1C1917] text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copy.hero.primaryCta}
            </button>
            <a
              href="#services"
              className="px-6 py-3.5 rounded-lg border border-[#FAF8F5]/30 hover:border-[#FAF8F5]/65 text-[#FAF8F5] text-sm font-medium transition-colors whitespace-nowrap shrink-0"
            >
              {copy.hero.secondaryCta}
            </a>
          </div>
        </div>

        {/* 4-Column Anchored Hero Trust Strip (mirrors bottom bar of reference hero) */}
        <div className="relative z-10 border-t border-[#FAF8F5]/15 bg-[#1C1917]/75 backdrop-blur-md">
          <div className="max-w-[1200px] mx-auto px-6 py-5 grid grid-cols-2 lg:grid-cols-4 gap-6">
            {copy.hero.trust.map((item) => (
              <div key={item.value} className="space-y-0.5">
                <p className="font-display text-2xl font-semibold text-[#C5A059] tabular-nums">
                  {item.value}
                </p>
                <p className="text-xs text-[#FAF8F5]/80">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial Duo Spotlight (mirrors reference's dual side-by-side promo feature cards) */}
      <section className="py-16 md:py-20 bg-[#FAF8F5]">
        <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {/* Card 1: Private Hijabi VIP Suite */}
          <div className="group rounded-xl overflow-hidden bg-[#F2ECE4] border border-[#1C1917]/10 grid grid-cols-1 sm:grid-cols-2 items-stretch">
            <div className="p-6 md:p-8 flex flex-col justify-between">
              <div>
                <p className="text-xs text-[#C5A059] font-medium mb-2">
                  {copy.spotlight.hijabiTag}
                </p>
                <h2 className="font-display text-2xl md:text-3xl font-medium text-[#1C1917] leading-snug mb-3">
                  {copy.spotlight.hijabiTitle}
                </h2>
                <p className="text-xs md:text-sm text-[#1C1917]/70 leading-relaxed mb-6">
                  {copy.spotlight.hijabiDesc}
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleBookWithPreset(['signature-cut-blowout'], true)}
                className="inline-flex items-center gap-2 text-xs font-semibold text-[#1C1917] hover:text-[#C5A059] transition-colors cursor-pointer"
              >
                <span>{copy.spotlight.hijabiCta}</span>
                <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
              </button>
            </div>
            <div className="relative min-h-[240px] sm:min-h-full overflow-hidden">
              <img
                src={SALON_IMAGES.hijabiSuite}
                alt="Enclosed Private Hijabi VIP Suite at Rami Arabi Beauty Salon"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          </div>

          {/* Card 2: Kérastase Chronologiste & Balayage */}
          <div className="group rounded-xl overflow-hidden bg-[#1C1917] text-[#FAF8F5] border border-[#1C1917]/15 grid grid-cols-1 sm:grid-cols-2 items-stretch">
            <div className="p-6 md:p-8 flex flex-col justify-between">
              <div>
                <p className="text-xs text-[#C5A059] font-medium mb-2">
                  {copy.spotlight.kerastaseTag}
                </p>
                <h2 className="font-display text-2xl md:text-3xl font-medium text-[#FAF8F5] leading-snug mb-3">
                  {copy.spotlight.kerastaseTitle}
                </h2>
                <p className="text-xs md:text-sm text-[#FAF8F5]/75 leading-relaxed mb-6">
                  {copy.spotlight.kerastaseDesc}
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  handleBookWithPreset(['balayage-ombre', 'kerastase-chronologiste'], false)
                }
                className="inline-flex items-center gap-2 text-xs font-semibold text-[#C5A059] hover:text-[#FAF8F5] transition-colors cursor-pointer"
              >
                <span>{copy.spotlight.kerastaseCta}</span>
                <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
              </button>
            </div>
            <div className="relative min-h-[240px] sm:min-h-full overflow-hidden">
              <img
                src={SALON_IMAGES.balayageAfter}
                alt="Kérastase Chronologiste and Champagne Balayage at Rami Arabi"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Service Menu with Search, Filter & AED Estimator */}
      <ServiceMenu
        lang={lang}
        selectedServiceIds={selectedServiceIds}
        onToggleService={handleToggleService}
        onClearServices={() => setSelectedServiceIds([])}
        onOpenBooking={() => setBookingOpen(true)}
      />

      {/* Interactive Draggable Before/After Transformation Slider */}
      <BeforeAfterSlider lang={lang} onBookServices={handleBookWithPreset} />

      {/* 3-Question Hair & Beauty Consultation Quiz */}
      <ConsultationQuiz lang={lang} onBookRecommendation={handleBookWithPreset} />

      {/* Founder Story & Bridal / VIP Packages Showcase (mirrors reference's About Our Brand bento + metrics) */}
      <section
        id="bridal"
        className="py-20 md:py-28 bg-[#FAF8F5] border-t border-[#1C1917]/8"
      >
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-16">
            {/* Left Copy & Metrics */}
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs tracking-[0.18em] text-[#C5A059] font-medium">
                {copy.about.eyebrow}
              </p>
              <h2 className="font-display text-3xl md:text-5xl font-medium text-[#1C1917] leading-tight">
                {copy.about.title}
              </h2>
              <p className="text-sm md:text-base text-[#1C1917]/75 leading-relaxed">
                {copy.about.body}
              </p>

              <div className="grid grid-cols-3 gap-4 py-6 border-y border-[#1C1917]/10">
                {copy.about.stats.map((st) => (
                  <div key={st.value}>
                    <p className="font-display text-2xl md:text-3xl font-semibold text-[#1C1917] tabular-nums">
                      {st.value}
                    </p>
                    <p className="text-xs text-[#1C1917]/65 mt-1">{st.label}</p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setBrochureOpen(true)}
                  className="btn-gold-sheen px-6 py-3 rounded-lg bg-[#C5A059] hover:bg-[#B08B45] text-[#1C1917] text-xs font-semibold cursor-pointer"
                >
                  {copy.about.viewBrochure}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    handleBookWithPreset(['royal-bridal-package'], true)
                  }
                  className="px-6 py-3 rounded-lg border border-[#1C1917]/15 hover:bg-[#F2ECE4] text-xs font-semibold cursor-pointer"
                >
                  {copy.about.bookPackage}
                </button>
              </div>
            </div>

            {/* Right Bento Photography Collage */}
            <div className="lg:col-span-6 grid grid-cols-2 gap-4 items-stretch">
              <div className="aspect-[3/4] rounded-xl overflow-hidden bg-[#F2ECE4]">
                <img
                  src={SALON_IMAGES.founderRami}
                  alt="Rami Arabi, Founder and Official Kérastase UAE Brand Ambassador"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="grid grid-rows-2 gap-4">
                <div className="rounded-xl overflow-hidden bg-[#F2ECE4]">
                  <img
                    src={SALON_IMAGES.bridalEditorial}
                    alt="Royal Bridal Hair and Soft Glam Makeup"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-[50%_20%]"
                  />
                </div>
                <div className="rounded-xl overflow-hidden bg-[#F2ECE4]">
                  <img
                    src={SALON_IMAGES.hijabiSuite}
                    alt="Private Hijabi Bridal Suite at Anantara Downtown Dubai"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Editorial Bridal & VIP Package Cards */}
          <div>
            <div className="flex items-center justify-between gap-4 mb-6">
              <p className="text-xs tracking-[0.18em] text-[#C5A059] font-medium">
                {copy.about.packagesEyebrow}
              </p>
              <button
                type="button"
                onClick={() => setBrochureOpen(true)}
                className="text-xs font-semibold text-[#1C1917] underline underline-offset-4 hover:text-[#C5A059] cursor-pointer"
              >
                {copy.about.viewBrochure}
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {BRIDAL_VIP_PACKAGES.map((pkg) => (
                <div
                  key={pkg.id}
                  className="p-6 md:p-8 rounded-xl bg-[#F2ECE4]/65 border border-[#1C1917]/10 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4 mb-2">
                      <span className="text-xs text-[#C5A059] font-medium">
                        {pkg.tier[lang]} · {pkg.durationLabel[lang]}
                      </span>
                      {pkg.hijabiSuiteIncluded && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#1C1917]/75">
                          <ShieldCheck className="w-3.5 h-3.5 text-[#C5A059]" />
                          {lang === 'en' ? 'Hijabi Suite Included' : 'يشمل جناح المحجبات'}
                        </span>
                      )}
                    </div>
                    <h3 className="font-display text-2xl md:text-3xl font-medium text-[#1C1917] mb-2">
                      {pkg.name[lang]}
                    </h3>
                    <p className="text-xs md:text-sm text-[#1C1917]/70 mb-5">
                      {pkg.tagline[lang]}
                    </p>
                    <ul className="space-y-2 mb-6">
                      {pkg.includes.map((inc) => (
                        <li
                          key={inc.en}
                          className="text-xs text-[#1C1917]/80 flex items-start gap-2"
                        >
                          <span className="text-[#C5A059] font-bold">·</span>
                          <span>{inc[lang]}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-[#1C1917]/10 flex items-center justify-between gap-4">
                    <div>
                      <span className="text-xl font-semibold text-[#1C1917] tabular-nums">
                        AED {pkg.priceAed.toLocaleString()}
                      </span>
                      <span className="block text-[11px] text-[#1C1917]/60 tabular-nums">
                        {lang === 'en' ? 'Tabby 4× AED' : 'تابي ٤×'}{' '}
                        {Math.round(pkg.priceAed / 4).toLocaleString()}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        handleBookWithPreset(pkg.serviceIds, pkg.hijabiSuiteIncluded)
                      }
                      className="btn-gold-sheen px-5 py-2.5 rounded-lg bg-[#1C1917] text-[#FAF8F5] hover:bg-[#1C1917]/90 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {copy.about.bookPackage}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Salon Reels & Verified Client Reviews (mirrors right column of reference UI) */}
      <section className="py-20 md:py-24 bg-[#F2ECE4]/55 border-t border-[#1C1917]/8">
        <div className="max-w-[1200px] mx-auto px-6 space-y-20">
          {/* Instagram Portfolio / Atelier Reels */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs tracking-[0.18em] text-[#C5A059] font-medium mb-2">
                  {copy.reelsAndReviews.reelsEyebrow}
                </p>
                <h2 className="font-display text-3xl md:text-4xl font-medium text-[#1C1917]">
                  {copy.reelsAndReviews.reelsTitle}
                </h2>
              </div>
              <a
                href={SALON_CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-semibold text-[#1C1917] hover:text-[#C5A059] transition-colors"
              >
                <Instagram className="w-4 h-4 text-[#C5A059]" />
                <span>{SALON_CONTACT.instagramHandle}</span>
              </a>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              {SALON_REELS.map((reel) => (
                <button
                  key={reel.id}
                  type="button"
                  onClick={() => handleBookWithPreset([reel.serviceId], false)}
                  className="group relative aspect-[3/4] rounded-xl overflow-hidden bg-[#1C1917] text-start cursor-pointer"
                >
                  <img
                    src={reel.image}
                    alt={reel.title[lang]}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1C1917]/90 via-[#1C1917]/20 to-transparent" />
                  <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#FAF8F5]/90 text-[#1C1917] flex items-center justify-center">
                    <Play className="w-3.5 h-3.5 fill-current" />
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 text-[#FAF8F5]">
                    <p className="text-[11px] text-[#C5A059] font-medium tabular-nums mb-1">
                      {reel.category[lang]} · {reel.duration}
                    </p>
                    <p className="text-sm font-medium leading-snug">
                      {reel.title[lang]}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Client Reviews */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs tracking-[0.18em] text-[#C5A059] font-medium mb-2">
                  {copy.reelsAndReviews.reviewsEyebrow}
                </p>
                <h2 className="font-display text-3xl md:text-4xl font-medium text-[#1C1917]">
                  {copy.reelsAndReviews.reviewsTitle}
                </h2>
              </div>
              <div className="flex items-center gap-2 text-xs font-medium text-[#1C1917] tabular-nums">
                <Star className="w-4 h-4 fill-[#C5A059] text-[#C5A059]" />
                <span>4.8 / 5.0 Google Reviews (750+)</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {CLIENT_REVIEWS.map((rev) => (
                <article
                  key={rev.id}
                  className="p-6 rounded-xl bg-[#FAF8F5] border border-[#1C1917]/10 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-1 mb-4">
                      {Array.from({ length: rev.rating }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="w-3.5 h-3.5 fill-[#C5A059] text-[#C5A059]"
                        />
                      ))}
                    </div>
                    <p className="text-xs md:text-sm text-[#1C1917]/80 leading-relaxed mb-5">
                      “{rev.quote[lang]}”
                    </p>
                  </div>
                  <div className="pt-4 border-t border-[#1C1917]/8">
                    <p className="text-xs font-semibold text-[#1C1917]">
                      {rev.author}
                    </p>
                    <p className="text-[11px] text-[#1C1917]/55 mt-0.5">
                      {rev.context[lang]}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Location, Concierge & Interactive Business Bay Map */}
      <ConciergeMapSection
        lang={lang}
        onOpenBooking={() => setBookingOpen(true)}
      />

      {/* Quiet Editorial Footer */}
      <footer className="bg-[#1C1917] text-[#FAF8F5] py-12 border-t border-[#FAF8F5]/10">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="font-display text-2xl font-medium text-[#FAF8F5]">
              Rami Arabi Beauty Salon
            </p>
            <p className="text-xs text-[#FAF8F5]/60 mt-1">
              {lang === 'en' ? SALON_CONTACT.addressEn : SALON_CONTACT.addressAr}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-6 text-xs text-[#FAF8F5]/75">
            <a href="#services" className="hover:text-[#C5A059]">
              {copy.nav.services}
            </a>
            <a href="#transformations" className="hover:text-[#C5A059]">
              {copy.nav.transformations}
            </a>
            <a href="#bridal" className="hover:text-[#C5A059]">
              {copy.nav.bridal}
            </a>
            <a
              href={SALON_CONTACT.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#C5A059]"
            >
              {SALON_CONTACT.instagramHandle}
            </a>
          </div>
        </div>
      </footer>

      {/* Persistent Mobile Thumb-Friendly Action Bar (compact <= 56px, under 15% cap) */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 h-14 bg-[#FAF8F5]/95 backdrop-blur-md border-t border-[#1C1917]/12 px-4 flex items-center gap-3">
        <a
          href={`https://wa.me/${SALON_CONTACT.whatsappNumber}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 h-10 rounded-lg border border-[#1C1917]/20 bg-[#F2ECE4] text-[#1C1917] text-xs font-semibold inline-flex items-center justify-center gap-1.5 whitespace-nowrap"
        >
          <MessageCircle className="w-4 h-4 text-[#C5A059]" />
          <span>{lang === 'en' ? 'WhatsApp Chat' : 'واتساب'}</span>
        </a>
        <button
          type="button"
          onClick={() => setBookingOpen(true)}
          className="btn-gold-sheen flex-1 h-10 rounded-lg bg-[#C5A059] text-[#1C1917] text-xs font-semibold inline-flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer"
        >
          <Calendar className="w-4 h-4" />
          <span>
            {copy.nav.bookNow}
            {selectedServiceIds.length > 0 ? ` (${selectedServiceIds.length})` : ''}
          </span>
        </button>
      </div>

      {/* Multi-Step Slide-Over Booking Drawer */}
      <BookingDrawer
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
        lang={lang}
        selectedServiceIds={selectedServiceIds}
        onToggleService={handleToggleService}
        hijabiRoom={hijabiRoom}
        onToggleHijabiRoom={setHijabiRoom}
      />

      {/* Bridal & VIP Luxury Brochure Modal */}
      <BrochureModal
        isOpen={brochureOpen}
        onClose={() => setBrochureOpen(false)}
        lang={lang}
        onBookPackage={handleBookWithPreset}
      />
    </div>
  );
}
