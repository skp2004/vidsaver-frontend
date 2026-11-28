import React from 'react';
import { motion } from 'framer-motion';
import {
  FiPlay,
  FiUser,
  FiClock,
  FiExternalLink,
  FiGlobe,
} from 'react-icons/fi';
import {
  FaYoutube,
  FaVimeoV,
  FaTwitter,
  FaInstagram,
  FaFacebook,
  FaTiktok,
  FaSoundcloud,
  FaTwitch,
  FaRedditAlien,
} from 'react-icons/fa';
import { SkeletonCard } from '../UI/Skeleton';
import { formatDuration, getPlatformName, getPlatformColor } from '../../utils/formatters';

function PlatformIcon({ platform, className = 'w-4 h-4' }) {
  const key = (platform || '').toLowerCase();
  const icons = {
    youtube: FaYoutube,
    vimeo: FaVimeoV,
    twitter: FaTwitter,
    x: FaTwitter,
    instagram: FaInstagram,
    facebook: FaFacebook,
    tiktok: FaTiktok,
    soundcloud: FaSoundcloud,
    twitch: FaTwitch,
    reddit: FaRedditAlien,
  };
  const Icon = icons[key] || FiGlobe;
  return <Icon className={className} style={{ color: getPlatformColor(key) }} />;
}

export default function PreviewCard({ mediaInfo, isLoading }) {
  if (isLoading) {
    return <SkeletonCard className="max-w-3xl mx-auto" />;
  }

  if (!mediaInfo) return null;

  const {
    title,
    thumbnail,
    uploader,
    duration,
    durationFormatted,
    platform,
    webpageUrl,
  } = mediaInfo;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3 }}
      className="w-full max-w-3xl mx-auto rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-lg shadow-zinc-200/50 dark:shadow-black/30 overflow-hidden"
    >
      <div className="flex flex-col md:flex-row">
        {/* Thumbnail */}
        <div className="relative md:w-72 lg:w-80 shrink-0 aspect-video md:aspect-auto bg-zinc-900 overflow-hidden group">
          {thumbnail ? (
            <img
              src={thumbnail}
              alt={title}
              loading="lazy"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          ) : (
            <div className="w-full h-full min-h-[160px] flex items-center justify-center bg-zinc-100 dark:bg-zinc-800">
              <FiPlay className="w-12 h-12 text-zinc-400" />
            </div>
          )}

          {(durationFormatted || duration > 0) && (
            <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-black/80 text-white text-xs font-semibold">
              <FiClock className="w-3 h-3" />
              {durationFormatted || formatDuration(duration)}
            </span>
          )}
        </div>

        {/* Metadata */}
        <div className="flex-1 p-5 flex flex-col justify-between text-left gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-zinc-100 dark:bg-zinc-800 text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-2.5">
              <PlatformIcon platform={platform} />
              <span>{getPlatformName(platform)}</span>
            </div>

            <h3
              title={title}
              className="text-lg sm:text-xl font-bold text-zinc-900 dark:text-white line-clamp-2 leading-snug"
            >
              {title}
            </h3>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-zinc-100 dark:border-zinc-800">
            <div className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400">
              <FiUser className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
              <span className="font-medium truncate max-w-[200px]">{uploader}</span>
            </div>

            {webpageUrl && (
              <a
                href={webpageUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 dark:text-blue-400 hover:underline"
              >
                <span>Open source</span>
                <FiExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
