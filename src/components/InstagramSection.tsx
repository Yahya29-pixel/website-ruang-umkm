import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Instagram } from 'lucide-react';
import { BRAND, INSTAGRAM_PREVIEW_TOPICS } from '../data/content';
import {
  BRAND_EASE,
  RevealBlock,
  StaggerGrid,
  StaggerItem,
} from './MotionPrimitives';

export function InstagramSection() {
  return (
    <section className="py-20 sm:py-24 lg:py-28 bg-[#F9F8F1]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-12">
          <RevealBlock className="lg:col-span-7 space-y-3">
            <p className="text-xs sm:text-sm font-semibold tracking-[0.12em] text-[#075B43]">
              Instagram · {BRAND.instagramHandle}
            </p>
            <h2 className="font-heading font-bold text-[#172B24] leading-[1.1] text-[clamp(2rem,3.6vw,3rem)]">
              Temukan Inspirasi Bisnis Setiap Hari.
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-[#68766F] max-w-[56ch]">
              Ikuti Ruang UMKM untuk mendapatkan tips bisnis, strategi digital
              marketing, inspirasi teknologi AI, dan edukasi pengelolaan
              keuangan.
            </p>
          </RevealBlock>

          <RevealBlock delay={0.1} className="lg:col-span-5 lg:text-right">
            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#075B43] hover:bg-[#054432] text-white text-sm sm:text-base font-semibold transition-all duration-200 hover:shadow-[0_14px_28px_rgba(7,91,67,0.2)] active:scale-[0.98] whitespace-nowrap group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#075B43] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F9F8F1]"
            >
              <Instagram className="w-4 h-4 shrink-0" />
              <span>Follow Instagram Kami</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </RevealBlock>
        </div>

        {/* Replaceable Editorial Topic Preview Cards (explicitly NOT fake posts) */}
        <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {INSTAGRAM_PREVIEW_TOPICS.map((topic) => (
            <StaggerItem key={topic.id}>
              <motion.a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -5 }}
                transition={{ duration: 0.25, ease: BRAND_EASE }}
                className={`group flex flex-col justify-between aspect-[4/5] p-6 rounded-[24px] transition-shadow duration-300 shadow-[0_10px_28px_rgba(23,43,36,0.06)] hover:shadow-[0_22px_44px_rgba(23,43,36,0.14)] ${topic.surface}`}
              >
                <div className="flex items-center justify-between gap-2 text-xs font-medium opacity-85">
                  <span>{topic.category}</span>
                  <span>{BRAND.instagramHandle}</span>
                </div>

                <div className="space-y-3">
                  <p className={`text-xs font-semibold tracking-[0.08em] ${topic.accent}`}>
                    {topic.format}
                  </p>
                  <h3 className="font-heading text-2xl font-bold leading-snug">
                    {topic.title}
                  </h3>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-current/15 text-xs font-semibold">
                  <span>Lihat di Instagram</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </motion.a>
            </StaggerItem>
          ))}
        </StaggerGrid>

        <p className="mt-6 text-xs text-[#68766F] text-center sm:text-left">
          Pratinjau topik edukasi — klik kartu mana pun untuk membuka unggahan terbaru di{' '}
          <a
            href={BRAND.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#075B43] hover:text-[#F4770B] underline underline-offset-4 transition-colors"
          >
            {BRAND.instagramHandle}
          </a>
          .
        </p>
      </div>
    </section>
  );
}
