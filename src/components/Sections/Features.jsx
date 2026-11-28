import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Zap,
  Film,
  Star,
  Layers,
  UserX,
  ShieldCheck,
} from 'lucide-react';

const features = [
  {
    title: 'Lightning Fast',
    description: 'Download at maximum speed with our optimized servers.',
    icon: Zap,
  },
  {
    title: 'Multiple Formats',
    description: 'MP4, WebM, MP3, M4A, WAV and many more output formats.',
    icon: Film,
  },
  {
    title: 'High Quality',
    description: 'Up to 4K video resolution and 320kbps audio bitrate.',
    icon: Star,
  },
  {
    title: 'Batch Downloads',
    description: 'Download multiple videos at once to save time.',
    icon: Layers,
  },
  {
    title: 'No Registration',
    description: 'No account needed. Completely free, no strings attached.',
    icon: UserX,
  },
  {
    title: 'Safe & Private',
    description: "We don't store your data, files, or download links.",
    icon: ShieldCheck,
  },
];

export default function Features() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });

  return (
    <section
      id="features"
      ref={sectionRef}
      className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white dark:bg-zinc-950"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4 }}
        >
          <span className="inline-block text-xs font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider mb-2">
            Powerful Features
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 dark:text-white">
            Why Choose <span className="text-blue-600 dark:text-blue-500">VidSaver</span>?
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.35, delay: i * 0.06 }}
                className="rounded-2xl bg-zinc-50/70 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-6 hover:border-blue-500/50 dark:hover:border-blue-500/50 hover:shadow-md transition-all"
              >
                <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-zinc-900 dark:text-white mb-1.5">
                  {feature.title}
                </h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
