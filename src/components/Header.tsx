import React, { useEffect, useRef } from 'react';
import { Briefcase, RefreshCw, Search, X } from 'lucide-react';
import { PWAInstallButton } from './PWAInstallButton';

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  isSearchOpen: boolean;
  onToggleSearch: () => void;
  onRefresh: () => void;
  isRefreshing: boolean;
  onBrandClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  searchQuery,
  onSearchChange,
  isSearchOpen,
  onToggleSearch,
  onRefresh,
  isRefreshing,
  onBrandClick,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchOpen) {
      inputRef.current?.focus();
    }
  }, [isSearchOpen]);

  return (
    <header className="sticky top-0 z-40 bg-[#1E3A8A] text-white shadow-md">
      <div className="max-w-6xl mx-auto px-3 sm:px-6 h-14 flex items-center justify-between gap-2">
        {!isSearchOpen ? (
          <>
            <button
              type="button"
              onClick={onBrandClick}
              className="flex items-center gap-2.5 text-left min-h-[44px] pr-2 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400"
            >
              <span className="w-8 h-8 rounded-lg bg-[#F97316] flex items-center justify-center shrink-0 shadow-xs">
                <Briefcase className="w-4 h-4 text-white" />
              </span>
              <span className="font-display text-base sm:text-lg font-bold tracking-tight whitespace-nowrap truncate">
                Official Assam Jobs
              </span>
            </button>

            <div className="flex items-center gap-1 shrink-0">
              <PWAInstallButton variant="header" />
              <button
                type="button"
                onClick={onToggleSearch}
                aria-label="Search job notifications"
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg text-white/90 hover:text-white hover:bg-white/10 active:bg-white/20 transition focus-visible:outline-2 focus-visible:outline-orange-400"
              >
                <Search className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={onRefresh}
                disabled={isRefreshing}
                aria-label="Refresh job feed"
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg text-white/90 hover:text-white hover:bg-white/10 active:bg-white/20 transition disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-orange-400"
              >
                <RefreshCw className={`w-5 h-5 ${isRefreshing ? 'animate-spin text-[#F97316]' : ''}`} />
              </button>
            </div>
          </>
        ) : (
          <div className="flex items-center w-full gap-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-blue-200 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                ref={inputRef}
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search Assam govt, SSC, bank jobs..."
                aria-label="Search jobs"
                className="w-full h-10 pl-9 pr-9 rounded-lg bg-white/15 text-white placeholder:text-blue-200 text-sm border border-white/20 focus:outline-none focus:bg-white/20 focus:border-[#F97316]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Clear search query"
                  className="absolute right-1 top-1/2 -translate-y-1/2 min-h-[36px] min-w-[36px] flex items-center justify-center text-blue-100 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
            <button
              type="button"
              onClick={() => {
                onSearchChange('');
                onToggleSearch();
              }}
              className="min-h-[44px] px-3 rounded-lg text-sm font-semibold text-white hover:bg-white/10 whitespace-nowrap shrink-0"
            >
              Cancel
            </button>
          </div>
        )}
      </div>
    </header>
  );
};
