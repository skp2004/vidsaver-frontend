import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ClipboardCopy, Settings, Download } from 'lucide-react';

const steps = [
  {
    number: '01',
    title: 'Paste Link',
    description:
      'Copy the URL of any video or audio from YouTube, Vimeo, Twitter, and 1000+ sites.',
    icon: ClipboardCopy,
  },
  {
    number: '02',
    title: 'Choose Quality',
    description:
      'Select your preferred video resolution or audio format and bitrate.',
    icon: Settings,
  },
  {
    number: '03',
    title: 'Download',
    description:
      "Click download and save to your device in seconds. It's that simple.",
    icon: Download,
  },
];

export default function HowItWorks() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-zinc-50/70 dark:bg-zinc-900/30 border-y border-zinc-200/70 dark:border-zinc-800/70"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4 }}
        >
          <span className="inline-block text-xs font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider mb-2">
            Simple &amp; Easy
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 dark:text-white">
            How It Works
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="relative rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-7 shadow-xs hover:shadow-md hover:border-zinc-300 dark:hover:border-zinc-700 transition-all"
              >
                <div className="flex items-center justify-between mb-5">
                  <div className="w-11 h-11 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-sm font-bold text-zinc-300 dark:text-zinc-700">
                    {step.number}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
