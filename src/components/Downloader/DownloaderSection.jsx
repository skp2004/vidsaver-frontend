import React, { useState, useCallback } from 'react';
import { AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';

import UrlInput, { parseUrls } from './UrlInput';
import PreviewCard from './PreviewCard';
import TrimSelector from './TrimSelector';
import FormatSelector from './FormatSelector';
import DownloadButton from './DownloadButton';
import ProgressBar from './ProgressBar';
import BatchQueue from './BatchQueue';
import DownloadHistory from './DownloadHistory';

import {
  fetchMediaInfo,
  startDownload,
  getProgress,
  getDownloadUrl,
} from '../../utils/api';
import useDownloadHistory from '../../hooks/useDownloadHistory';

export default function DownloaderSection() {
  const [urlInput, setUrlInput] = useState('');
  const [isFetching, setIsFetching] = useState(false);
  const [fetchError, setFetchError] = useState('');
  const [mediaInfo, setMediaInfo] = useState(null);

  const [activeTab, setActiveTab] = useState('video');
  const [selectedOption, setSelectedOption] = useState(null);
  const [trimRange, setTrimRange] = useState({ start: 0, end: 0 });

  const [isStartingDownload, setIsStartingDownload] = useState(false);
  const [downloadId, setDownloadId] = useState(null);
  const [downloadStatus, setDownloadStatus] = useState(null);

  // Batch queue state
  const [batchQueue, setBatchQueue] = useState([]);
  const [isBatchRunning, setIsBatchRunning] = useState(false);

  const { history, addToHistory, removeFromHistory, clearHistory } =
    useDownloadHistory();

  const pickDefaultOption = (info) => {
    const videos = info?.formats?.video || [];
    const preferred =
      videos.find((v) => v.quality === '1080p' && v.ext === 'mp4') ||
      videos.find((v) => v.quality === '720p' && v.ext === 'mp4') ||
      videos[0];
    if (preferred) {
      setActiveTab('video');
      setSelectedOption({
        type: 'video',
        quality: preferred.quality,
        format: preferred.ext,
        formatId: preferred.formatId,
        filesizeFormatted: preferred.filesizeFormatted,
        filesize: preferred.filesize,
      });
    } else {
      const audio = info?.formats?.audio?.[1] || info?.formats?.audio?.[0];
      setActiveTab('audio');
      setSelectedOption({
        type: 'audio',
        quality: audio?.quality || '192kbps',
        format: audio?.ext || 'mp3',
        formatId: audio?.formatId || 'bestaudio',
        filesizeFormatted: audio?.filesizeFormatted || 'Unknown',
        filesize: audio?.filesize || null,
      });
    }
  };

  const handleFetch = async (overrideUrl) => {
    const raw = typeof overrideUrl === 'string' ? overrideUrl : urlInput;
    const urls = parseUrls(raw);

    if (urls.length === 0) {
      setFetchError('Please paste a valid URL first.');
      return;
    }

    // Multi-URL batch mode
    if (urls.length > 1) {
      const newItems = urls.map((u, idx) => ({
        id: `${Date.now()}-${idx}`,
        url: u,
        title: u,
        status: 'pending',
        progress: 0,
        error: null,
      }));
      setBatchQueue((prev) => [...prev, ...newItems]);
      setUrlInput('');
      toast.success(`Added ${urls.length} links to batch queue.`);
      return;
    }

    // Single URL mode
    const targetUrl = urls[0];
    setFetchError('');
    setIsFetching(true);
    setMediaInfo(null);
    setDownloadId(null);
    setDownloadStatus(null);

    try {
      const info = await fetchMediaInfo(targetUrl);
      setMediaInfo(info);
      setTrimRange({ start: 0, end: Math.floor(info?.duration || 0) });
      pickDefaultOption(info);
    } catch (err) {
      setFetchError(err.message || 'Failed to fetch media info.');
      toast.error(err.message || 'Failed to fetch media info.');
    } finally {
      setIsFetching(false);
    }
  };

  const triggerFileSave = (id, filename) => {
    const link = document.createElement('a');
    link.href = getDownloadUrl(id);
    if (filename) link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleDownload = async () => {
    if (!mediaInfo || !selectedOption) return;

    setIsStartingDownload(true);
    setDownloadStatus(null);

    try {
      const totalDuration = Math.floor(mediaInfo?.duration || 0);
      const isTrimmed =
        totalDuration > 1 &&
        (trimRange.start > 0 || trimRange.end < totalDuration);

      const res = await startDownload({
        url: mediaInfo.webpageUrl || urlInput.trim(),
        type: selectedOption.type,
        quality: selectedOption.quality,
        format: selectedOption.format,
        formatId: selectedOption.formatId,
        title: mediaInfo.title,
        ...(isTrimmed
          ? { startTime: trimRange.start, endTime: trimRange.end }
          : {}),
      });

      setDownloadId(res.downloadId);
      setDownloadStatus({
        status: 'downloading',
        progress: 0,
        speed: '',
        eta: '',
        filename: `${mediaInfo.title}.${selectedOption.format}`,
      });
    } catch (err) {
      toast.error(err.message || 'Could not start download.');
    } finally {
      setIsStartingDownload(false);
    }
  };

  const handleDownloadComplete = useCallback(
    (finalData) => {
      toast.success('Download ready!');
      if (mediaInfo && selectedOption) {
        addToHistory({
          title: mediaInfo.title,
          thumbnail: mediaInfo.thumbnail,
          url: mediaInfo.webpageUrl || urlInput.trim(),
          format: selectedOption.format,
          quality: selectedOption.quality,
          platform: mediaInfo.platform,
          filesize: selectedOption.filesizeFormatted,
        });
      }
      if (downloadId) {
        triggerFileSave(downloadId, finalData?.filename);
      }
    },
    [mediaInfo, selectedOption, urlInput, downloadId, addToHistory]
  );

  // Batch queue processor
  const handleStartBatch = async () => {
    if (isBatchRunning || batchQueue.length === 0) return;
    setIsBatchRunning(true);

    for (const item of batchQueue) {
      if (item.status === 'completed') continue;

      setBatchQueue((prev) =>
        prev.map((q) => (q.id === item.id ? { ...q, status: 'fetching' } : q))
      );

      try {
        const info = await fetchMediaInfo(item.url);
        setBatchQueue((prev) =>
          prev.map((q) =>
            q.id === item.id
              ? { ...q, title: info.title, status: 'downloading', progress: 0 }
              : q
          )
        );

        const res = await startDownload({
          url: info.webpageUrl || item.url,
          type: 'video',
          quality: '720p',
          format: 'mp4',
          title: info.title,
        });

        // Poll until complete
        let done = false;
        while (!done) {
          await new Promise((r) => setTimeout(r, 800));
          const prog = await getProgress(res.downloadId);
          setBatchQueue((prev) =>
            prev.map((q) =>
              q.id === item.id ? { ...q, progress: prog.progress } : q
            )
          );

          if (prog.status === 'completed') {
            done = true;
            triggerFileSave(res.downloadId, prog.filename);
            addToHistory({
              title: info.title,
              thumbnail: info.thumbnail,
              url: item.url,
              format: 'mp4',
              quality: '720p',
              platform: info.platform,
            });
            setBatchQueue((prev) =>
              prev.map((q) =>
                q.id === item.id
                  ? { ...q, status: 'completed', progress: 100 }
                  : q
              )
            );
          } else if (prog.status === 'error' || prog.status === 'cancelled') {
            throw new Error(prog.error || 'Download failed');
          }
        }
      } catch (err) {
        setBatchQueue((prev) =>
          prev.map((q) =>
            q.id === item.id
              ? { ...q, status: 'error', error: err.message || 'Failed' }
              : q
          )
        );
      }
    }

    setIsBatchRunning(false);
    toast.success('Batch queue finished!');
  };

  const handleRedownload = (historyItem) => {
    if (!historyItem?.url) return;
    setUrlInput(historyItem.url);
    handleFetch(historyItem.url);
  };

  const handleClear = () => {
    setMediaInfo(null);
    setFetchError('');
    setDownloadId(null);
    setDownloadStatus(null);
    setTrimRange({ start: 0, end: 0 });
  };

  return (
    <div className="w-full space-y-6">
      <UrlInput
        value={urlInput}
        onChange={setUrlInput}
        onFetch={() => handleFetch()}
        isLoading={isFetching}
        error={fetchError}
        onClear={handleClear}
      />

      {/* Batch Queue */}
      <AnimatePresence>
        {batchQueue.length > 0 && (
          <BatchQueue
            queue={batchQueue}
            isRunning={isBatchRunning}
            onStartAll={handleStartBatch}
            onRemoveItem={(id) =>
              setBatchQueue((prev) => prev.filter((q) => q.id !== id))
            }
            onClearQueue={() => setBatchQueue([])}
          />
        )}
      </AnimatePresence>

      {/* Preview Card or Skeleton */}
      <AnimatePresence mode="wait">
        {(isFetching || mediaInfo) && (
          <PreviewCard mediaInfo={mediaInfo} isLoading={isFetching} />
        )}
      </AnimatePresence>

      {/* Format Selector, Trim & Download Action */}
      <AnimatePresence>
        {mediaInfo && !isFetching && (
          <>
            <TrimSelector
              duration={mediaInfo.duration}
              startTime={trimRange.start}
              endTime={trimRange.end}
              onChange={setTrimRange}
              disabled={Boolean(downloadId) || isStartingDownload}
            />

            <FormatSelector
              formats={mediaInfo.formats}
              activeTab={activeTab}
              onTabChange={setActiveTab}
              selectedOption={selectedOption}
              onSelectOption={setSelectedOption}
            />

            {!downloadId ? (
              <DownloadButton
                selectedOption={selectedOption}
                onClick={handleDownload}
                isLoading={isStartingDownload}
                disabled={!selectedOption}
              />
            ) : (
              <ProgressBar
                downloadId={downloadId}
                statusData={downloadStatus}
                onStatusUpdate={setDownloadStatus}
                onComplete={handleDownloadComplete}
                onRetry={handleDownload}
                onCancel={() => {
                  setDownloadId(null);
                  setDownloadStatus(null);
                  toast('Download cancelled.');
                }}
              />
            )}
          </>
        )}
      </AnimatePresence>

      {/* Download History */}
      <DownloadHistory
        history={history}
        onRedownload={handleRedownload}
        onRemove={removeFromHistory}
        onClearAll={clearHistory}
      />
    </div>
  );
}
