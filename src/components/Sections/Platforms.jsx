import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  FaYoutube,
  FaVimeoV,
  FaXTwitter,
  FaInstagram,
  FaFacebook,
  FaTiktok,
  FaDailymotion,
  FaSoundcloud,
  FaTwitch,
  FaReddit,
  FaPinterest,
  FaTumblr,
} from 'react-icons/fa6';

const platforms = [
  { name: 'YouTube', icon: FaYoutube, color: '#FF0000' },
  { name: 'Vimeo', icon: FaVimeoV, color: '#1AB7EA' },
  { name: 'Twitter / X', icon: FaXTwitter, color: '#18181B', darkColor: '#FFFFFF' },
  { name: 'Instagram', icon: FaInstagram, color: '#E4405F' },
  { name: 'Facebook', icon: FaFacebook, color: '#1877F2' },
  { name: 'TikTok', icon: FaTiktok, color: '#18181B', darkColor: '#25F4EE' },
  { name: 'Dailymotion', icon: FaDailymotion, color: '#0066DC' },
  { name: 'SoundCloud', icon: FaSoundcloud, color: '#FF5500' },
  { name: 'Twitch', icon: FaTwitch, color: '#9146FF' },
  { name: 'Reddit', icon: FaReddit, color: '#FF4500' },
  { name: 'Pinterest', icon: FaPinterest, color: '#E60023' },
  { name: 'Tumblr', icon: FaTumblr, color: '#36465D' },
];

export default function Platforms() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });

  return (
    <section
      id="platforms"
      ref={sectionRef}
      className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-zinc-50/70 dark:bg-zinc-900/30 border-y border-zinc-200/70 dark:border-zinc-800/70"
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4 }}
        >
          <span className="inline-block text-xs font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider mb-2">
            Wide Compatibility
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 dark:text-white">
            Works With 1000+ Platforms
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {platforms.map((platform, i) => {
            const Icon = platform.icon;
            return (
              <motion.div
                key={platform.name}
                initial={{ opacity: 0, y: 12 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.3, delay: i * 0.03 }}
                whileHover={{ y: -3 }}
                className="group bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-5 flex flex-col items-center gap-3 hover:shadow-md hover:border-zinc-300 dark:hover:border-zinc-700 transition-all"
              >
                <Icon
                  className="w-7 h-7 text-zinc-600 dark:text-zinc-400 transition-colors duration-200"
                  onMouseEnter={(e) => {
                    const isDark = document.documentElement.classList.contains('dark');
                    e.currentTarget.style.color =
                      isDark && platform.darkColor ? platform.darkColor : platform.color;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = '';
                  }}
                />
                <span className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                  {platform.name}
                </span>
              </motion.div>
            );
          })}
        </div>

        <p className="text-center text-sm text-zinc-500 dark:text-zinc-400 mt-8">
          And hundreds more supported via <span className="font-semibold text-zinc-700 dark:text-zinc-300">yt-dlp</span>
        </p>
      </div>
    </section>
  );
}
