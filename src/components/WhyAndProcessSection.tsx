import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Cpu, Target, Wrench } from 'lucide-react';
import { PROCESS_STEPS, WHY_CHOOSE_ITEMS } from '../data/content';
import {
  BRAND_EASE,
  RevealBlock,
  StaggerGrid,
  StaggerItem,
} from './MotionPrimitives';

const WHY_ICONS = [Wrench, Cpu, BookOpen, Target];

export function WhyAndProcessSection() {
  return (
    <section className="py-20 sm:py-24 lg:py-28 bg-white border-y border-[#172B24]/6">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-24 lg:space-y-28">
        {/* Part 1: Why Choose Ruang UMKM */}
        <div>
          <RevealBlock className="max-w-xl space-y-3 mb-12 lg:mb-14">
            <p className="text-xs sm:text-sm font-semibold tracking-[0.12em] text-[#075B43]">
              Keunggulan Kami
            </p>
            <h2 className="font-heading font-bold text-[#172B24] leading-[1.1] text-[clamp(2rem,3.6vw,3rem)]">
              Mengapa Memilih Ruang UMKM?
            </h2>
          </RevealBlock>

          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {WHY_CHOOSE_ITEMS.map((item, idx) => {
              const Icon = WHY_ICONS[idx] ?? Wrench;
              return (
                <StaggerItem key={item.number}>
                  <motion.div
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.22, ease: BRAND_EASE }}
                    className="h-full p-6 rounded-[24px] bg-[#F9F8F1] border border-[#172B24]/6 flex flex-col gap-4 transition-shadow duration-300 hover:shadow-[0_14px_30px_rgba(7,91,67,0.07)]"
                  >
                    <div className="flex items-center justify-between">
                      <span className="w-11 h-11 rounded-2xl bg-white text-[#075B43] border border-[#172B24]/6 inline-flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </span>
                      <span className="font-heading text-lg font-bold text-[#F4770B] tabular-nums">
                        {item.number}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-heading text-xl font-bold text-[#172B24] leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#68766F]">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>

        {/* Part 2: Process Section (Horizontal Stepper Desktop / Vertical Timeline Mobile) */}
        <div className="pt-16 border-t border-[#172B24]/10">
          <RevealBlock className="max-w-xl space-y-3 mb-14">
            <p className="text-xs sm:text-sm font-semibold tracking-[0.12em] text-[#F4770B]">
              Alur Kolaborasi
            </p>
            <h2 className="font-heading font-bold text-[#172B24] leading-[1.1] text-[clamp(2rem,3.6vw,3rem)]">
              Mulai Perjalanan Digital Bisnismu.
            </h2>
          </RevealBlock>

          <div className="relative">
            {/* Desktop connecting horizontal line */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-6 left-8 right-8 h-px bg-[#172B24]/12"
            />
            {/* Mobile connecting vertical line */}
            <div
              aria-hidden="true"
              className="lg:hidden absolute top-4 bottom-4 left-6 w-px bg-[#172B24]/12"
            />

            <StaggerGrid className="grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-6">
              {PROCESS_STEPS.map((step) => (
                <StaggerItem
                  key={step.number}
                  className="relative flex lg:flex-col items-start gap-5 lg:gap-6"
                >
                  <span className="relative z-10 w-12 h-12 rounded-2xl bg-[#075B43] text-[#FFBE18] font-heading text-lg font-extrabold inline-flex items-center justify-center shrink-0 tabular-nums shadow-[0_10px_24px_rgba(7,91,67,0.18)]">
                    {step.number}
                  </span>
                  <div className="space-y-2 pt-0.5 lg:pt-0">
                    <h3 className="font-heading text-2xl font-bold text-[#172B24] leading-snug">
                      {step.title}
                    </h3>
                    <p className="text-sm sm:text-base leading-relaxed text-[#68766F] max-w-[28ch]">
                      {step.description}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </div>
      </div>
    </section>
  );
}
