import React from 'react';
import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

export const OfflineBanner: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      className="bg-amber-50 border-b border-amber-200 text-amber-900 px-3 sm:px-6 py-2"
    >
      <div className="max-w-6xl mx-auto flex items-center justify-center gap-2 text-xs font-medium">
        <WifiOff className="w-3.5 h-3.5 text-amber-700 shrink-0" />
        <span>You are offline. Showing cached jobs and saved bookmarks.</span>
      </div>
    </div>
  );
};
