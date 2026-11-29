import React, { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';

const NATIVE_SRC = 'https://bauval.org/21/9a25738a185c184339c4352cacdee483';
const NATIVE_CONTAINER_ID = 'container-9a25738a185c184339c4352cacdee483';

/**
 * Renders an isolated Adsterra atOptions iframe banner so multiple sizes never collide.
 */
function AtOptionsFrame({ adKey, width, height, src, title }) {
  const srcDoc = `<!DOCTYPE html>
<html>
  <head>
    <style>html,body{margin:0;padding:0;overflow:hidden;background:transparent;display:flex;justify-content:center;align-items:center;}</style>
  </head>
  <body>
    <script>
      atOptions = {
        'key' : '${adKey}',
        'format' : 'iframe',
        'height' : ${height},
        'width' : ${width},
        'params' : {}
      };
    <\/script>
    <script data-cfasync="false" src="${src}"><\/script>
  </body>
</html>`;

  return (
    <iframe
      title={title}
      srcDoc={srcDoc}
      width={width}
      height={height}
      scrolling="no"
      frameBorder="0"
      className="border-0 overflow-hidden mx-auto"
    />
  );
}

/**
 * Responsive Leaderboard (728x90 on desktop, 320x50 on mobile).
 */
export function ResponsiveBannerAd({ className = '' }) {
  return (
    <div className={`w-full flex flex-col items-center justify-center ${className}`}>
      <div className="hidden md:flex justify-center w-full overflow-hidden">
        <AtOptionsFrame
          adKey="945c3655112246620dd4d3c7f37ef90a"
          width={728}
          height={90}
          src="https://bauval.org/22/945c3655112246620dd4d3c7f37ef90a"
          title="Advertisement 728x90"
        />
      </div>
      <div className="flex md:hidden justify-center w-full overflow-hidden">
        <AtOptionsFrame
          adKey="e689ebfa544a0cf9626565b6c3786cc1"
          width={320}
          height={50}
          src="https://bauval.org/22/e689ebfa544a0cf9626565b6c3786cc1"
          title="Advertisement 320x50"
        />
      </div>
    </div>
  );
}

/**
 * 300x250 Medium Rectangle Banner shown inline on the current page after clicking Download,
 * with a close button so the user can dismiss it without opening any new page.
 */
export function DownloadSquareAd({ className = '' }) {
  const [closed, setClosed] = useState(false);

  if (closed) return null;

  return (
    <div className={`w-full flex flex-col items-center justify-center ${className}`}>
      <div className="relative inline-flex flex-col items-center rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/70 p-2.5">
        <div className="w-full flex items-center justify-between mb-1.5 px-1">
          <span className="text-[10px] uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
            Sponsored
          </span>
          <button
            type="button"
            onClick={() => setClosed(true)}
            aria-label="Close ad"
            className="inline-flex items-center gap-1 text-[11px] font-medium text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200 transition-colors cursor-pointer"
          >
            <span>Close</span>
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
        <AtOptionsFrame
          adKey="1e05e16e5cb171799b0614a91516509f"
          width={300}
          height={250}
          src="https://bauval.org/22/1e05e16e5cb171799b0614a91516509f"
          title="Advertisement 300x250"
        />
      </div>
    </div>
  );
}

/**
 * Native Banner ad unit placed cleanly between page sections.
 */
export function NativeBannerAd({ className = '' }) {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;
    if (document.querySelector(`script[src="${NATIVE_SRC}"]`)) return;

    const script = document.createElement('script');
    script.async = true;
    script.setAttribute('fetchpriority', 'high');
    script.setAttribute('data-cfasync', 'false');
    script.src = NATIVE_SRC;
    containerRef.current.appendChild(script);
  }, []);

  return (
    <div className={`max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 ${className}`}>
      <div ref={containerRef} className="w-full flex justify-center">
        <div id={NATIVE_CONTAINER_ID} className="w-full" />
      </div>
    </div>
  );
}
