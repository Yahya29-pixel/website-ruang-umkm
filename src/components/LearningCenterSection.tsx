import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { COURSES, IMAGES, createWhatsAppUrl } from '../data/content';
import {
  BRAND_EASE,
  ImageWithFallback,
  RevealBlock,
  StaggerGrid,
  StaggerItem,
} from './MotionPrimitives';

export function LearningCenterSection() {
  return (
    <section
      id="kelas"
      className="py-20 sm:py-24 lg:py-28 bg-[#F9F8F1]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header + Editorial Banner */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-12 lg:mb-14">
          <RevealBlock className="lg:col-span-6 space-y-3">
            <p className="text-xs sm:text-sm font-semibold tracking-[0.12em] text-[#F4770B]">
              Learning Center
            </p>
            <h2 className="font-heading font-bold text-[#172B24] leading-[1.1] text-[clamp(2rem,3.6vw,3.1rem)]">
              Belajar Skill Digital, Buka Peluang Baru.
            </h2>
          </RevealBlock>

          <RevealBlock delay={0.08} className="lg:col-span-6">
            <p className="text-base sm:text-lg leading-relaxed text-[#68766F] max-w-[54ch] lg:ml-auto">
              Tingkatkan kemampuan digital marketing dan kreativitas untuk
              mengembangkan bisnis di era digital.
            </p>
          </RevealBlock>
        </div>

        {/* Wide Editorial Context Banner */}
        <RevealBlock className="mb-10 lg:mb-12">
          <div className="rounded-[28px] overflow-hidden border border-[#172B24]/6 shadow-[0_18px_45px_rgba(23,43,36,0.06)] bg-white">
            <ImageWithFallback
              src={IMAGES.learningDesk}
              alt="Suasana meja kerja kreatif untuk belajar produksi konten digital dan pemasaran bisnis"
              containerClassName="aspect-[21/9] w-full"
              className="w-full h-full object-cover"
            />
          </div>
        </RevealBlock>

        {/* Two Course Cards */}
        <StaggerGrid className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {COURSES.map((course) => (
            <StaggerItem key={course.id} className="h-full">
              <motion.article
                whileHover={{ y: -5 }}
                transition={{ duration: 0.25, ease: BRAND_EASE }}
                className="group h-full flex flex-col justify-between rounded-[28px] bg-white p-6 sm:p-8 border border-[#172B24]/6 shadow-[0_10px_28px_rgba(23,43,36,0.04)] hover:shadow-[0_20px_48px_rgba(7,91,67,0.09)] transition-shadow duration-300"
              >
                <div className="space-y-5">
                  <div className="flex items-start gap-5">
                    <div className="w-24 sm:w-28 shrink-0 rounded-2xl overflow-hidden bg-[#EFECE0]">
                      <ImageWithFallback
                        src={course.image}
                        alt={course.imageAlt}
                        containerClassName="aspect-[4/3] w-full"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="space-y-1.5 min-w-0">
                      <p
                        className="text-xs font-semibold tracking-[0.08em]"
                        style={{ color: course.accent }}
                      >
                        {course.label}
                      </p>
                      <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#172B24] leading-snug">
                        {course.title}
                      </h3>
                    </div>
                  </div>

                  <p className="text-sm sm:text-base leading-relaxed text-[#68766F]">
                    {course.description}
                  </p>

                  <div className="pt-4 border-t border-[#172B24]/8">
                    <p className="text-xs font-semibold text-[#172B24] mb-2">
                      Materi Pembelajaran
                    </p>
                    <p className="text-sm leading-relaxed text-[#68766F]">
                      {course.modules.join(' · ')}
                    </p>
                  </div>
                </div>

                <div className="pt-7">
                  <a
                    href={createWhatsAppUrl(course.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 rounded-full text-white text-sm font-semibold transition-all duration-200 active:scale-[0.98] whitespace-nowrap group/btn focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#075B43] focus-visible:ring-offset-2"
                    style={{ backgroundColor: course.accent }}
                  >
                    <span>{course.ctaLabel}</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                  </a>
                </div>
              </motion.article>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
