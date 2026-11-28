import React, { useEffect } from 'react';
import HeroSection from '../components/Sections/HeroSection';
import HowItWorks from '../components/Sections/HowItWorks';
import Features from '../components/Sections/Features';
import Platforms from '../components/Sections/Platforms';
import FAQ from '../components/Sections/FAQ';
import CopyrightNotice from '../components/Sections/CopyrightNotice';
import { NativeBannerAd } from '../components/Ads/AdBanner';
import { SITE_URL } from '../data/seoPages';

function updateMetaTag(selector, attr, value) {
  const el = document.querySelector(selector);
  if (el && value) {
    el.setAttribute(attr, value);
  }
}

export default function DownloaderLanding({ seo }) {
  useEffect(() => {
    if (!seo) return;

    const canonicalUrl = `${SITE_URL}${seo.path}`;
    document.title = seo.title;
    updateMetaTag('meta[name="description"]', 'content', seo.description);
    updateMetaTag('meta[name="keywords"]', 'content', seo.keywords);
    updateMetaTag('meta[property="og:title"]', 'content', seo.title);
    updateMetaTag('meta[property="og:description"]', 'content', seo.description);
    updateMetaTag('meta[property="og:url"]', 'content', canonicalUrl);
    updateMetaTag('meta[name="twitter:title"]', 'content', seo.title);
    updateMetaTag('meta[name="twitter:description"]', 'content', seo.description);
    updateMetaTag('link[rel="canonical"]', 'href', canonicalUrl);
  }, [seo]);

  return (
    <>
      <HeroSection
        badge={seo?.badge}
        headlinePrefix={seo?.headlinePrefix}
        headlineHighlight={seo?.headlineHighlight}
        subtitle={seo?.subtitle}
      />

      <NativeBannerAd />

      <div className="relative">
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
