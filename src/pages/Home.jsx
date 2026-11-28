import React from 'react';
import HeroSection from '../components/Sections/HeroSection';
import HowItWorks from '../components/Sections/HowItWorks';
import Features from '../components/Sections/Features';
import Platforms from '../components/Sections/Platforms';
import FAQ from '../components/Sections/FAQ';
import CopyrightNotice from '../components/Sections/CopyrightNotice';

export default function Home() {
  return (
    <>
      <HeroSection />

      <div className="relative">
        {/* Subtle section divider */}
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-purple-300/30 dark:via-purple-600/20 to-transparent" />
        <HowItWorks />
      </div>

      <div className="relative">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-300/30 dark:via-blue-600/20 to-transparent" />
        <Features />
      </div>

      <div className="relative">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-pink-300/30 dark:via-pink-600/20 to-transparent" />
        <Platforms />
      </div>

      <div className="relative">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-purple-300/30 dark:via-purple-600/20 to-transparent" />
        <FAQ />
      </div>

      <CopyrightNotice />
    </>
  );
}
