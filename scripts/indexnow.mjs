const INDEXNOW_KEY = '8f4c2e9a1b7d4c6e9f2a3b5d7e8c1a4f';
const HOST = 'vidsaver.syncus.cc';
const URL_LIST = [
  'https://vidsaver.syncus.cc/',
  'https://vidsaver.syncus.cc/instagram-reel-downloader',
  'https://vidsaver.syncus.cc/youtube-video-downloader',
  'https://vidsaver.syncus.cc/youtube-audio-downloader',
  'https://vidsaver.syncus.cc/audio-downloader',
  'https://vidsaver.syncus.cc/tiktok-video-downloader',
  'https://vidsaver.syncus.cc/facebook-video-downloader',
  'https://vidsaver.syncus.cc/twitter-video-downloader',
];

async function submitIndexNow() {
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({
      host: HOST,
      key: INDEXNOW_KEY,
      keyLocation: `https://${HOST}/${INDEXNOW_KEY}.txt`,
      urlList: URL_LIST,
    }),
  });

  const text = await res.text();
  console.log(`IndexNow status: ${res.status}`, text || '(accepted)');
}

submitIndexNow().catch((err) => {
  console.error('IndexNow submission failed:', err);
  process.exit(1);
});
