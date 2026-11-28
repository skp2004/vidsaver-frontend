import React from 'react';

/**
 * Animated skeleton text line.
 * @param {string} width - Tailwind width class (e.g., "w-3/4", "w-1/2", "w-full")
 * @param {string} height - Tailwind height class (e.g., "h-4", "h-6")
 */
export function SkeletonText({ width = 'w-3/4', height = 'h-4', className = '' }) {
  return (
    <div
      className={`${width} ${height} rounded-md bg-gray-200 dark:bg-gray-700 animate-pulse ${className}`}
    />
  );
}

/**
 * Skeleton image placeholder with aspect ratio.
 * @param {string} aspectRatio - Tailwind aspect class (e.g., "aspect-video", "aspect-square")
 */
export function SkeletonImage({ aspectRatio = 'aspect-video', className = '' }) {
  return (
    <div
      className={`w-full ${aspectRatio} rounded-xl bg-gray-200 dark:bg-gray-700 animate-pulse ${className}`}
    />
  );
}

/**
 * Complete skeleton card mimicking a video preview card.
 * Shows an image placeholder, title lines, and meta information.
 */
export function SkeletonCard({ className = '' }) {
  return (
    <div
      className={`rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 overflow-hidden ${className}`}
    >
      {/* Thumbnail */}
      <div className="w-full aspect-video bg-gray-200 dark:bg-gray-700 animate-pulse relative">
        {/* Duration badge skeleton */}
        <div className="absolute bottom-2 right-2 w-12 h-5 rounded-md bg-gray-300 dark:bg-gray-600 animate-pulse" />
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        {/* Title */}
        <div className="space-y-2">
          <SkeletonText width="w-full" height="h-4" />
          <SkeletonText width="w-2/3" height="h-4" />
        </div>

        {/* Meta row */}
        <div className="flex items-center gap-3 pt-1">
          <SkeletonText width="w-20" height="h-3" />
          <SkeletonText width="w-16" height="h-3" />
          <SkeletonText width="w-14" height="h-3" />
        </div>

        {/* Action area */}
        <div className="flex items-center gap-2 pt-2">
          <div className="flex-1 h-9 rounded-lg bg-gray-200 dark:bg-gray-700 animate-pulse" />
          <div className="w-9 h-9 rounded-lg bg-gray-200 dark:bg-gray-700 animate-pulse" />
        </div>
      </div>
    </div>
  );
}

/**
 * Generic skeleton block — useful for custom shapes.
 */
export function Skeleton({ className = '' }) {
  return <div className={`rounded-lg bg-gray-200 dark:bg-gray-700 animate-pulse ${className}`} />;
}

export default Skeleton;
