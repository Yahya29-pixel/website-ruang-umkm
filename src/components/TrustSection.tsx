import React from 'react';
import { CORE_VALUES } from '../data/content';
import { RevealBlock, StaggerGrid, StaggerItem } from './MotionPrimitives';

export function TrustSection() {
  return (
    <section
      id="tentang-kami"
      className="py-20 sm:py-24 lg:py-28 bg-white border-y border-[#172B24]/6"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end pb-14 border-b border-[#172B24]/10">
          <RevealBlock className="lg:col-span-6 space-y-3">
            <p className="text-xs sm:text-sm font-semibold tracking-[0.12em] text-[#F4770B]">
              Tentang Ruang UMKM
            </p>
            <h2 className="font-heading font-bold text-[#172B24] leading-[1.12] text-[clamp(2rem,3.6vw,3rem)]">
              Lebih dari Sekadar Layanan Digital.
            </h2>
          </RevealBlock>

          <RevealBlock delay={0.08} className="lg:col-span-6">
            <p className="text-base sm:text-lg leading-relaxed text-[#68766F] max-w-[58ch] lg:ml-auto">
              Kami menghadirkan solusi yang membantu pelaku usaha memanfaatkan
              teknologi untuk bekerja lebih cerdas, membangun brand yang kuat,
              dan mengembangkan bisnis secara berkelanjutan.
            </p>
          </RevealBlock>
        </div>

        <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#172B24]/10 pt-4">
          {CORE_VALUES.map((item) => (
            <StaggerItem
              key={item.number}
              className="py-8 md:py-10 md:px-8 first:md:pl-0 last:md:pr-0 group"
            >
              <span className="font-heading text-3xl sm:text-4xl font-extrabold text-[#F4770B] tabular-nums block mb-4 transition-transform duration-300 group-hover:translate-x-1">
                {item.number}.
              </span>
              <h3 className="font-heading text-2xl font-bold text-[#075B43] mb-2.5 tracking-tight">
                {item.title}
              </h3>
              <p className="text-sm sm:text-base leading-relaxed text-[#68766F] max-w-[34ch]">
                {item.description}
              </p>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
