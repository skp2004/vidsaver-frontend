import React from 'react';
import { FiDownload } from 'react-icons/fi';

export default function DownloadButton({ selectedOption, onClick, isLoading, disabled }) {
  const isAudio = selectedOption?.type === 'audio';
  const label = isAudio ? 'Download Audio' : 'Download Video';
  const details = selectedOption
    ? `${selectedOption.format?.toUpperCase()} • ${selectedOption.quality}${
        selectedOption.filesizeFormatted && selectedOption.filesizeFormatted !== 'Unknown'
          ? ` • ~${selectedOption.filesizeFormatted}`
          : ''
      }`
    : 'Select a format';

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled || isLoading || !selectedOption}
      aria-label={`${label} (${details})`}
      className="w-full max-w-md mx-auto min-h-[54px] px-8 py-3.5 rounded-2xl font-bold text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800 shadow-md shadow-blue-600/20 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3 transition-colors cursor-pointer"
    >
      {isLoading ? (
        <>
          <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
          <span>Starting Download...</span>
        </>
      ) : (
        <>
          <FiDownload className="w-5 h-5 shrink-0" />
          <div className="flex flex-col items-start leading-tight">
            <span className="text-base">{label}</span>
            <span className="text-xs font-medium text-blue-100">{details}</span>
          </div>
        </>
      )}
    </button>
  );
}
