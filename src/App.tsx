import React, { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { type ServiceItem } from './data/content';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { TrustSection } from './components/TrustSection';
import { ServicesSection } from './components/ServicesSection';
import { PortfolioSection } from './components/PortfolioSection';
import { CuanTrackerSection } from './components/CuanTrackerSection';
import { LearningCenterSection } from './components/LearningCenterSection';
import { WhyAndProcessSection } from './components/WhyAndProcessSection';
import { InstagramSection } from './components/InstagramSection';
import { FinalCtaAndFooter } from './components/FinalCtaAndFooter';
import { ServiceDetailModal } from './components/ServiceDetailModal';

export default function App() {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F9F8F1] text-[#172B24]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#075B43] focus:text-white focus:text-sm focus:font-semibold"
        >
          Lewati ke konten utama
        </a>

        <Navbar />

        <main id="main-content" className="flex-1">
          <HeroSection />
          <TrustSection />
          <ServicesSection onSelectService={setSelectedService} />
          <PortfolioSection />
          <CuanTrackerSection />
          <LearningCenterSection />
          <WhyAndProcessSection />
          <InstagramSection />
          <FinalCtaAndFooter />
        </main>

        <ServiceDetailModal
          service={selectedService}
          onClose={() => setSelectedService(null)}
        />
      </div>
    </MotionConfig>
  );
}
