import React, { useState } from 'react';
import {
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  Download,
  ExternalLink,
  Globe,
  Info,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import { BLOGGER_BASE_URL } from '../services/bloggerFeed';
import { PWAInstallButton } from './PWAInstallButton';

type InfoSection = 'about' | 'privacy' | 'disclaimer' | null;

function getSafeApkUrl(): string | null {
  const raw = (import.meta.env.VITE_APK_DOWNLOAD_URL as string | undefined)?.trim();
  if (!raw) return null;
  if (raw.startsWith('/') || /^https:\/\//i.test(raw)) {
    return raw;
  }
  return null;
}

export const MenuView: React.FC = () => {
  const [openSection, setOpenSection] = useState<InfoSection>('about');
  const apkUrl = getSafeApkUrl();

  const toggleSection = (section: Exclude<InfoSection, null>) => {
    setOpenSection((prev) => (prev === section ? null : section));
  };

  return (
    <section className="max-w-3xl mx-auto px-3 sm:px-6 py-5 space-y-4">
      {/* Brand Summary Card */}
      <div className="bg-[#1E3A8A] text-white rounded-2xl p-5 shadow-sm">
        <h1 className="font-display text-lg sm:text-xl font-bold">Official Assam Jobs</h1>
        <p className="text-sm text-blue-100 mt-1 leading-relaxed">
          Fast mobile portal for Assam Government, Central Government, Banking, SSC, UPSC, Admissions, and Examination notifications.
        </p>
        <div className="mt-4 flex flex-wrap gap-2.5">
          <a
            href={BLOGGER_BASE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] px-4 py-2.5 rounded-xl bg-[#F97316] hover:bg-orange-600 text-white text-sm font-semibold inline-flex items-center gap-2 transition"
          >
            <Globe className="w-4 h-4" />
            Open Live Website
            <ExternalLink className="w-3.5 h-3.5" />
          </a>

          {apkUrl && (
            <a
              href={apkUrl}
              download="Official-Assam-Jobs.apk"
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] px-4 py-2.5 rounded-xl bg-white text-[#1E3A8A] hover:bg-blue-50 text-sm font-semibold inline-flex items-center gap-2 transition"
            >
              <Download className="w-4 h-4 text-[#F97316]" />
              Download Android APK
            </a>
          )}
        </div>
      </div>

      {/* In-app PWA Install prompt if supported */}
      <PWAInstallButton variant="menu" />

      {!apkUrl && (
        <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:px-5 flex items-start gap-3 shadow-xs">
          <Smartphone className="w-5 h-5 text-[#F97316] shrink-0 mt-0.5" />
          <div className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            <span className="font-display font-semibold text-slate-900 block mb-0.5">
              Install on Android without APK
            </span>
            Open this site in Chrome on Android, tap the browser menu (three dots), and select{' '}
            <strong className="text-slate-800">Install app</strong> or{' '}
            <strong className="text-slate-800">Add to Home screen</strong>.
          </div>
        </div>
      )}

      {/* Menu Information Accordion Cards */}
      <div className="bg-white rounded-2xl border border-slate-200 divide-y divide-slate-100 overflow-hidden shadow-xs">
        {/* About Us */}
        <div>
          <button
            type="button"
            onClick={() => toggleSection('about')}
            aria-expanded={openSection === 'about'}
            className="w-full min-h-[56px] px-4 sm:px-5 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-slate-50 transition"
          >
            <span className="flex items-center gap-3 font-display font-semibold text-sm sm:text-base text-slate-900">
              <Info className="w-5 h-5 text-[#1E3A8A] shrink-0" />
              About Us
            </span>
            {openSection === 'about' ? (
              <ChevronUp className="w-5 h-5 text-slate-400" />
            ) : (
              <ChevronDown className="w-5 h-5 text-slate-400" />
            )}
          </button>
          {openSection === 'about' && (
            <div className="px-4 sm:px-5 pb-4 text-sm text-slate-600 leading-relaxed space-y-2">
              <p>
                Official Assam Jobs delivers timely, structured recruitment updates, admit cards, exam results, and academic admission notices for candidates across Assam and Northeast India.
              </p>
              <p>
                This Progressive Web App connects directly to our official portal at{' '}
                <a
                  href={BLOGGER_BASE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#1E3A8A] font-semibold underline"
                >
                  officialassamjobs.blogspot.com
                </a>{' '}
                for fast reading and offline bookmarking.
              </p>
            </div>
          )}
        </div>

        {/* Privacy Policy */}
        <div>
          <button
            type="button"
            onClick={() => toggleSection('privacy')}
            aria-expanded={openSection === 'privacy'}
            className="w-full min-h-[56px] px-4 sm:px-5 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-slate-50 transition"
          >
            <span className="flex items-center gap-3 font-display font-semibold text-sm sm:text-base text-slate-900">
              <ShieldCheck className="w-5 h-5 text-[#1E3A8A] shrink-0" />
              Privacy Policy
            </span>
            {openSection === 'privacy' ? (
              <ChevronUp className="w-5 h-5 text-slate-400" />
            ) : (
              <ChevronDown className="w-5 h-5 text-slate-400" />
            )}
          </button>
          {openSection === 'privacy' && (
            <div className="px-4 sm:px-5 pb-4 text-sm text-slate-600 leading-relaxed space-y-2">
              <p>
                Official Assam Jobs does not require account registration or collect personal identification data inside this app.
              </p>
              <p>
                Bookmarked jobs, cached posts, and category preferences are stored locally in your browser&apos;s storage on your device and can be cleared at any time.
              </p>
            </div>
          )}
        </div>

        {/* Disclaimer */}
        <div>
          <button
            type="button"
            onClick={() => toggleSection('disclaimer')}
            aria-expanded={openSection === 'disclaimer'}
            className="w-full min-h-[56px] px-4 sm:px-5 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-slate-50 transition"
          >
            <span className="flex items-center gap-3 font-display font-semibold text-sm sm:text-base text-slate-900">
              <AlertTriangle className="w-5 h-5 text-[#F97316] shrink-0" />
              Disclaimer
            </span>
            {openSection === 'disclaimer' ? (
              <ChevronUp className="w-5 h-5 text-slate-400" />
            ) : (
              <ChevronDown className="w-5 h-5 text-slate-400" />
            )}
          </button>
          {openSection === 'disclaimer' && (
            <div className="px-4 sm:px-5 pb-4 text-sm text-slate-600 leading-relaxed space-y-2">
              <p>
                All recruitment notices and examination schedules published here are compiled for informational purposes from official government and institutional portals.
              </p>
              <p>
                Official Assam Jobs is not affiliated with any government ministry or recruitment board. Applicants are advised to verify dates, fees, and eligibility directly in the official advertisement PDF before applying.
              </p>
            </div>
          )}
        </div>

        {/* Open Live Website Row */}
        <a
          href={BLOGGER_BASE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full min-h-[56px] px-4 sm:px-5 py-3.5 flex items-center justify-between gap-3 hover:bg-slate-50 transition"
        >
          <span className="flex items-center gap-3 font-display font-semibold text-sm sm:text-base text-slate-900">
            <Globe className="w-5 h-5 text-[#1E3A8A] shrink-0" />
            Open Live Website
          </span>
          <ExternalLink className="w-4 h-4 text-slate-400 shrink-0" />
        </a>
      </div>
    </section>
  );
};
