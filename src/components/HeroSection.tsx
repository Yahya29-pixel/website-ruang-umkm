import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, MonitorSmartphone, PlaySquare, TrendingUp, Wallet } from 'lucide-react';
import {
  BRAND,
  IMAGES,
  WHATSAPP_MESSAGES,
  createWhatsAppUrl,
} from '../data/content';
import { BRAND_EASE, ImageWithFallback } from './MotionPrimitives';

export function HeroSection() {
  const { scrollY } = useScroll();
  const imageY = useTransform(scrollY, [0, 700], [0, 14]);
  const shapeY = useTransform(scrollY, [0, 700], [0, -28]);

  return (
    <section
      id="home"
      className="relative pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28 overflow-hidden bg-[#F9F8F1]"
    >
      {/* Subtle organic background shapes */}
      <motion.div
        style={{ y: shapeY }}
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -right-32 w-[480px] h-[480px] rounded-full bg-gradient-to-br from-[#FFBE18]/16 via-[#F4770B]/8 to-transparent blur-3xl"
      />
      <motion.div
        aria-hidden="true"
        animate={{ y: [0, -14, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute bottom-12 -left-28 w-[380px] h-[380px] rounded-full bg-gradient-to-tr from-[#075B43]/10 to-transparent blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-6 space-y-7">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: BRAND_EASE }}
              className="text-xs sm:text-sm font-semibold tracking-[0.14em] text-[#075B43]"
            >
              Digital Solutions for Business Growth
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: BRAND_EASE }}
              className="font-heading font-extrabold text-[#172B24] leading-[1.06] tracking-[-0.02em] text-[clamp(2.5rem,5.2vw,4.15rem)]"
            >
              Bisnismu Punya Potensi.{' '}
              <span className="text-[#F4770B]">Saatnya Tumbuh Lebih Besar.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16, ease: BRAND_EASE }}
              className="text-base sm:text-lg leading-relaxed text-[#68766F] max-w-[54ch]"
            >
              Ruang UMKM membantu bisnis berkembang melalui solusi digital,
              teknologi AI, strategi pemasaran, dan pengelolaan keuangan yang
              lebih cerdas.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24, ease: BRAND_EASE }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1"
            >
              <a
                href="#layanan"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#075B43] hover:bg-[#054432] text-white text-sm sm:text-base font-semibold transition-all duration-200 hover:shadow-[0_14px_28px_rgba(7,91,67,0.22)] active:scale-[0.98] whitespace-nowrap group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#075B43] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F9F8F1]"
              >
                <span>Jelajahi Layanan</span>
                <ArrowDownRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>

              <a
                href={createWhatsAppUrl(WHATSAPP_MESSAGES.general)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white hover:bg-[#EFECE0]/70 text-[#172B24] border border-[#172B24]/15 text-sm sm:text-base font-semibold transition-all duration-200 active:scale-[0.98] whitespace-nowrap group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4770B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F9F8F1]"
              >
                <span>Konsultasi Gratis</span>
                <ArrowUpRight className="w-4 h-4 text-[#F4770B] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.34, ease: BRAND_EASE }}
              className="pt-4 border-t border-[#172B24]/10 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm text-[#68766F]"
            >
              <span className="font-medium text-[#172B24]">{BRAND.positioning}</span>
              <span aria-hidden="true">·</span>
              <span>Instagram {BRAND.instagramHandle}</span>
            </motion.div>
          </div>

          {/* Right Visual Showcase Column */}
          <div className="lg:col-span-6 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.14, ease: BRAND_EASE }}
              style={{ y: imageY }}
              className="relative"
            >
              <div className="rounded-[28px] overflow-hidden bg-white shadow-[0_28px_70px_rgba(7,91,67,0.12)] border border-[#172B24]/6">
                <ImageWithFallback
                  src={IMAGES.hero}
                  alt="Ekosistem bisnis digital Ruang UMKM menampilkan website profesional, smartphone, dan ruang kerja modern"
                  loading="eager"
                  containerClassName="aspect-[16/11] w-full"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>

            {/* Clean ecosystem row below hero image */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.48, ease: BRAND_EASE }}
              className="relative z-10 mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-medium text-[#172B24]"
            >
              {[
                { icon: MonitorSmartphone, label: 'Website Bisnis', href: '#layanan' },
                { icon: PlaySquare, label: 'Kelas Video AI', href: '#kelas' },
                { icon: TrendingUp, label: 'Kelas Meta Ads', href: '#kelas' },
                { icon: Wallet, label: 'Cuan Tracker', href: '#produk' },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    className="flex items-center gap-2 py-2.5 px-3 rounded-xl bg-white/80 hover:bg-white border border-[#172B24]/6 transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap"
                  >
                    <Icon className="w-4 h-4 text-[#F4770B] shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </a>
                );
              })}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
