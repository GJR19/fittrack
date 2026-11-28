import React from 'react';
import { PublicNavbar } from '../components/layout/PublicNavbar';
import { Footer } from '../components/layout/Footer';
import { HeroSection } from '../components/landing/HeroSection';
import { CategoriesSection } from '../components/landing/CategoriesSection';
import { PlannerIntroSection } from '../components/landing/PlannerIntroSection';
import { AnalyticsPreviewSection } from '../components/landing/AnalyticsPreviewSection';
import { ConsistencySection } from '../components/landing/ConsistencySection';
import { FinalCtaSection } from '../components/landing/FinalCtaSection';

export const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#0C1018] text-white flex flex-col">
      <PublicNavbar />
      <main className="flex-1">
        <HeroSection />
        <CategoriesSection />
        <PlannerIntroSection />
        <AnalyticsPreviewSection />
        <ConsistencySection />
        <FinalCtaSection />
      </main>
      <Footer />
    </div>
  );
};
