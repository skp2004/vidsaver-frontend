import React, { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    question: 'Is VidSaver free to use?',
    answer:
      'Yes, VidSaver is completely free to use with no hidden fees, subscriptions, or premium tiers. All features including high-quality downloads and batch processing are available to everyone.',
  },
  {
    question: 'What sites are supported?',
    answer:
      'VidSaver supports over 1000 websites through the yt-dlp engine, including YouTube, Vimeo, Twitter/X, Instagram, Facebook, TikTok, Dailymotion, SoundCloud, Twitch, Reddit, and many more.',
  },
  {
    question: 'What video qualities are available?',
    answer:
      'We support a wide range of video qualities from 144p all the way up to 4K (2160p) where available, depending on what the original source offers.',
  },
  {
    question: 'Can I download audio only?',
    answer:
      'Yes! You can extract audio from any video and save it in MP3, M4A, or WAV with bitrates up to 320kbps.',
  },
  {
    question: 'Is it legal to download videos?',
    answer:
      'You should only download content that you own, have explicit permission to download, or that is in the public domain or released under a free license.',
  },
  {
    question: 'Do you store my downloads or personal data?',
    answer:
      'No. Downloaded files are temporarily processed on the server and automatically deleted shortly after transfer. We do not store your download links or personal data.',
  },
  {
    question: "Why isn't my download working?",
    answer:
      'Make sure the URL is valid, the video is public (not private or age/login-gated), and the platform is not temporarily blocking requests.',
  },
  {
    question: 'Do I need to install anything?',
    answer:
      'No installation required. VidSaver works directly in your web browser on desktop, tablet, and mobile.',
  },
];

function FAQItem({ faq, isOpen, onToggle }) {
  return (
    <div className="border-b border-zinc-200 dark:border-zinc-800 last:border-b-0">
      <button
        type="button"
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-4 py-5 text-left group cursor-pointer"
        aria-expanded={isOpen}
      >
        <span className="text-base font-semibold text-zinc-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
          {faq.question}
        </span>
        <span className="shrink-0 text-zinc-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
          {isOpen ? <Minus className="w-5 h-5 text-blue-600 dark:text-blue-400" /> : <Plus className="w-5 h-5" />}
        </span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <p className="pb-5 text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {faq.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });

  return (
    <section
      id="faq"
      ref={sectionRef}
      className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white dark:bg-zinc-950"
    >
      <div className="max-w-3xl mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4 }}
        >
          <span className="inline-block text-xs font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider mb-2">
            Got Questions?
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 dark:text-white">
            Frequently Asked Questions
          </h2>
        </motion.div>

        <div className="rounded-2xl bg-zinc-50/70 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 px-6 sm:px-8">
          {faqs.map((faq, i) => (
            <FAQItem
              key={faq.question}
              faq={faq}
              isOpen={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
