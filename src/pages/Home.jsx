import React, { useEffect } from 'react';
import HeroSection from '../components/Sections/HeroSection';
import HowItWorks from '../components/Sections/HowItWorks';
import Features from '../components/Sections/Features';
import Platforms from '../components/Sections/Platforms';
import FAQ from '../components/Sections/FAQ';
import CopyrightNotice from '../components/Sections/CopyrightNotice';
import { NativeBannerAd } from '../components/Ads/AdBanner';
import { SITE_URL } from '../data/seoPages';

export default function Home() {
  useEffect(() => {
    document.title =
      'VidSaver — Free Instagram Reel, YouTube Video & Audio Downloader (MP4, MP3)';
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute('href', `${SITE_URL}/`);
    const desc = document.querySelector('meta[name="description"]');
    if (desc) {
      desc.setAttribute(
        'content',
        'VidSaver is a free online Instagram Reel downloader, YouTube video & audio downloader, and universal MP3/MP4 downloader. Save 4K videos and 320kbps audio from 1000+ sites fast.'
      );
    }
  }, []);
  return (
    <>
      <HeroSection />

      <NativeBannerAd />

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
