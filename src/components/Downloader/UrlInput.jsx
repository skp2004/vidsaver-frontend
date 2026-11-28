import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiClipboard, FiX, FiSearch, FiAlertCircle, FiLayers } from 'react-icons/fi';
import useClipboard from '../../hooks/useClipboard';
import toast from 'react-hot-toast';

const URL_REGEX = /^https?:\/\/[^\s/$.?#].[^\s]*$/i;

export function parseUrls(raw) {
  return raw
    .split(/[\n,]+/)
    .map((s) => s.trim())
    .filter(Boolean);
}

export default function UrlInput({ value, onChange, onFetch, isLoading, error, onClear }) {
  const { paste, isSupported } = useClipboard();
  const [isFocused, setIsFocused] = useState(false);
  const inputRef = useRef(null);

  const urls = parseUrls(value);
  const isBatch = urls.length > 1;
  const hasInvalidUrl =
    value.trim().length > 0 && urls.some((u) => !URL_REGEX.test(u));

  const handlePasteClick = async () => {
    try {
      const text = await paste();
      if (!text) {
        toast.error('Clipboard is empty.');
        return;
      }
      onChange(text);
      toast.success('Pasted from clipboard!');
      inputRef.current?.focus();
    } catch (err) {
      toast.error(err.message || 'Could not access clipboard.');
    }
  };

  const handleClear = () => {
    onChange('');
    onClear?.();
    inputRef.current?.focus();
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey && !isBatch) {
      e.preventDefault();
      if (!isLoading && value.trim()) {
        onFetch();
      }
    } else if (e.key === 'Escape') {
      handleClear();
    }
  };

  const displayError =
    error || (hasInvalidUrl ? 'Please enter valid http:// or https:// URL(s).' : '');

  return (
    <div className="w-full max-w-3xl mx-auto">
      <div
        className={`relative rounded-2xl p-2 bg-white dark:bg-zinc-900 border transition-all duration-200 shadow-lg shadow-zinc-200/60 dark:shadow-black/40 ${
          displayError
            ? 'border-red-500 ring-2 ring-red-500/15'
            : isFocused
              ? 'border-blue-600 ring-4 ring-blue-600/10'
              : 'border-zinc-200 dark:border-zinc-800'
        }`}
      >
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
          <div className="relative flex-1 flex items-center">
            {isSupported && (
              <button
                type="button"
                onClick={handlePasteClick}
                disabled={isLoading}
                title="Paste from clipboard"
                aria-label="Paste from clipboard"
                className="ml-1 flex items-center justify-center gap-1.5 min-w-[44px] min-h-[44px] px-3 rounded-xl text-sm font-medium text-zinc-700 dark:text-zinc-200 bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors cursor-pointer disabled:opacity-50"
              >
                <FiClipboard className="w-4 h-4 shrink-0 text-blue-600 dark:text-blue-400" />
                <span className="hidden md:inline">Paste</span>
              </button>
            )}

            <textarea
              ref={inputRef}
              rows={isBatch ? Math.min(4, urls.length) : 1}
              value={value}
              onChange={(e) => onChange(e.target.value)}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              onKeyDown={handleKeyDown}
              placeholder="Paste a video or audio link (or multiple links, one per line)..."
              aria-label="Media URL input"
              aria-invalid={Boolean(displayError)}
              disabled={isLoading}
              className="w-full bg-transparent px-3 py-3 text-base text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 dark:placeholder-zinc-500 focus:outline-none resize-none leading-6"
            />

            <AnimatePresence>
              {isBatch && (
                <motion.span
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.85 }}
                  className="mr-1 inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 shrink-0"
                >
                  <FiLayers className="w-3.5 h-3.5" />
                  {urls.length} links
                </motion.span>
              )}
            </AnimatePresence>

            <AnimatePresence>
              {value.length > 0 && (
                <motion.button
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.85 }}
                  type="button"
                  onClick={handleClear}
                  disabled={isLoading}
                  title="Clear input (Esc)"
                  aria-label="Clear URL input"
                  className="mr-1 flex items-center justify-center min-w-[44px] min-h-[44px] rounded-xl text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
                >
                  <FiX className="w-5 h-5" />
                </motion.button>
              )}
            </AnimatePresence>
          </div>

          <button
            type="button"
            onClick={onFetch}
            disabled={isLoading || !value.trim() || hasInvalidUrl}
            aria-label={isBatch ? `Queue ${urls.length} links` : 'Fetch media info'}
            className="min-h-[48px] px-7 rounded-xl font-semibold text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800 shadow-sm disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 transition-colors cursor-pointer shrink-0"
          >
            {isLoading ? (
              <>
                <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Fetching...</span>
              </>
            ) : (
              <>
                <FiSearch className="w-5 h-5" />
                <span>{isBatch ? `Add ${urls.length} to Queue` : 'Fetch'}</span>
              </>
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {displayError && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            role="alert"
            className="mt-3 flex items-center justify-center gap-2 text-sm text-red-600 dark:text-red-400 font-medium"
          >
            <FiAlertCircle className="w-4 h-4 shrink-0" />
            <span>{displayError}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
