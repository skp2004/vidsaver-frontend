import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Scissors, RotateCcw } from 'lucide-react';
import { formatDuration } from '../../utils/formatters';

function parseTimeInput(raw, fallback) {
  const trimmed = String(raw || '').trim();
  if (!trimmed) return fallback;

  if (/^\d+$/.test(trimmed)) {
    return parseInt(trimmed, 10);
  }

  const parts = trimmed.split(':').map((p) => Number(p));
  if (parts.some((n) => !Number.isFinite(n) || n < 0)) return fallback;

  if (parts.length === 2) {
    return parts[0] * 60 + parts[1];
  }
  if (parts.length === 3) {
    return parts[0] * 3600 + parts[1] * 60 + parts[2];
  }
  return fallback;
}

export default function TrimSelector({ duration, startTime, endTime, onChange, disabled }) {
  const total = Math.max(0, Math.floor(Number(duration) || 0));
  const [startInput, setStartInput] = useState(formatDuration(startTime));
  const [endInput, setEndInput] = useState(formatDuration(endTime));

  useEffect(() => {
    setStartInput(formatDuration(startTime));
  }, [startTime]);

  useEffect(() => {
    setEndInput(formatDuration(endTime));
  }, [endTime]);

  if (total <= 1) return null;

  const isEdited = startTime > 0 || endTime < total;
  const clipLength = Math.max(1, endTime - startTime);

  const commitStart = (val) => {
    const parsed = parseTimeInput(val, startTime);
    const clamped = Math.max(0, Math.min(parsed, endTime - 1));
    onChange({ start: clamped, end: endTime });
    setStartInput(formatDuration(clamped));
  };

  const commitEnd = (val) => {
    const parsed = parseTimeInput(val, endTime);
    const clamped = Math.min(total, Math.max(parsed, startTime + 1));
    onChange({ start: startTime, end: clamped });
    setEndInput(formatDuration(clamped));
  };

  const handleReset = () => {
    onChange({ start: 0, end: total });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="w-full max-w-3xl mx-auto rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm p-4 sm:p-5 text-left"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
        <div className="flex items-center gap-2">
          <Scissors className="w-4 h-4 text-blue-600 dark:text-blue-400" />
          <span className="text-sm font-semibold text-zinc-900 dark:text-white">
            Trim Video / Audio
          </span>
          <span className="text-xs px-2 py-0.5 rounded-full font-medium bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300">
            {isEdited
              ? `${formatDuration(startTime)} – ${formatDuration(endTime)} (${formatDuration(clipLength)})`
              : 'Full video'}
          </span>
        </div>

        {isEdited && !disabled && (
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset to full</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Start Time */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="trim-start"
              className="text-xs font-medium text-zinc-600 dark:text-zinc-400"
            >
              Start Time
            </label>
            <input
              id="trim-start"
              type="text"
              disabled={disabled}
              value={startInput}
              onChange={(e) => setStartInput(e.target.value)}
              onBlur={(e) => commitStart(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  commitStart(startInput);
                }
              }}
              aria-label="Trim start time"
              className="w-24 px-2.5 py-1 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-xs font-mono font-semibold text-zinc-900 dark:text-white text-center focus:outline-none focus:ring-2 focus:ring-blue-500/30 disabled:opacity-60"
            />
          </div>
          <input
            type="range"
            min={0}
            max={Math.max(0, endTime - 1)}
            value={startTime}
            disabled={disabled}
            onChange={(e) => {
              const next = Math.min(Number(e.target.value), endTime - 1);
              onChange({ start: next, end: endTime });
            }}
            aria-label="Start time slider"
            className="w-full accent-blue-600 cursor-pointer disabled:opacity-50"
          />
        </div>

        {/* End Time */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="trim-end"
              className="text-xs font-medium text-zinc-600 dark:text-zinc-400"
            >
              End Time
            </label>
            <input
              id="trim-end"
              type="text"
              disabled={disabled}
              value={endInput}
              onChange={(e) => setEndInput(e.target.value)}
              onBlur={(e) => commitEnd(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  commitEnd(endInput);
                }
              }}
              aria-label="Trim end time"
              className="w-24 px-2.5 py-1 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-xs font-mono font-semibold text-zinc-900 dark:text-white text-center focus:outline-none focus:ring-2 focus:ring-blue-500/30 disabled:opacity-60"
            />
          </div>
          <input
            type="range"
            min={Math.min(total, startTime + 1)}
            max={total}
            value={endTime}
            disabled={disabled}
            onChange={(e) => {
              const next = Math.max(Number(e.target.value), startTime + 1);
              onChange({ start: startTime, end: next });
            }}
            aria-label="End time slider"
            className="w-full accent-blue-600 cursor-pointer disabled:opacity-50"
          />
        </div>
      </div>

      <p className="mt-2.5 text-[11px] text-zinc-500 dark:text-zinc-400">
        Leave unchanged to download the whole video. You can drag the sliders or type timestamps (e.g. <code className="font-mono">01:30</code>).
      </p>
    </motion.div>
  );
}
