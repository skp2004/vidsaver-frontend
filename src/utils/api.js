import axios from 'axios';

const API_BASE_URL = (
  import.meta.env.VITE_API_URL ||
  (import.meta.env.PROD ? 'https://vidsaver-backend-s4zl.onrender.com/api' : '/api')
).replace(/\/+$/, '');

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 60000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// ── Response interceptor for consistent error handling ──────────────────────
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.code === 'ECONNABORTED') {
      return Promise.reject(new Error('Request timed out. Please try again.'));
    }

    if (!error.response) {
      return Promise.reject(
        new Error('Unable to connect to the server. Please check your connection.')
      );
    }

    const { status, data } = error.response;
    const serverMessage = data?.error || data?.message || '';

    const messages = {
      400: serverMessage || 'Invalid request. Please check the URL and try again.',
      401: 'Authentication required.',
      403: 'Access denied.',
      404: 'The requested resource was not found.',
      409: serverMessage || 'A download with this URL is already in progress.',
      415: 'Unsupported media format.',
      422: serverMessage || 'Could not process the provided URL.',
      429: 'Too many requests. Please wait a moment and try again.',
      500: 'Server error. Please try again later.',
      502: 'Server is temporarily unavailable.',
      503: 'Service is under maintenance. Please try again later.',
    };

    const friendlyMessage =
      messages[status] || serverMessage || `Unexpected error (${status}). Please try again.`;

    return Promise.reject(new Error(friendlyMessage));
  }
);

// ── API functions ───────────────────────────────────────────────────────────

/**
 * Fetch media information from a URL.
 * Returns title, thumbnail, available formats, duration, etc.
 */
export async function fetchMediaInfo(url) {
  const { data } = await api.post('/info', { url });
  return data;
}

/**
 * Start a download with the given parameters.
 * @param {Object} params - { url, format, quality, audioOnly, ... }
 * @returns {{ downloadId: string, ... }}
 */
export async function startDownload(params) {
  const { data } = await api.post('/download', params);
  return data;
}

/**
 * Poll download progress by ID.
 * @returns {{ status, progress, speed, eta, filesize, ... }}
 */
export async function getProgress(downloadId) {
  const { data } = await api.get(`/progress/${downloadId}`);
  return data;
}

/**
 * Cancel an in-progress download.
 */
export async function cancelDownload(downloadId) {
  const { data } = await api.post(`/download/${downloadId}/cancel`);
  return data;
}

/**
 * Get the direct download file URL (for <a> href or programmatic download).
 */
export function getDownloadUrl(downloadId) {
  return `${API_BASE_URL}/download/${downloadId}/file`;
}

export default api;
