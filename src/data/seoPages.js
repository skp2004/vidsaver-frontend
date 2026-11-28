export const SITE_URL = 'https://vidsaver.syncus.cc';

export const seoPages = [
  {
    slug: 'instagram-reel-downloader',
    path: '/instagram-reel-downloader',
    navLabel: 'Instagram Reel Downloader',
    title: 'Instagram Reel Downloader — Save IG Reels in HD MP4 Free | VidSaver',
    description:
      'Free Instagram Reel Downloader by VidSaver. Download Instagram Reels, Stories, and IG Videos in HD 1080p MP4 or extract audio without watermark or login.',
    keywords:
      'instagram reel downloader, download instagram reels, ig reel downloader, instagram video downloader, save instagram reels mp4, reels downloader online',
    badge: 'Instagram Reels & Video Downloader',
    headlinePrefix: 'Download Instagram',
    headlineHighlight: 'Reels & Videos',
    subtitle:
      'Paste any Instagram Reel or post link below to save crisp HD MP4 videos or extract audio fast — free and no login required.',
  },
  {
    slug: 'youtube-video-downloader',
    path: '/youtube-video-downloader',
    navLabel: 'YouTube Video Downloader',
    title: 'YouTube Video Downloader — Save 4K, 1080p MP4 & Audio Free | VidSaver',
    description:
      'Fast, free YouTube Video Downloader by VidSaver. Download YouTube videos in 4K, 1080p, 720p MP4 or convert YouTube to MP3, M4A, and WAV audio online.',
    keywords:
      'youtube video downloader, youtube downloader, download youtube video mp4, 4k youtube downloader, youtube video audio downloader, youtube shorts downloader',
    badge: 'YouTube 4K & HD Downloader',
    headlinePrefix: 'Download YouTube',
    headlineHighlight: 'Videos & Audio',
    subtitle:
      'Save YouTube videos and Shorts in up to 4K MP4 or extract high-bitrate MP3, M4A, and WAV audio in seconds.',
  },
  {
    slug: 'youtube-audio-downloader',
    path: '/youtube-audio-downloader',
    navLabel: 'YouTube Audio Downloader',
    title: 'YouTube Audio Downloader — Convert YouTube to MP3, M4A & WAV | VidSaver',
    description:
      'Free YouTube Audio Downloader and converter. Extract crystal-clear MP3 (up to 320kbps), M4A, and WAV audio from any YouTube video or music track.',
    keywords:
      'youtube audio downloader, youtube to mp3, download youtube audio, youtube music downloader, youtube to wav, youtube to m4a',
    badge: 'YouTube to MP3 & Audio Extractor',
    headlinePrefix: 'Download YouTube',
    headlineHighlight: 'Audio & MP3',
    subtitle:
      'Convert any YouTube link into crisp MP3, M4A, or WAV audio up to 320kbps — no software or registration needed.',
  },
  {
    slug: 'audio-downloader',
    path: '/audio-downloader',
    navLabel: 'Audio & MP3 Downloader',
    title: 'Free Audio Downloader — Extract MP3, M4A & WAV from Any Video | VidSaver',
    description:
      'Universal online Audio Downloader by VidSaver. Extract MP3, M4A, and WAV audio from YouTube, Instagram, TikTok, SoundCloud, and 1000+ websites.',
    keywords:
      'audio downloader, mp3 downloader, online audio extractor, video to mp3 converter, free audio downloader, soundcloud downloader',
    badge: 'Universal Audio & MP3 Downloader',
    headlinePrefix: 'Download Any',
    headlineHighlight: 'Audio & MP3',
    subtitle:
      'Extract high-quality MP3, M4A, and WAV audio from YouTube, Instagram Reels, TikTok, SoundCloud, and 1000+ platforms.',
  },
  {
    slug: 'tiktok-video-downloader',
    path: '/tiktok-video-downloader',
    navLabel: 'TikTok Video Downloader',
    title: 'TikTok Video Downloader — Save TikTok Videos & Audio Free | VidSaver',
    description:
      'Free TikTok Video Downloader online. Download TikTok videos in HD MP4 or save TikTok sounds as MP3 directly in your browser.',
    keywords:
      'tiktok video downloader, download tiktok video, tiktok mp4 downloader, tiktok audio downloader, save tiktok without watermark',
    badge: 'TikTok Video & Sound Downloader',
    headlinePrefix: 'Download TikTok',
    headlineHighlight: 'Videos & Sounds',
    subtitle:
      'Paste a TikTok link below to save HD MP4 videos or extract TikTok sounds into MP3 in seconds.',
  },
  {
    slug: 'facebook-video-downloader',
    path: '/facebook-video-downloader',
    navLabel: 'Facebook Video Downloader',
    title: 'Facebook Video Downloader — Save FB Videos & Reels in HD | VidSaver',
    description:
      'Free Facebook Video Downloader by VidSaver. Save public Facebook videos, Reels, and Watch clips in HD MP4 or MP3 audio.',
    keywords:
      'facebook video downloader, fb video downloader, download facebook reels, save facebook video mp4',
    badge: 'Facebook Video & Reels Downloader',
    headlinePrefix: 'Download Facebook',
    headlineHighlight: 'Videos & Reels',
    subtitle:
      'Save public Facebook videos, Watch clips, and Reels in HD MP4 or extract audio with one click.',
  },
  {
    slug: 'twitter-video-downloader',
    path: '/twitter-video-downloader',
    navLabel: 'Twitter / X Video Downloader',
    title: 'Twitter / X Video Downloader — Save X Videos & GIFs Free | VidSaver',
    description:
      'Free Twitter / X Video Downloader. Download X videos and GIFs in HD MP4 or extract audio quickly from any public post.',
    keywords:
      'twitter video downloader, x video downloader, download twitter video mp4, save x video online',
    badge: 'Twitter / X Video Downloader',
    headlinePrefix: 'Download Twitter / X',
    headlineHighlight: 'Videos & Audio',
    subtitle:
      'Paste any public Twitter / X post URL to download HD MP4 videos or extract audio instantly.',
  },
];

export const seoPagesBySlug = Object.fromEntries(seoPages.map((p) => [p.slug, p]));
