import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, X } from 'lucide-react';
import { createWhatsAppUrl, type ServiceItem } from '../data/content';
import { BRAND_EASE, ImageWithFallback } from './MotionPrimitives';

interface ServiceDetailModalProps {
  service: ServiceItem | null;
  onClose: () => void;
}

export function ServiceDetailModal({ service, onClose }: ServiceDetailModalProps) {
  useEffect(() => {
    if (!service) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [service, onClose]);

  return (
    <AnimatePresence>
      {service && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#172B24]/55 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.32, ease: BRAND_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-[28px] bg-[#F9F8F1] shadow-2xl border border-[#172B24]/10"
          >
            <div className="relative">
              <ImageWithFallback
                src={service.image}
                alt={service.imageAlt}
                containerClassName="aspect-[16/9] w-full bg-[#EFECE0]"
                className={`w-full h-full object-cover ${
                  service.id === 'cuan-tracker' ? 'object-[50%_46%]' : 'object-center'
                }`}
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup detail layanan"
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/95 text-[#172B24] hover:bg-[#075B43] hover:text-white transition-colors inline-flex items-center justify-center shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#075B43]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div className="space-y-2">
                <p className="text-xs font-semibold tracking-[0.12em] text-[#68766F]">
                  {service.number} · {service.category}
                </p>
                <h3
                  id="service-modal-title"
                  className="font-heading text-3xl font-bold text-[#172B24] leading-tight"
                >
                  {service.title}
                </h3>
                {service.tagline && (
                  <p className="text-sm font-semibold text-[#F4770B]">
                    "{service.tagline}"
                  </p>
                )}
              </div>

              <p className="text-base leading-relaxed text-[#68766F]">
                {service.shortDesc}
              </p>

              <div className="pt-4 border-t border-[#172B24]/10">
                <h4 className="font-heading text-lg font-bold text-[#075B43] mb-4">
                  {service.listTitle}
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {service.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#172B24]"
                    >
                      <span
                        className="mt-0.5 w-5 h-5 rounded-full inline-flex items-center justify-center shrink-0"
                        style={{ backgroundColor: service.accentSoft, color: service.accentColor }}
                      >
                        <Check className="w-3 h-3" strokeWidth={2.75} />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="text-sm leading-relaxed text-[#68766F] bg-white rounded-2xl p-4 border border-[#172B24]/6">
                {service.summaryNote}
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                <a
                  href={createWhatsAppUrl(service.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#F4770B] hover:bg-[#DC6706] text-white text-sm font-semibold transition-all duration-200 whitespace-nowrap group"
                >
                  <span>Konsultasi via WhatsApp</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-6 py-3.5 rounded-full bg-white hover:bg-[#EFECE0] text-[#172B24] border border-[#172B24]/15 text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  Kembali
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
