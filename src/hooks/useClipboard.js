import { useCallback, useMemo } from 'react';

export default function useClipboard() {
  const isSupported = useMemo(() => {
    return !!(navigator.clipboard && typeof navigator.clipboard.readText === 'function');
  }, []);

  const paste = useCallback(async () => {
    if (!isSupported) {
      throw new Error('Clipboard API is not supported in this browser.');
    }

    try {
      const text = await navigator.clipboard.readText();
      return text.trim();
    } catch (err) {
      // User denied permission or clipboard empty
      if (err.name === 'NotAllowedError') {
        throw new Error('Clipboard access was denied. Please allow clipboard permission.');
      }
      throw new Error('Failed to read from clipboard.');
    }
  }, [isSupported]);

  return { paste, isSupported };
}
