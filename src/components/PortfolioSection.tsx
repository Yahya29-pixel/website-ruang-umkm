import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Globe, Lock } from 'lucide-react';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_ITEMS,
  WHATSAPP_MESSAGES,
  createWhatsAppUrl,
  type PortfolioCategory,
  type PortfolioItem,
} from '../data/content';
import { BRAND_EASE, ImageWithFallback, RevealBlock } from './MotionPrimitives';

function BrowserFramePreview({
  item,
  featured = false,
}: {
  item: PortfolioItem;
  featured?: boolean;
}) {
  return (
    <div className="rounded-2xl overflow-hidden border border-[#172B24]/8 bg-white">
      {/* Minimal browser chrome */}
      <div className="flex items-center gap-3 px-4 py-2.5 bg-[#F9F8F1] border-b border-[#172B24]/8">
        <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
          <span className="w-2.5 h-2.5 rounded-full bg-[#172B24]/15" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#172B24]/15" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#172B24]/15" />
        </div>
        <div className="flex items-center gap-1.5 min-w-0 text-[11px] font-medium text-[#68766F] truncate">
          {item.url ? (
            <Lock className="w-3 h-3 shrink-0 text-[#075B43]" />
          ) : (
            <Globe className="w-3 h-3 shrink-0 text-[#68766F]" />
          )}
          <span className="truncate">{item.displayUrl}</span>
        </div>
      </div>

      {/* Cover: Real screenshot when provided, otherwise editorial typographic preview */}
      {item.coverImage ? (
        <ImageWithFallback
          src={item.coverImage}
          alt={`Tampilan website ${item.name}`}
          containerClassName={featured ? 'aspect-[16/9] w-full bg-[#F9F8F1]' : 'aspect-[16/10] w-full bg-[#F9F8F1]'}
          className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          fallbackTitle={item.name}
        />
      ) : (
        <div
          className={`relative flex flex-col justify-between p-6 ${
            featured ? 'min-h-[210px] sm:min-h-[240px]' : 'aspect-[16/10]'
          } ${item.accentBg} ${item.accentText} transition-transform duration-500 ease-out group-hover:scale-[1.015]`}
        >
          <div className="flex items-start justify-between gap-4">
            <span className="text-xs font-semibold tracking-[0.08em] opacity-85">
              {item.type}
            </span>
            <span className="font-heading text-xs font-bold tabular-nums opacity-75">
              {item.number}
            </span>
          </div>

          <div className="space-y-1">
            <p
              className={`font-heading font-extrabold tracking-tight leading-none ${
                featured ? 'text-4xl sm:text-5xl' : 'text-3xl sm:text-[2rem]'
              }`}
            >
              {item.name}
            </p>
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-current/15 text-[11px] font-medium opacity-80">
            <span>{item.category}</span>
            <span>{item.url ? 'Live Website' : 'Draft / Konfirmasi URL'}</span>
          </div>
        </div>
      )}
    </div>
  );
}

export function PortfolioSection() {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('Semua');

  const filteredItems =
    activeCategory === 'Semua'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory);

  const isDefaultView = activeCategory === 'Semua';
  const featuredItem = isDefaultView ? filteredItems[0] : null;
  const gridItems = isDefaultView ? filteredItems.slice(1) : filteredItems;

  return (
    <section
      id="portofolio"
      className="py-20 sm:py-24 lg:py-28 bg-white border-y border-[#172B24]/6"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header & Interactive Filter Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 lg:mb-14">
          <RevealBlock className="max-w-2xl space-y-3">
            <p className="text-xs sm:text-sm font-semibold tracking-[0.12em] text-[#F4770B]">
              Portofolio Website
            </p>
            <h2 className="font-heading font-bold text-[#172B24] leading-[1.1] text-[clamp(2rem,3.6vw,3.1rem)]">
              Hasil Karya Pembuatan Website.
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-[#68766F]">
              Berbagai jenis website yang telah dikembangkan untuk kebutuhan
              perusahaan, organisasi, personal brand, hingga produk UMKM.
            </p>
          </RevealBlock>

          <RevealBlock delay={0.08} className="shrink-0">
            <div
              role="tablist"
              aria-label="Filter kategori portofolio website"
              className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#F9F8F1] border border-[#172B24]/8"
            >
              {PORTFOLIO_CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#075B43] ${
                      isActive
                        ? 'bg-white text-[#075B43] shadow-sm font-semibold'
                        : 'text-[#68766F] hover:text-[#172B24]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </RevealBlock>
        </div>

        {/* Featured Top Project (Shown on "Semua" for balanced 1 + 3x2 grid) */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: BRAND_EASE }}
            className="space-y-6 lg:space-y-8"
          >
            {featuredItem && (
              <motion.article
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25, ease: BRAND_EASE }}
                className="group grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center p-5 sm:p-7 rounded-[28px] bg-[#F9F8F1] border border-[#172B24]/6 hover:shadow-[0_20px_48px_rgba(7,91,67,0.08)] transition-shadow duration-300"
              >
                <div className="lg:col-span-6">
                  <BrowserFramePreview item={featuredItem} featured />
                </div>

                <div className="lg:col-span-6 space-y-5 lg:pr-4">
                  <p className="text-xs font-semibold tracking-[0.08em] text-[#68766F]">
                    {featuredItem.number} · {featuredItem.category} · Pilihan Utama
                  </p>
                  <div className="space-y-2">
                    <h3 className="font-heading text-3xl sm:text-4xl font-bold text-[#172B24] leading-tight">
                      {featuredItem.name}
                    </h3>
                    <p className="text-sm font-semibold text-[#F4770B]">
                      {featuredItem.type}
                    </p>
                  </div>
                  <p className="text-base leading-relaxed text-[#68766F] max-w-[48ch]">
                    {featuredItem.description}
                  </p>

                  {featuredItem.url && (
                    <div className="pt-2">
                      <a
                        href={featuredItem.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#075B43] hover:bg-[#054432] text-white text-sm font-semibold transition-all duration-200 whitespace-nowrap group/cta focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#075B43] focus-visible:ring-offset-2"
                      >
                        <span>Kunjungi Website</span>
                        <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5" />
                      </a>
                    </div>
                  )}
                </div>
              </motion.article>
            )}

            {/* Balanced Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
              {gridItems.map((item) => (
                <motion.article
                  key={item.id}
                  layout
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.24, ease: BRAND_EASE }}
                  className="group h-full flex flex-col p-5 rounded-[24px] bg-[#F9F8F1] border border-[#172B24]/6 hover:shadow-[0_18px_40px_rgba(7,91,67,0.08)] transition-shadow duration-300"
                >
                  <BrowserFramePreview item={item} />

                  <div className="flex-1 flex flex-col pt-5 px-1">
                    <p className="text-xs font-medium text-[#68766F] mb-1.5">
                      {item.number} · {item.type}
                    </p>
                    <h3 className="font-heading text-2xl font-bold text-[#172B24] leading-snug mb-2">
                      {item.name}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#68766F] mb-5">
                      {item.description}
                    </p>

                    <div className="mt-auto pt-4 border-t border-[#172B24]/8 flex items-center justify-between gap-3">
                      {item.url ? (
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#075B43] hover:text-[#F4770B] transition-colors whitespace-nowrap group/link focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#075B43] rounded"
                        >
                          <span>Kunjungi Website</span>
                          <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                        </a>
                      ) : (
                        <span className="text-xs font-medium text-[#68766F]">
                          Menunggu ekstensi domain lengkap
                        </span>
                      )}
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Quiet inline CTA below portfolio */}
        <RevealBlock className="mt-12 pt-8 border-t border-[#172B24]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm sm:text-base text-[#68766F]">
            Ingin membuat website serupa untuk perusahaan, personal brand, atau produk Anda?
          </p>
          <a
            href={createWhatsAppUrl(WHATSAPP_MESSAGES.website)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#F4770B] hover:text-[#DC6706] transition-colors whitespace-nowrap group"
          >
            <span>Diskusikan Website Anda</span>
            <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </RevealBlock>
      </div>
    </section>
  );
}
