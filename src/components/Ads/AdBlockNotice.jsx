import React, { useEffect, useState } from 'react';
import { ShieldAlert, RotateCw, X } from 'lucide-react';

export default function AdBlockNotice() {
  const [adBlockDetected, setAdBlockDetected] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const checkAdBlock = async () => {
      // 1. Bait DOM element check (classic adblock filter check)
      const bait = document.createElement('div');
      bait.className = 'adsbox ad-banner pub_300x250';
      bait.style.cssText =
        'position:absolute;top:-9999px;left:-9999px;width:1px;height:1px;';
      bait.innerHTML = '&nbsp;';
      document.body.appendChild(bait);

      await new Promise((r) => setTimeout(r, 150));
      const baitBlocked =
        bait.offsetHeight === 0 ||
        bait.offsetParent === null ||
        window.getComputedStyle(bait).display === 'none';

      document.body.removeChild(bait);

      if (baitBlocked) {
        if (!cancelled) setAdBlockDetected(true);
        return;
      }

      // 2. Network check against ad script host
      try {
        await fetch('https://bauval.org/14/95c04dd3ab7fefae2e3071f3fb20926b', {
          method: 'HEAD',
          mode: 'no-cors',
          cache: 'no-store',
        });
      } catch {
        if (!cancelled) setAdBlockDetected(true);
      }
    };

    checkAdBlock();
    return () => {
      cancelled = true;
    };
  }, []);

  if (!adBlockDetected || dismissed) return null;

  return (
    <div
      role="status"
      className="w-full rounded-2xl border border-amber-200 dark:border-amber-800/60 bg-amber-50/80 dark:bg-amber-950/30 px-4 py-3 text-left flex items-start sm:items-center justify-between gap-3"
    >
      <div className="flex items-start sm:items-center gap-3">
        <ShieldAlert className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5 sm:mt-0" />
        <p className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
          <strong className="font-semibold text-zinc-900 dark:text-white">
            Ad blocker detected.
          </strong>{' '}
          Please consider whitelisting{' '}
          <span className="font-medium">vidsaver.syncus.cc</span> to help keep
          VidSaver 100% free and fast.
        </p>
      </div>

      <div className="flex items-center gap-1.5 shrink-0">
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-amber-600 hover:bg-amber-700 text-white transition-colors cursor-pointer"
        >
          <RotateCw className="w-3.5 h-3.5" />
          <span>Refresh</span>
        </button>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Dismiss ad blocker notice"
          className="p-1.5 rounded-lg text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200 hover:bg-amber-100 dark:hover:bg-amber-900/40 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
