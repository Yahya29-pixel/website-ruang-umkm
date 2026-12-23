import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Check } from 'lucide-react';
import {
  CUAN_TRACKER_FEATURES,
  IMAGES,
  WHATSAPP_MESSAGES,
  createWhatsAppUrl,
} from '../data/content';
import { BRAND_EASE, ImageWithFallback, RevealBlock } from './MotionPrimitives';

export function CuanTrackerSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const mockupY = useTransform(scrollYProgress, [0, 1], [28, -28]);

  return (
    <section
      id="produk"
      ref={sectionRef}
      className="relative py-24 sm:py-28 lg:py-32 bg-[#075B43] text-white overflow-hidden"
    >
      {/* Subtle decorative warm accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -right-28 w-[420px] h-[420px] rounded-full bg-[#FFBE18]/12 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-24 w-[380px] h-[380px] rounded-full bg-[#F4770B]/16 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Content Column */}
          <RevealBlock className="lg:col-span-6 space-y-6">
            <p className="text-xs sm:text-sm font-semibold tracking-[0.14em] text-[#FFBE18]">
              Produk Unggulan · Cuan Tracker
            </p>

            <h2 className="font-heading font-extrabold text-white leading-[1.08] text-[clamp(2.1rem,4vw,3.35rem)]">
              Catat Setiap Transaksi.{' '}
              <span className="text-[#FFBE18]">Kendalikan Keuangan Bisnismu.</span>
            </h2>

            <p className="text-base sm:text-lg leading-relaxed text-white/82 max-w-[54ch]">
              Cuan Tracker membantu Anda memahami kondisi keuangan dengan lebih
              mudah. Catat pemasukan, kontrol pengeluaran, atur anggaran, dan
              pantau perkembangan keuangan dalam satu aplikasi.
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 pt-2">
              {CUAN_TRACKER_FEATURES.map((feature, index) => (
                <motion.li
                  key={feature}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: index * 0.05, ease: BRAND_EASE }}
                  className="flex items-center gap-3 text-sm sm:text-[0.95rem] text-white/92"
                >
                  <span className="w-5 h-5 rounded-full bg-[#FFBE18] text-[#075B43] inline-flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3" strokeWidth={3} />
                  </span>
                  <span>{feature}</span>
                </motion.li>
              ))}
            </ul>

            <div className="pt-4 border-t border-white/15 flex flex-col sm:flex-row sm:items-center gap-5">
              <a
                href={createWhatsAppUrl(WHATSAPP_MESSAGES.cuanTracker)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#F4770B] hover:bg-[#DC6706] text-white text-sm sm:text-base font-semibold transition-all duration-200 hover:shadow-[0_14px_30px_rgba(244,119,11,0.35)] active:scale-[0.98] whitespace-nowrap group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFBE18] focus-visible:ring-offset-2 focus-visible:ring-offset-[#075B43]"
              >
                <span>Pelajari Cuan Tracker</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <p className="font-heading text-base font-semibold text-[#FFBE18]">
                "Catat Cuan, Atur Masa Depan."
              </p>
            </div>
          </RevealBlock>

          {/* Right Product Concept Visual */}
          <div className="lg:col-span-6">
            <motion.figure
              style={{ y: mockupY }}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, ease: BRAND_EASE }}
              className="space-y-3"
            >
              <div className="rounded-[28px] overflow-hidden border border-white/12 shadow-[0_32px_70px_rgba(0,0,0,0.28)] bg-[#054432]">
                <ImageWithFallback
                  src={IMAGES.cuanTracker}
                  alt="Ilustrasi konsep tampilan aplikasi Cuan Tracker pada perangkat laptop dan smartphone"
                  containerClassName="aspect-[4/3] w-full"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="text-xs text-white/65 text-center sm:text-right px-1">
                Ilustrasi konsep tampilan aplikasi · Bukan tangkapan layar produksi
              </figcaption>
            </motion.figure>
          </div>
        </div>
      </div>
    </section>
  );
}
