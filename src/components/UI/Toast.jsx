import React from 'react';
import { Toaster } from 'react-hot-toast';
import { useTheme } from '../../context/ThemeContext';

/**
 * Pre-configured Toast container with dark mode support.
 * Drop this into your app root (already included via main.jsx's <Toaster>).
 * 
 * Usage anywhere in the app:
 *   import toast from 'react-hot-toast';
 *   toast.success('Download complete!');
 *   toast.error('Something went wrong');
 *   toast.loading('Processing...');
 */
export default function Toast() {
  const { isDark } = useTheme();

  return (
    <Toaster
      position="top-right"
      gutter={10}
      containerStyle={{ top: 76 }} // Below the navbar
      toastOptions={{
        duration: 4000,
        style: {
          background: isDark ? '#1f2937' : '#ffffff',
          color: isDark ? '#f3f4f6' : '#111827',
          borderRadius: '14px',
          padding: '14px 20px',
          fontSize: '14px',
          fontWeight: 500,
          boxShadow: isDark
            ? '0 8px 32px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(255, 255, 255, 0.05)'
            : '0 8px 32px rgba(0, 0, 0, 0.1), 0 0 0 1px rgba(0, 0, 0, 0.04)',
          border: isDark ? '1px solid rgba(255, 255, 255, 0.06)' : '1px solid rgba(0, 0, 0, 0.06)',
        },
        success: {
          iconTheme: {
            primary: '#10b981',
            secondary: isDark ? '#1f2937' : '#ffffff',
          },
          style: {
            borderLeft: '4px solid #10b981',
          },
        },
        error: {
          iconTheme: {
            primary: '#ef4444',
            secondary: isDark ? '#1f2937' : '#ffffff',
          },
          style: {
            borderLeft: '4px solid #ef4444',
          },
        },
        loading: {
          iconTheme: {
            primary: '#2563eb',
            secondary: isDark ? '#18181b' : '#ffffff',
          },
          style: {
            borderLeft: '4px solid #2563eb',
          },
        },
      }}
    />
  );
}

/**
 * Helper: styled toast presets.
 * Import and call these instead of raw `toast.success()` for consistent styling.
 */
export { default as toast } from 'react-hot-toast';
