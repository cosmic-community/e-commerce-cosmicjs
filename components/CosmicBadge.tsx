'use client'

import { useState, useEffect } from 'react';

interface CosmicBadgeProps {
  bucketSlug: string;
}

export default function CosmicBadge({ bucketSlug }: CosmicBadgeProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const isDismissed = localStorage.getItem('cosmic-badge-dismissed');
    if (!isDismissed) {
      // Delay slightly to prevent flash
      const timer = setTimeout(() => setIsVisible(true), 500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleDismiss = () => {
    setIsVisible(false);
    localStorage.setItem('cosmic-badge-dismissed', 'true');
  };

  if (!isVisible) return null;

  return (
    <div 
      className="fixed bottom-5 right-5 z-50 flex flex-col items-end"
      style={{ position: 'fixed', bottom: '20px', right: '20px', zIndex: 9999 }}
    >
      <div className="relative group">
        <button
          onClick={handleDismiss}
          className="absolute -top-3 -right-3 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity shadow-sm z-10"
          aria-label="Dismiss badge"
        >
          ×
        </button>
        <a
          href={`https://www.cosmicjs.com?utm_source=bucket_${bucketSlug}&utm_medium=referral&utm_campaign=app_badge&utm_content=built_with_cosmic`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 bg-white border border-gray-200 rounded-lg shadow-lg px-3 py-2 text-xs font-medium text-gray-900 hover:bg-gray-50 transition-colors"
        >
          <img 
            src="https://cdn.cosmicjs.com/b67de7d0-c810-11ed-b01d-23d7b265c299-logo508x500.svg" 
            alt="Cosmic Logo" 
            className="w-5 h-5"
          />
          <span>Built with Cosmic</span>
        </a>
      </div>
    </div>
  );
}