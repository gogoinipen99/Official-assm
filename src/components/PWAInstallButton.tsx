import React, { useState } from 'react';
import { Download, Share, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  variant?: 'header' | 'menu';
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({ variant = 'header' }) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    if (variant === 'menu') {
      return (
        <button
          type="button"
          onClick={install}
          className="w-full flex items-center justify-between px-4 py-3.5 rounded-xl bg-[#F97316] text-white font-semibold text-sm shadow-sm hover:bg-orange-600 active:scale-[0.99] transition min-h-[48px]"
        >
          <span className="flex items-center gap-3">
            <Download className="w-5 h-5 shrink-0" />
            Install Official Assam Jobs App
          </span>
          <span className="text-xs font-medium opacity-90">PWA</span>
        </button>
      );
    }

    return (
      <button
        type="button"
        onClick={install}
        aria-label="Install Official Assam Jobs app"
        className="flex items-center gap-1.5 rounded-lg bg-[#F97316] hover:bg-orange-600 px-3 py-2 text-xs font-semibold text-white shadow-sm transition whitespace-nowrap shrink-0 min-h-[40px]"
      >
        <Download className="w-4 h-4 shrink-0" />
        <span className="hidden sm:inline">Install App</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        {variant === 'menu' ? (
          <button
            type="button"
            onClick={() => setShowIOSGuide(true)}
            className="w-full flex items-center justify-between px-4 py-3.5 rounded-xl bg-blue-50 text-[#1E3A8A] border border-blue-200 font-semibold text-sm hover:bg-blue-100 transition min-h-[48px]"
          >
            <span className="flex items-center gap-3">
              <Download className="w-5 h-5 shrink-0 text-[#F97316]" />
              Add to Home Screen (iOS)
            </span>
            <span className="text-xs font-medium text-blue-700">Guide</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setShowIOSGuide(true)}
            aria-label="Install app on iOS"
            className="flex items-center gap-1.5 rounded-lg bg-white/15 hover:bg-white/25 px-2.5 py-2 text-xs font-semibold text-white transition whitespace-nowrap shrink-0 min-h-[40px]"
          >
            <Download className="w-4 h-4 shrink-0" />
            <span className="hidden sm:inline">Install</span>
          </button>
        )}

        {showIOSGuide && (
          <div
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ios-install-title"
          >
            <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl border border-slate-200">
              <div className="flex items-center justify-between">
                <h3 id="ios-install-title" className="text-lg font-bold text-slate-900">
                  Install on iPhone or iPad
                </h3>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  aria-label="Close install instructions"
                  className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <ol className="mt-4 space-y-3 text-sm text-slate-700">
                <li className="flex items-start gap-2.5">
                  <span className="font-bold text-[#1E3A8A] tabular-nums">1.</span>
                  <span>
                    Tap the <strong className="inline-flex items-center gap-1 text-slate-900"><Share className="w-3.5 h-3.5" /> Share</strong> button in Safari&apos;s toolbar.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-bold text-[#1E3A8A] tabular-nums">2.</span>
                  <span>
                    Scroll down and select <strong className="text-slate-900">Add to Home Screen</strong>.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-bold text-[#1E3A8A] tabular-nums">3.</span>
                  <span>
                    Tap <strong className="text-slate-900">Add</strong> in the top right to install Official Assam Jobs.
                  </span>
                </li>
              </ol>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="mt-6 w-full min-h-[44px] rounded-xl bg-[#1E3A8A] py-2.5 text-sm font-semibold text-white hover:bg-blue-900 transition"
              >
                Got it
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};
