import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiLayers,
  FiDownload,
  FiTrash2,
  FiCheckCircle,
  FiAlertCircle,
  FiClock,
  FiChevronDown,
  FiChevronUp,
  FiX,
} from 'react-icons/fi';

export default function BatchQueue({
  queue,
  isRunning,
  onStartAll,
  onRemoveItem,
  onClearQueue,
}) {
  const [isOpen, setIsOpen] = useState(true);

  if (!queue || queue.length === 0) return null;

  const completedCount = queue.filter((q) => q.status === 'completed').length;
  const overallPercent = Math.round((completedCount / queue.length) * 100);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="w-full max-w-3xl mx-auto rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-lg overflow-hidden"
    >
      <div className="p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3 border-b border-zinc-100 dark:border-zinc-800">
        <button
          type="button"
          onClick={() => setIsOpen((v) => !v)}
          className="flex items-center gap-2.5 text-left font-bold text-zinc-900 dark:text-white cursor-pointer"
        >
          <FiLayers className="w-5 h-5 text-blue-600 dark:text-blue-400" />
          <span>Batch Queue ({completedCount}/{queue.length})</span>
          {isOpen ? <FiChevronUp className="w-4 h-4" /> : <FiChevronDown className="w-4 h-4" />}
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onStartAll}
            disabled={isRunning || completedCount === queue.length}
            className="min-h-[40px] px-4 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50 inline-flex items-center gap-1.5 cursor-pointer transition-colors"
          >
            <FiDownload className="w-4 h-4" />
            <span>{isRunning ? 'Processing...' : 'Download All'}</span>
          </button>

          <button
            type="button"
            onClick={onClearQueue}
            disabled={isRunning}
            aria-label="Clear batch queue"
            className="min-h-[40px] px-3 rounded-xl text-sm font-semibold text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/50 disabled:opacity-50 inline-flex items-center gap-1 cursor-pointer transition-colors"
          >
            <FiTrash2 className="w-4 h-4" />
            <span className="hidden sm:inline">Clear</span>
          </button>
        </div>
      </div>

      <div className="h-1.5 bg-zinc-100 dark:bg-zinc-800">
        <div
          className="h-full bg-blue-600 transition-all duration-300"
          style={{ width: `${overallPercent}%` }}
        />
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.ul
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="divide-y divide-zinc-100 dark:divide-zinc-800 max-h-72 overflow-y-auto"
          >
            {queue.map((item) => (
              <li
                key={item.id}
                className={`px-4 sm:px-5 py-3 flex items-center justify-between gap-3 text-left ${
                  item.status === 'downloading'
                    ? 'bg-blue-50/60 dark:bg-blue-950/30'
                    : ''
                }`}
              >
                <div className="flex items-center gap-3 min-w-0 flex-1">
                  {item.status === 'completed' ? (
                    <FiCheckCircle className="w-5 h-5 text-emerald-500 shrink-0" />
                  ) : item.status === 'error' ? (
                    <FiAlertCircle className="w-5 h-5 text-red-500 shrink-0" />
                  ) : item.status === 'downloading' || item.status === 'fetching' ? (
                    <span className="w-5 h-5 border-2 border-blue-600 border-t-transparent rounded-full animate-spin shrink-0" />
                  ) : (
                    <FiClock className="w-5 h-5 text-zinc-400 shrink-0" />
                  )}

                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-zinc-900 dark:text-white truncate">
                      {item.title || item.url}
                    </p>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate">
                      {item.status === 'downloading'
                        ? `Downloading ${Math.round(item.progress || 0)}%`
                        : item.status === 'error'
                          ? item.error
                          : item.status}
                    </p>
                  </div>
                </div>

                {item.status !== 'downloading' && (
                  <button
                    type="button"
                    onClick={() => onRemoveItem(item.id)}
                    aria-label="Remove item from queue"
                    className="p-2 rounded-lg text-zinc-400 hover:text-red-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
                  >
                    <FiX className="w-4 h-4" />
                  </button>
                )}
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
