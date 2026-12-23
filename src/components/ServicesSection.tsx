import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Code2, Film, Megaphone, Wallet } from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/content';
import {
  BRAND_EASE,
  ImageWithFallback,
  RevealBlock,
  StaggerGrid,
  StaggerItem,
} from './MotionPrimitives';

interface ServicesSectionProps {
  onSelectService: (service: ServiceItem) => void;
}

const SERVICE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  'website-development': Code2,
  'ai-video-class': Film,
  'meta-ads-class': Megaphone,
  'cuan-tracker': Wallet,
};

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section
      id="layanan"
      className="py-20 sm:py-24 lg:py-28 bg-[#F9F8F1]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <RevealBlock className="max-w-2xl space-y-3 mb-14 lg:mb-16">
          <p className="text-xs sm:text-sm font-semibold tracking-[0.12em] text-[#075B43]">
            Layanan Kami
          </p>
          <h2 className="font-heading font-bold text-[#172B24] leading-[1.1] text-[clamp(2rem,3.6vw,3.1rem)]">
            Solusi Digital untuk Setiap Langkah Bisnismu.
          </h2>
          <p className="text-base sm:text-lg leading-relaxed text-[#68766F]">
            Dari membangun identitas digital hingga mengelola keuangan, temukan
            solusi yang tepat untuk kebutuhan bisnis Anda.
          </p>
        </RevealBlock>

        <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {SERVICES.map((service) => {
            const Icon = SERVICE_ICONS[service.id] ?? Code2;

            return (
              <StaggerItem key={service.id} className="h-full">
                <motion.article
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.25, ease: BRAND_EASE }}
                  className="group h-full flex flex-col rounded-[28px] bg-white border border-[#172B24]/6 overflow-hidden shadow-[0_10px_30px_rgba(23,43,36,0.04)] hover:shadow-[0_24px_50px_rgba(7,91,67,0.1)] transition-shadow duration-300"
                >
                  {/* Card Visual */}
                  <div className="relative overflow-hidden bg-[#EFECE0]">
                    <ImageWithFallback
                      src={service.image}
                      alt={service.imageAlt}
                      containerClassName="aspect-[16/10] w-full"
                      className={`w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] ${
                        service.id === 'cuan-tracker' ? 'object-[50%_46%]' : 'object-center'
                      }`}
                    />
                  </div>

                  {/* Card Body */}
                  <div className="flex-1 flex flex-col p-6 sm:p-8">
                    <div className="flex items-center justify-between gap-4 mb-4">
                      <p className="text-xs font-semibold tracking-[0.08em] text-[#68766F]">
                        {service.number} · {service.category}
                      </p>
                      <span
                        className="w-10 h-10 rounded-xl inline-flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3"
                        style={{
                          backgroundColor: service.accentSoft,
                          color: service.accentColor,
                        }}
                      >
                        <Icon className="w-5 h-5" />
                      </span>
                    </div>

                    <h3 className="font-heading text-2xl sm:text-[1.75rem] font-bold text-[#172B24] leading-snug mb-3">
                      {service.title}
                    </h3>

                    <p className="text-sm sm:text-base leading-relaxed text-[#68766F] mb-5">
                      {service.shortDesc}
                    </p>

                    {service.tagline && (
                      <p className="text-sm font-semibold text-[#F4770B] mb-5">
                        "{service.tagline}"
                      </p>
                    )}

                    {/* Clean typographic list with separator dots */}
                    <div className="pt-4 border-t border-[#172B24]/8 mb-7">
                      <p className="text-xs font-semibold text-[#172B24] mb-2.5">
                        {service.listTitle}
                      </p>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 text-sm text-[#68766F]">
                        {service.items.map((item) => (
                          <li key={item} className="leading-snug flex items-start gap-2">
                            <span
                              className="mt-2 w-1.5 h-1.5 rounded-full shrink-0"
                              style={{ backgroundColor: service.accentColor }}
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Card CTA */}
                    <div className="mt-auto pt-2 flex flex-wrap items-center gap-4">
                      <button
                        type="button"
                        onClick={() => onSelectService(service)}
                        className="inline-flex items-center gap-2 text-sm sm:text-base font-semibold transition-colors whitespace-nowrap group/cta focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#075B43] rounded"
                        style={{ color: service.accentColor === '#D99B00' ? '#075B43' : service.accentColor }}
                      >
                        <span>{service.ctaLabel}</span>
                        <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/cta:translate-x-1" />
                      </button>

                      {service.targetSection && (
                        <a
                          href={service.targetSection}
                          className="text-xs font-medium text-[#68766F] hover:text-[#172B24] underline underline-offset-4 transition-colors whitespace-nowrap"
                        >
                          Lihat Sorotan Produk
                        </a>
                      )}

                      {service.id === 'website-development' && (
                        <a
                          href="#portofolio"
                          className="text-xs font-medium text-[#68766F] hover:text-[#075B43] underline underline-offset-4 transition-colors whitespace-nowrap"
                        >
                          Lihat Portofolio
                        </a>
                      )}
                    </div>
                  </div>
                </motion.article>
              </StaggerItem>
            );
          })}
        </StaggerGrid>
      </div>
    </section>
  );
}
