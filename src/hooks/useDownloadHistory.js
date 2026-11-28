import { useState, useCallback, useEffect } from 'react';

const STORAGE_KEY = 'vidsaver-history';
const MAX_ENTRIES = 50;

function loadHistory() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveHistory(history) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
  } catch {
    // Storage full or unavailable — silently fail
  }
}

export default function useDownloadHistory() {
  const [history, setHistory] = useState(loadHistory);

  // Sync state → localStorage whenever it changes
  useEffect(() => {
    saveHistory(history);
  }, [history]);

  const addToHistory = useCallback((entry) => {
    setHistory((prev) => {
      const newEntry = {
        id: entry.id || crypto.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
        title: entry.title || 'Untitled',
        thumbnail: entry.thumbnail || null,
        url: entry.url || '',
        format: entry.format || 'mp4',
        quality: entry.quality || 'best',
        downloadedAt: entry.downloadedAt || new Date().toISOString(),
        platform: entry.platform || 'unknown',
        filesize: entry.filesize || null,
      };

      // Remove duplicate by URL if exists
      const filtered = prev.filter((item) => item.url !== newEntry.url);

      // Prepend new entry and trim to max
      const updated = [newEntry, ...filtered].slice(0, MAX_ENTRIES);
      return updated;
    });
  }, []);

  const removeFromHistory = useCallback((id) => {
    setHistory((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const clearHistory = useCallback(() => {
    setHistory([]);
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  const getHistory = useCallback(() => {
    return history;
  }, [history]);

  return {
    history,
    addToHistory,
    removeFromHistory,
    clearHistory,
    getHistory,
  };
}
