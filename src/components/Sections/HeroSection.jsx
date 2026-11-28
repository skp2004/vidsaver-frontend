import React from 'react';
import { motion } from 'framer-motion';
import DownloaderSection from '../Downloader/DownloaderSection';

export default function HeroSection({
  badge = 'Fast, Free & No Registration',
  headlinePrefix,
  headlineHighlight,
  subtitle = 'Paste a link below to save videos up to 4K or extract crisp audio in MP3, M4A, and WAV with VidSaver.',
}) {
  return (
    <section
      id="hero"
      className="relative min-h-[85vh] flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 pt-28 pb-16 bg-white dark:bg-zinc-950 overflow-hidden"
    >
      {/* Subtle, clean dot pattern */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.4] dark:opacity-[0.15]"
        style={{
          backgroundImage: 'radial-gradient(#cbd5e1 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-blue-50/60 to-transparent dark:from-blue-950/20 pointer-events-none" />

      <div className="relative z-10 w-full max-w-4xl mx-auto text-center">
        {/* Clean pill badge */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-6"
        >
          <span className="w-2 h-2 rounded-full bg-blue-600" />
          <span>{badge}</span>
        </motion.div>

        {/* Clean Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.05 }}
          className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-zinc-900 dark:text-white leading-tight mb-5"
        >
          {headlinePrefix && headlineHighlight ? (
            <>
              {headlinePrefix}{' '}
              <span className="text-blue-600 dark:text-blue-500">{headlineHighlight}</span>
            </>
          ) : (
            <>
              Download Any{' '}
              <span className="text-blue-600 dark:text-blue-500">Video</span> or{' '}
              <span className="text-blue-600 dark:text-blue-500">Audio</span>
            </>
          )}
        </motion.h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          {subtitle}
        </motion.p>

        {/* Downloader */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.15 }}
        >
          <DownloaderSection />
        </motion.div>

        {/* Supported platforms hint */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.25 }}
          className="mt-8 text-sm text-zinc-500 dark:text-zinc-500"
        >
          Supports YouTube, Vimeo, Twitter/X, Instagram, TikTok, and{' '}
          <a
            href="#platforms"
            className="text-blue-600 dark:text-blue-400 hover:underline underline-offset-2 font-medium"
          >
            1000+ more
          </a>
        </motion.p>
      </div>
    </section>
  );
}
