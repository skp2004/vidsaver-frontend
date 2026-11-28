import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldAlert, X } from 'lucide-react';

export default function CopyrightNotice() {
  const [isDismissed, setIsDismissed] = useState(false);

  return (
    <AnimatePresence>
      {!isDismissed && (
        <motion.div
          id="copyright-notice"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10, height: 0, marginTop: 0, marginBottom: 0 }}
          transition={{ duration: 0.4, ease: 'easeInOut' }}
          className="mx-4 sm:mx-6 lg:mx-8 mb-8"
        >
          <div className="max-w-5xl mx-auto relative bg-amber-50/80 dark:bg-amber-900/20 backdrop-blur-xl border border-amber-300/60 dark:border-amber-500/30 rounded-2xl px-5 sm:px-6 py-4 flex items-start gap-3 sm:gap-4">
            {/* Shield icon */}
            <div className="shrink-0 mt-0.5">
              <div className="w-9 h-9 rounded-xl bg-amber-400/20 dark:bg-amber-500/20 flex items-center justify-center">
                <ShieldAlert className="w-5 h-5 text-amber-600 dark:text-amber-400" />
              </div>
            </div>

            {/* Text */}
            <p className="text-sm sm:text-base text-amber-800 dark:text-amber-200 leading-relaxed flex-1 pr-8">
              <span className="font-semibold">Copyright Notice:</span> Only
              download content you own, have permission to use, or that is
              free/public domain. Respect copyright laws and platform terms of
              service.
            </p>

            {/* Dismiss button */}
            <button
              onClick={() => setIsDismissed(true)}
              className="absolute top-3 right-3 sm:top-4 sm:right-4 p-1.5 rounded-lg text-amber-600/60 hover:text-amber-700 dark:text-amber-400/60 dark:hover:text-amber-300 hover:bg-amber-200/40 dark:hover:bg-amber-500/10 transition-colors"
              aria-label="Dismiss notice"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
