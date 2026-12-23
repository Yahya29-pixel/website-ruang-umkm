import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import {
  BRAND,
  NAV_LINKS,
  WHATSAPP_MESSAGES,
  createWhatsAppUrl,
} from '../data/content';
import { RuangUMKMLogo } from './RuangUMKMLogo';
import { BRAND_EASE } from './MotionPrimitives';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHash, setActiveHash] = useState('#home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((link) => link.href.slice(1));
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveHash(`#${id}`);
            }
          });
        },
        { rootMargin: '-40% 0px -50% 0px', threshold: 0.01 }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = (href: string) => {
    setActiveHash(href);
    setMobileOpen(false);
  };

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55, ease: BRAND_EASE }}
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#F9F8F1]/92 backdrop-blur-md border-b border-[#172B24]/8 shadow-[0_8px_30px_rgba(7,91,67,0.06)] py-2'
            : 'bg-transparent py-3.5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-8">
          {/* Zone 1: Brand logo */}
          <a
            href="#home"
            onClick={() => handleNavClick('#home')}
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#075B43] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F9F8F1] rounded-lg whitespace-nowrap shrink-0"
            aria-label={`${BRAND.name} — Kembali ke beranda`}
          >
            <RuangUMKMLogo />
          </a>

          {/* Zone 2: Navigation links */}
          <nav
            aria-label="Navigasi utama"
            className="hidden lg:flex items-center gap-7"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeHash === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#075B43] rounded ${
                    isActive
                      ? 'text-[#075B43]'
                      : 'text-[#172B24]/75 hover:text-[#075B43]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ duration: 0.25, ease: BRAND_EASE }}
                      className="absolute left-0 right-0 -bottom-0.5 h-0.5 rounded-full bg-[#F4770B]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={createWhatsAppUrl(WHATSAPP_MESSAGES.general)}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden lg:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F4770B] hover:bg-[#DC6706] text-white text-sm font-semibold transition-all duration-200 hover:shadow-[0_10px_24px_rgba(244,119,11,0.28)] active:scale-[0.98] whitespace-nowrap shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#075B43] focus-visible:ring-offset-2"
            >
              <span>Konsultasi Gratis</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl text-[#075B43] bg-white/80 border border-[#172B24]/10 hover:bg-white transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#075B43]"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 lg:hidden bg-[#172B24]/40 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          >
            <motion.nav
              aria-label="Navigasi mobile"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.35, ease: BRAND_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="absolute right-0 top-0 bottom-0 w-full max-w-xs bg-[#F9F8F1] shadow-2xl flex flex-col justify-between p-6 pt-24"
            >
              <div className="flex flex-col divide-y divide-[#172B24]/10">
                {NAV_LINKS.map((link, index) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={() => handleNavClick(link.href)}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * index, duration: 0.3, ease: BRAND_EASE }}
                    className={`py-4 font-heading text-2xl font-bold transition-colors ${
                      activeHash === link.href
                        ? 'text-[#F4770B]'
                        : 'text-[#172B24] hover:text-[#075B43]'
                    }`}
                  >
                    {link.label}
                  </motion.a>
                ))}
              </div>

              <div className="space-y-4 pt-6 border-t border-[#172B24]/10">
                <a
                  href={createWhatsAppUrl(WHATSAPP_MESSAGES.general)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-[#F4770B] hover:bg-[#DC6706] text-white text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  <span>Konsultasi Gratis</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <p className="text-xs text-[#68766F] text-center">
                  WhatsApp {BRAND.whatsappDisplay} · {BRAND.instagramHandle}
                </p>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
