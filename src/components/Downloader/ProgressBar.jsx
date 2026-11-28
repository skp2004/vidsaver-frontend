import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  FiCheckCircle,
  FiXCircle,
  FiDownload,
  FiRefreshCw,
  FiX,
} from 'react-icons/fi';
import { getProgress, cancelDownload, getDownloadUrl } from '../../utils/api';
import { formatSpeed } from '../../utils/formatters';

export default function ProgressBar({
  downloadId,
  statusData,
  onStatusUpdate,
  onComplete,
  onRetry,
  onCancel,
}) {
  const triggeredSaveRef = useRef(false);

  useEffect(() => {
    triggeredSaveRef.current = false;
  }, [downloadId]);

  useEffect(() => {
    if (!downloadId) return;
    if (
      statusData?.status === 'completed' ||
      statusData?.status === 'error' ||
      statusData?.status === 'cancelled'
    ) {
      return;
    }

    let cancelled = false;
    const poll = async () => {
      try {
        const data = await getProgress(downloadId);
        if (cancelled) return;
        onStatusUpdate(data);

        if (data.status === 'completed' && !triggeredSaveRef.current) {
          triggeredSaveRef.current = true;
          onComplete?.(data);
        }
      } catch (err) {
        if (!cancelled) {
          onStatusUpdate({
            status: 'error',
            progress: statusData?.progress || 0,
            error: err.message || 'Lost connection while tracking download.',
          });
        }
      }
    };

    const timer = setInterval(poll, 500);
    return () => {
      cancelled = true;
      clearInterval(timer);
    };
  }, [downloadId, statusData?.status, onStatusUpdate, onComplete]);

  const handleCancelClick = async () => {
    if (!downloadId) return;
    try {
      await cancelDownload(downloadId);
      onCancel?.();
    } catch {
      onCancel?.();
    }
  };

  if (!downloadId || !statusData) return null;

  const { status, progress = 0, speed, eta, filename, error } = statusData;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      className="w-full max-w-3xl mx-auto rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-lg p-5 sm:p-6"
    >
      {(status === 'downloading' || status === 'converting') && (
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <div className="text-left min-w-0">
              <p className="text-sm font-semibold text-blue-600 dark:text-blue-400">
                {status === 'converting' ? 'Converting & Merging...' : 'Downloading...'}
              </p>
              {filename && (
                <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate">
                  {filename}
                </p>
              )}
            </div>
            <span className="text-2xl font-bold text-zinc-900 dark:text-white tabular-nums">
              {Math.round(progress)}%
            </span>
          </div>

          <div className="w-full h-3 rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-blue-600"
              initial={{ width: 0 }}
              animate={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-zinc-600 dark:text-zinc-400">
            <div className="flex items-center gap-4">
              {speed && (
                <span>
                  Speed: <strong className="text-zinc-900 dark:text-zinc-200">{formatSpeed(speed)}</strong>
                </span>
              )}
              {eta && (
                <span>
                  ETA: <strong className="text-zinc-900 dark:text-zinc-200">{eta}</strong>
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={handleCancelClick}
              className="min-h-[38px] px-3.5 rounded-xl bg-red-50 dark:bg-red-950/50 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/50 font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <FiX className="w-4 h-4" />
              <span>Cancel</span>
            </button>
          </div>
        </div>
      )}

      {status === 'completed' && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-left">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              className="w-11 h-11 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0"
            >
              <FiCheckCircle className="w-6 h-6" />
            </motion.div>
            <div>
              <p className="font-bold text-zinc-900 dark:text-white">Download Complete!</p>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate max-w-xs sm:max-w-sm">
                {filename}
              </p>
            </div>
          </div>

          <a
            href={getDownloadUrl(downloadId)}
            download={filename}
            className="min-h-[44px] px-6 rounded-xl font-semibold text-white bg-emerald-600 hover:bg-emerald-700 inline-flex items-center gap-2 transition-colors"
          >
            <FiDownload className="w-4 h-4" />
            <span>Save File</span>
          </a>
        </div>
      )}

      {status === 'error' && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-left">
            <div className="w-11 h-11 rounded-full bg-red-100 dark:bg-red-950/60 text-red-600 dark:text-red-400 flex items-center justify-center shrink-0">
              <FiXCircle className="w-6 h-6" />
            </div>
            <div>
              <p className="font-bold text-zinc-900 dark:text-white">Download Failed</p>
              <p className="text-xs text-red-600 dark:text-red-400">{error || 'An error occurred.'}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onRetry}
            className="min-h-[44px] px-5 rounded-xl font-semibold text-white bg-blue-600 hover:bg-blue-700 inline-flex items-center gap-2 transition-colors cursor-pointer"
          >
            <FiRefreshCw className="w-4 h-4" />
            <span>Retry</span>
          </button>
        </div>
      )}

      {status === 'cancelled' && (
        <div className="flex items-center justify-between gap-4 text-sm text-zinc-600 dark:text-zinc-400">
          <span>Download was cancelled.</span>
          <button
            type="button"
            onClick={onRetry}
            className="min-h-[40px] px-4 rounded-xl font-semibold text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/50 transition-colors cursor-pointer"
          >
            Try Again
          </button>
        </div>
      )}
    </motion.div>
  );
}
