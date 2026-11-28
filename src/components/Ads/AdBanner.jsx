import React, { useEffect, useRef } from 'react';

const POPUNDER_SRC = 'https://abscloud.org/1/bc0f0a38b31e39cc352f3a8f86f638c4';
const NATIVE_SRC = 'https://bauval.org/21/9a25738a185c184339c4352cacdee483';
const NATIVE_CONTAINER_ID = 'container-9a25738a185c184339c4352cacdee483';

let popunderLoaded = false;

/**
 * Loads the Popunder script once when the user clicks Download.
 */
export function triggerDownloadPopunder() {
  if (popunderLoaded || typeof document === 'undefined') return;
  popunderLoaded = true;
  const script = document.createElement('script');
  script.setAttribute('data-cfasync', 'false');
  script.src = POPUNDER_SRC;
  script.async = true;
  document.body.appendChild(script);
}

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
 * 300x250 Medium Rectangle Banner (shown cleanly after clicking Download).
 */
export function DownloadSquareAd({ className = '' }) {
  return (
    <div className={`w-full flex flex-col items-center justify-center ${className}`}>
      <span className="text-[10px] uppercase tracking-wider text-zinc-400 dark:text-zinc-500 mb-1.5">
        Sponsored
      </span>
      <AtOptionsFrame
        adKey="1e05e16e5cb171799b0614a91516509f"
        width={300}
        height={250}
        src="https://bauval.org/22/1e05e16e5cb171799b0614a91516509f"
        title="Advertisement 300x250"
      />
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
