import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiClock,
  FiRefreshCw,
  FiTrash2,
  FiChevronDown,
  FiChevronUp,
  FiFilm,
  FiX,
} from 'react-icons/fi';
import { formatDate, getPlatformName } from '../../utils/formatters';

export default function DownloadHistory({
  history,
  onRedownload,
  onRemove,
  onClearAll,
}) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [confirmClear, setConfirmClear] = useState(false);

  return (
    <div className="w-full max-w-3xl mx-auto mt-6 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden">
      <div className="px-5 py-3.5 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setIsExpanded((v) => !v)}
          className="flex items-center gap-2.5 font-semibold text-sm text-zinc-800 dark:text-zinc-200 cursor-pointer"
        >
          <FiClock className="w-4 h-4 text-blue-600 dark:text-blue-400" />
          <span>Recent Downloads ({history.length})</span>
          {isExpanded ? <FiChevronUp className="w-4 h-4" /> : <FiChevronDown className="w-4 h-4" />}
        </button>

        {history.length > 0 && isExpanded && (
          <div>
            {confirmClear ? (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onClearAll();
                    setConfirmClear(false);
                  }}
                  className="px-3 py-1 rounded-lg text-xs font-semibold bg-red-600 text-white hover:bg-red-700 cursor-pointer"
                >
                  Confirm Clear
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmClear(false)}
                  className="px-2 py-1 rounded-lg text-xs font-medium text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200 cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmClear(true)}
                className="inline-flex items-center gap-1 text-xs font-semibold text-red-600 dark:text-red-400 hover:underline cursor-pointer"
              >
                <FiTrash2 className="w-3.5 h-3.5" />
                <span>Clear All</span>
              </button>
            )}
          </div>
        )}
      </div>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="border-t border-zinc-100 dark:border-zinc-800"
          >
            {history.length === 0 ? (
              <div className="py-8 px-4 text-center text-sm text-zinc-500 dark:text-zinc-400 flex flex-col items-center gap-2">
                <FiFilm className="w-8 h-8 text-zinc-300 dark:text-zinc-600" />
                <p>No downloads yet. Paste a link above to get started!</p>
              </div>
            ) : (
              <ul className="divide-y divide-zinc-100 dark:divide-zinc-800 max-h-80 overflow-y-auto">
                {history.map((item) => (
                  <li
                    key={item.id}
                    className="px-5 py-3 flex items-center justify-between gap-3 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0 text-left">
                      {item.thumbnail ? (
                        <img
                          src={item.thumbnail}
                          alt={item.title}
                          loading="lazy"
                          className="w-14 h-9 rounded-lg object-cover shrink-0 bg-zinc-200 dark:bg-zinc-800"
                        />
                      ) : (
                        <div className="w-14 h-9 rounded-lg bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center shrink-0">
                          <FiFilm className="w-4 h-4 text-zinc-400" />
                        </div>
                      )}

                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-zinc-900 dark:text-white truncate">
                          {item.title}
                        </p>
                        <p className="text-xs text-zinc-500 dark:text-zinc-400">
                          {getPlatformName(item.platform)} •{' '}
                          <span className="uppercase">{item.format}</span> ({item.quality}) •{' '}
                          {formatDate(item.downloadedAt)}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => onRedownload(item)}
                        title="Re-download"
                        aria-label={`Re-download ${item.title}`}
                        className="min-h-[36px] px-3 rounded-lg text-xs font-semibold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/50 hover:bg-blue-100 dark:hover:bg-blue-900/50 inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                      >
                        <FiRefreshCw className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">Re-download</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onRemove(item.id)}
                        title="Remove from history"
                        aria-label="Remove from history"
                        className="p-2 rounded-lg text-zinc-400 hover:text-red-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer transition-colors"
                      >
                        <FiX className="w-4 h-4" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
