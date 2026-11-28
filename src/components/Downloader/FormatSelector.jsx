import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiVideo, FiMusic, FiCheck } from 'react-icons/fi';

const VIDEO_QUALITIES = ['144p', '360p', '480p', '720p', '1080p', '4K'];
const VIDEO_FORMATS = ['mp4', 'webm'];

const AUDIO_FORMATS = ['mp3', 'm4a', 'wav'];
const AUDIO_BITRATES = [128, 192, 320];

export default function FormatSelector({
  formats,
  activeTab,
  onTabChange,
  selectedOption,
  onSelectOption,
}) {
  const videoList = formats?.video || [];
  const audioList = formats?.audio || [];

  const currentVideoFormat = selectedOption?.type === 'video' ? selectedOption.format : 'mp4';
  const currentVideoQuality = selectedOption?.type === 'video' ? selectedOption.quality : '1080p';

  const currentAudioFormat = selectedOption?.type === 'audio' ? selectedOption.format : 'mp3';
  const currentAudioBitrate =
    selectedOption?.type === 'audio'
      ? parseInt(String(selectedOption.quality).replace(/\D/g, ''), 10) || 192
      : 192;

  const findVideoEntry = (quality, ext) =>
    videoList.find((v) => v.quality === quality && v.ext === ext);

  const findAudioEntry = (bitrate, ext) =>
    audioList.find((a) => a.bitrate === bitrate && a.ext === ext);

  const handleTabSwitch = (tab) => {
    onTabChange(tab);
    if (tab === 'video') {
      const preferred =
        findVideoEntry('1080p', 'mp4') ||
        findVideoEntry('720p', 'mp4') ||
        videoList[0];
      if (preferred) {
        onSelectOption({
          type: 'video',
          quality: preferred.quality,
          format: preferred.ext,
          formatId: preferred.formatId,
          filesizeFormatted: preferred.filesizeFormatted,
          filesize: preferred.filesize,
        });
      }
    } else {
      const preferred = findAudioEntry(192, 'mp3') || audioList[0];
      onSelectOption({
        type: 'audio',
        quality: preferred ? preferred.quality : '192kbps',
        format: preferred ? preferred.ext : 'mp3',
        formatId: preferred?.formatId || 'bestaudio',
        filesizeFormatted: preferred?.filesizeFormatted || 'Unknown',
        filesize: preferred?.filesize || null,
      });
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-lg shadow-zinc-200/50 dark:shadow-black/30 p-5 sm:p-6">
      {/* Tab Bar */}
      <div
        role="tablist"
        aria-label="Media type"
        className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-zinc-100 dark:bg-zinc-800 mb-6"
      >
        {[
          { id: 'video', label: 'Video', icon: FiVideo },
          { id: 'audio', label: 'Audio', icon: FiMusic },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              role="tab"
              aria-selected={isActive}
              type="button"
              onClick={() => handleTabSwitch(tab.id)}
              className={`relative min-h-[44px] rounded-lg font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer z-10 ${
                isActive
                  ? 'text-zinc-900 dark:text-white'
                  : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="format-tab-indicator"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-lg bg-white dark:bg-zinc-950 shadow-xs border border-zinc-200/80 dark:border-zinc-700 -z-10"
                />
              )}
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'video' ? (
          <motion.div
            key="video-tab"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            className="space-y-5"
          >
            {/* Video Format */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">
                Container Format
              </span>
              <div className="flex gap-2">
                {VIDEO_FORMATS.map((ext) => {
                  const isSelected = currentVideoFormat === ext;
                  return (
                    <button
                      key={ext}
                      type="button"
                      onClick={() => {
                        const match =
                          findVideoEntry(currentVideoQuality, ext) ||
                          videoList.find((v) => v.ext === ext);
                        onSelectOption({
                          type: 'video',
                          quality: match ? match.quality : currentVideoQuality,
                          format: ext,
                          formatId: match?.formatId || 'best',
                          filesizeFormatted: match?.filesizeFormatted || 'Unknown',
                          filesize: match?.filesize || null,
                        });
                      }}
                      className={`min-h-[44px] px-4 rounded-xl text-sm font-semibold uppercase border transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-blue-600 text-white border-blue-600'
                          : 'bg-zinc-50 dark:bg-zinc-800/80 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-700 hover:border-blue-500'
                      }`}
                    >
                      {ext}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Video Quality Grid */}
            <div>
              <span className="block text-sm font-semibold text-zinc-700 dark:text-zinc-300 mb-3 text-left">
                Select Quality
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {VIDEO_QUALITIES.map((q) => {
                  const entry = findVideoEntry(q, currentVideoFormat);
                  const available = Boolean(entry);
                  const isSelected =
                    selectedOption?.type === 'video' && currentVideoQuality === q;
                  const isRecommended = q === '1080p' || q === '720p';

                  return (
                    <button
                      key={q}
                      type="button"
                      disabled={!available}
                      onClick={() =>
                        onSelectOption({
                          type: 'video',
                          quality: q,
                          format: currentVideoFormat,
                          formatId: entry.formatId,
                          filesizeFormatted: entry.filesizeFormatted,
                          filesize: entry.filesize,
                        })
                      }
                      className={`relative min-h-[60px] p-3 rounded-xl border text-left transition-all flex items-center justify-between ${
                        !available
                          ? 'opacity-40 cursor-not-allowed bg-zinc-50 dark:bg-zinc-800/40 border-zinc-200 dark:border-zinc-800'
                          : isSelected
                            ? 'bg-blue-600 text-white border-blue-600 shadow-sm cursor-pointer'
                            : 'bg-zinc-50 dark:bg-zinc-800/70 text-zinc-900 dark:text-zinc-100 border-zinc-200 dark:border-zinc-700 hover:border-blue-500 cursor-pointer'
                      }`}
                    >
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="font-bold text-sm">{q}</span>
                          {isRecommended && available && (
                            <span
                              className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-full ${
                                isSelected
                                  ? 'bg-white/20 text-white'
                                  : 'bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400'
                              }`}
                            >
                              Best
                            </span>
                          )}
                        </div>
                        <span
                          className={`text-xs ${
                            isSelected ? 'text-blue-100' : 'text-zinc-500 dark:text-zinc-400'
                          }`}
                        >
                          {available ? entry.filesizeFormatted : 'Unavailable'}
                        </span>
                      </div>
                      {isSelected && <FiCheck className="w-4 h-4 shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="audio-tab"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            className="space-y-5"
          >
            {/* Audio Format */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">
                Audio Format
              </span>
              <div className="flex gap-2">
                {AUDIO_FORMATS.map((ext) => {
                  const isSelected = currentAudioFormat === ext;
                  return (
                    <button
                      key={ext}
                      type="button"
                      onClick={() => {
                        const match = findAudioEntry(currentAudioBitrate, ext);
                        onSelectOption({
                          type: 'audio',
                          quality: `${currentAudioBitrate}kbps`,
                          format: ext,
                          formatId: match?.formatId || 'bestaudio',
                          filesizeFormatted: match?.filesizeFormatted || 'Unknown',
                          filesize: match?.filesize || null,
                        });
                      }}
                      className={`min-h-[44px] px-4 rounded-xl text-sm font-semibold uppercase border transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-blue-600 text-white border-blue-600'
                          : 'bg-zinc-50 dark:bg-zinc-800/80 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-700 hover:border-blue-500'
                      }`}
                    >
                      {ext}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Bitrate Grid */}
            <div>
              <span className="block text-sm font-semibold text-zinc-700 dark:text-zinc-300 mb-3 text-left">
                Select Bitrate
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {AUDIO_BITRATES.map((kbps) => {
                  const entry = findAudioEntry(kbps, currentAudioFormat);
                  const isSelected =
                    selectedOption?.type === 'audio' && currentAudioBitrate === kbps;
                  const isRecommended = kbps === 192 && currentAudioFormat === 'mp3';

                  return (
                    <button
                      key={kbps}
                      type="button"
                      onClick={() =>
                        onSelectOption({
                          type: 'audio',
                          quality: `${kbps}kbps`,
                          format: currentAudioFormat,
                          formatId: entry?.formatId || 'bestaudio',
                          filesizeFormatted: entry?.filesizeFormatted || 'Unknown',
                          filesize: entry?.filesize || null,
                        })
                      }
                      className={`min-h-[60px] p-3 rounded-xl border text-left transition-all flex items-center justify-between cursor-pointer ${
                        isSelected
                          ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                          : 'bg-zinc-50 dark:bg-zinc-800/70 text-zinc-900 dark:text-zinc-100 border-zinc-200 dark:border-zinc-700 hover:border-blue-500'
                      }`}
                    >
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="font-bold text-sm">
                            {currentAudioFormat === 'wav' ? 'Lossless' : `${kbps} kbps`}
                          </span>
                          {isRecommended && (
                            <span
                              className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-full ${
                                isSelected
                                  ? 'bg-white/20 text-white'
                                  : 'bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400'
                              }`}
                            >
                              Best
                            </span>
                          )}
                        </div>
                        <span
                          className={`text-xs ${
                            isSelected ? 'text-blue-100' : 'text-zinc-500 dark:text-zinc-400'
                          }`}
                        >
                          {entry?.filesizeFormatted || 'Estimated'}
                        </span>
                      </div>
                      {isSelected && <FiCheck className="w-4 h-4 shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
