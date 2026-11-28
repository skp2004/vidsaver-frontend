/**
 * Format seconds into human-readable duration.
 * e.g. 330 → "5:30", 3930 → "1:05:30"
 */
export function formatDuration(seconds) {
  if (seconds == null || isNaN(seconds) || seconds < 0) return '0:00';

  const totalSeconds = Math.floor(seconds);
  const hrs = Math.floor(totalSeconds / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  const secs = totalSeconds % 60;

  if (hrs > 0) {
    return `${hrs}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }
  return `${mins}:${String(secs).padStart(2, '0')}`;
}

/**
 * Format bytes into human-readable file size.
 * e.g. 15_900_000 → "15.2 MB"
 */
export function formatFileSize(bytes) {
  if (bytes == null || isNaN(bytes) || bytes < 0) return 'Unknown';
  if (bytes === 0) return '0 B';

  const units = ['B', 'KB', 'MB', 'GB', 'TB'];
  const k = 1024;
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  const value = bytes / Math.pow(k, i);

  // Show decimals only for MB and above
  const decimals = i >= 2 ? 1 : 0;
  return `${value.toFixed(decimals)} ${units[i]}`;
}

/**
 * Format a speed string for clean display.
 * Passes through if already formatted (e.g. "2.5MiB/s"),
 * or formats a numeric value as bytes/s.
 */
export function formatSpeed(speedStr) {
  if (!speedStr) return '';

  // If it's already a readable string
  if (typeof speedStr === 'string' && /[a-zA-Z]/i.test(speedStr)) {
    return speedStr
      .replace('MiB/s', ' MB/s')
      .replace('KiB/s', ' KB/s')
      .replace('GiB/s', ' GB/s')
      .replace('B/s', ' B/s')
      .trim();
  }

  // Numeric bytes per second
  const bytes = parseFloat(speedStr);
  if (isNaN(bytes)) return speedStr;

  return `${formatFileSize(bytes)}/s`;
}

/**
 * Format a date string into a relative time string.
 * e.g. "2 hours ago", "3 days ago", "just now"
 */
export function formatDate(dateStr) {
  if (!dateStr) return '';

  const date = new Date(dateStr);
  if (isNaN(date.getTime())) return dateStr;

  const now = new Date();
  const diffMs = now - date;
  const diffSec = Math.floor(diffMs / 1000);
  const diffMin = Math.floor(diffSec / 60);
  const diffHr = Math.floor(diffMin / 60);
  const diffDay = Math.floor(diffHr / 24);
  const diffWeek = Math.floor(diffDay / 7);
  const diffMonth = Math.floor(diffDay / 30);
  const diffYear = Math.floor(diffDay / 365);

  if (diffSec < 10) return 'just now';
  if (diffSec < 60) return `${diffSec} seconds ago`;
  if (diffMin === 1) return '1 minute ago';
  if (diffMin < 60) return `${diffMin} minutes ago`;
  if (diffHr === 1) return '1 hour ago';
  if (diffHr < 24) return `${diffHr} hours ago`;
  if (diffDay === 1) return 'yesterday';
  if (diffDay < 7) return `${diffDay} days ago`;
  if (diffWeek === 1) return '1 week ago';
  if (diffWeek < 5) return `${diffWeek} weeks ago`;
  if (diffMonth === 1) return '1 month ago';
  if (diffMonth < 12) return `${diffMonth} months ago`;
  if (diffYear === 1) return '1 year ago';
  return `${diffYear} years ago`;
}

/**
 * Map a platform identifier to its display name.
 */
const PLATFORM_NAMES = {
  youtube: 'YouTube',
  twitter: 'Twitter / X',
  x: 'Twitter / X',
  instagram: 'Instagram',
  facebook: 'Facebook',
  tiktok: 'TikTok',
  vimeo: 'Vimeo',
  dailymotion: 'Dailymotion',
  twitch: 'Twitch',
  reddit: 'Reddit',
  soundcloud: 'SoundCloud',
  spotify: 'Spotify',
  bilibili: 'Bilibili',
  pinterest: 'Pinterest',
  linkedin: 'LinkedIn',
  unknown: 'Other',
};

export function getPlatformName(platform) {
  if (!platform) return 'Other';
  return PLATFORM_NAMES[platform.toLowerCase()] || platform.charAt(0).toUpperCase() + platform.slice(1);
}

/**
 * Map a platform identifier to its brand color (Tailwind-compatible hex).
 */
const PLATFORM_COLORS = {
  youtube: '#FF0000',
  twitter: '#1DA1F2',
  x: '#000000',
  instagram: '#E4405F',
  facebook: '#1877F2',
  tiktok: '#00F2EA',
  vimeo: '#1AB7EA',
  dailymotion: '#0066DC',
  twitch: '#9146FF',
  reddit: '#FF4500',
  soundcloud: '#FF5500',
  spotify: '#1DB954',
  bilibili: '#00A1D6',
  pinterest: '#BD081C',
  linkedin: '#0A66C2',
};

export function getPlatformColor(platform) {
  if (!platform) return '#8B5CF6'; // Default purple
  return PLATFORM_COLORS[platform.toLowerCase()] || '#8B5CF6';
}
