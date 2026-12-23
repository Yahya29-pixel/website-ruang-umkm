import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Instagram, MessageCircle } from 'lucide-react';
import {
  BRAND,
  NAV_LINKS,
  SERVICES,
  WHATSAPP_MESSAGES,
  createWhatsAppUrl,
} from '../data/content';
import { RuangUMKMLogo } from './RuangUMKMLogo';
import { RevealBlock } from './MotionPrimitives';

export function FinalCtaAndFooter() {
  return (
    <>
      {/* Final Call to Action */}
      <section className="relative py-20 sm:py-28 bg-[#075B43] text-white overflow-hidden">
        {/* Decorative warm orange/yellow organic shapes */}
        <motion.div
          aria-hidden="true"
          animate={{ scale: [1, 1.06, 1], opacity: [0.22, 0.3, 0.22] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -top-24 -right-20 w-[340px] h-[340px] rounded-full bg-[#F4770B]"
        />
        <motion.div
          aria-hidden="true"
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -bottom-28 -left-20 w-[280px] h-[280px] rounded-full bg-[#FFBE18]/25"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#075B43] via-[#075B43]/95 to-[#043628]"
        />

        <div className="relative max-w-4xl mx-auto px-5 sm:px-8 text-center">
          <RevealBlock className="space-y-6">
            <p className="text-xs sm:text-sm font-semibold tracking-[0.14em] text-[#FFBE18]">
              Saatnya Mulai
            </p>

            <h2 className="font-heading font-extrabold text-white leading-[1.08] text-[clamp(2.1rem,4.4vw,3.6rem)]">
              Sudah Siap Membawa Bisnismu ke Level Berikutnya?
            </h2>

            <p className="text-base sm:text-lg leading-relaxed text-white/82 max-w-[54ch] mx-auto">
              Temukan solusi digital yang tepat untuk membangun, memasarkan, dan
              mengembangkan bisnis bersama Ruang UMKM.
            </p>

            <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5">
              <a
                href={createWhatsAppUrl(WHATSAPP_MESSAGES.general)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-[#F4770B] hover:bg-[#DC6706] text-white text-sm sm:text-base font-semibold transition-all duration-200 hover:shadow-[0_14px_32px_rgba(244,119,11,0.36)] active:scale-[0.98] whitespace-nowrap group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFBE18] focus-visible:ring-offset-2 focus-visible:ring-offset-[#075B43]"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>Konsultasi via WhatsApp</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-white/10 hover:bg-white/18 text-white border border-white/25 text-sm sm:text-base font-semibold transition-all duration-200 active:scale-[0.98] whitespace-nowrap group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFBE18] focus-visible:ring-offset-2 focus-visible:ring-offset-[#075B43]"
              >
                <Instagram className="w-4 h-4 shrink-0" />
                <span>Kunjungi Instagram</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* Footer */}
      <footer id="kontak" className="bg-[#F9F8F1] text-[#172B24] pt-16 pb-10 border-t border-[#172B24]/8">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-[#172B24]/10">
            {/* Brand column */}
            <div className="lg:col-span-4 space-y-4">
              <RuangUMKMLogo variant="light" />
              <p className="text-sm leading-relaxed text-[#68766F] max-w-[34ch]">
                Partner digital untuk membantu UMKM berkembang melalui teknologi,
                edukasi, dan solusi bisnis modern.
              </p>
              <p className="font-heading text-sm font-semibold text-[#F4770B]">
                "{BRAND.tagline}"
              </p>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-2 space-y-4">
              <h3 className="font-heading text-base font-bold text-[#075B43]">
                Navigasi
              </h3>
              <ul className="space-y-2.5 text-sm">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-[#68766F] hover:text-[#075B43] transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="#portofolio"
                    className="text-[#68766F] hover:text-[#075B43] transition-colors"
                  >
                    Portofolio
                  </a>
                </li>
                <li>
                  <a
                    href="#kontak"
                    className="text-[#68766F] hover:text-[#075B43] transition-colors"
                  >
                    Kontak
                  </a>
                </li>
              </ul>
            </div>

            {/* Our Services */}
            <div className="lg:col-span-3 space-y-4">
              <h3 className="font-heading text-base font-bold text-[#075B43]">
                Layanan Kami
              </h3>
              <ul className="space-y-2.5 text-sm">
                {SERVICES.map((service) => (
                  <li key={service.id}>
                    <a
                      href={service.targetSection ?? '#layanan'}
                      className="text-[#68766F] hover:text-[#075B43] transition-colors"
                    >
                      {service.category === 'Website Development'
                        ? 'Website Development'
                        : service.title.replace('Aplikasi ', '')}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div className="lg:col-span-3 space-y-4">
              <h3 className="font-heading text-base font-bold text-[#075B43]">
                Kontak
              </h3>
              <ul className="space-y-3 text-sm">
                <li>
                  <a
                    href={BRAND.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 text-[#172B24] hover:text-[#075B43] transition-colors"
                  >
                    <Instagram className="w-4 h-4 shrink-0 text-[#F4770B]" />
                    <span>{BRAND.instagramHandle}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={createWhatsAppUrl(WHATSAPP_MESSAGES.general)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 text-[#172B24] hover:text-[#075B43] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0 text-[#075B43]" />
                    <span className="tabular-nums">{BRAND.whatsappDisplay}</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#68766F]">
            <p>© 2026 Ruang UMKM. All Rights Reserved.</p>
            <p>{BRAND.positioning}</p>
          </div>
        </div>
      </footer>
    </>
  );
}
