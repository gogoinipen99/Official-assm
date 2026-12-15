import React, { useEffect } from 'react';
import {
  ArrowLeft,
  Bookmark,
  Calendar,
  ExternalLink,
  MessageCircle,
} from 'lucide-react';
import type { JobPost } from '../types/job';

interface JobDetailViewProps {
  job: JobPost;
  isBookmarked: boolean;
  onToggleBookmark: (job: JobPost) => void;
  onBack: () => void;
}

export const JobDetailView: React.FC<JobDetailViewProps> = ({
  job,
  isBookmarked,
  onToggleBookmark,
  onBack,
}) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [job.id]);

  const whatsappText = encodeURIComponent(
    `${job.title}\n\nRead full notification & apply details on Official Assam Jobs:\n${job.link}`
  );
  const whatsappShareUrl = `https://wa.me/?text=${whatsappText}`;

  return (
    <div className="min-h-screen bg-slate-50 pb-24">
      {/* Reader Sticky Bar */}
      <div className="sticky top-0 z-40 bg-[#1E3A8A] text-white shadow-md">
        <div className="max-w-4xl mx-auto px-3 sm:px-6 h-14 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={onBack}
            className="min-h-[44px] px-2 -ml-1 flex items-center gap-2 rounded-lg text-white hover:bg-white/10 active:bg-white/20 transition font-semibold text-sm whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back</span>
          </button>

          <span className="font-display text-sm font-semibold text-blue-100 truncate">
            {job.categories[0] || 'Job Notification'}
          </span>

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => onToggleBookmark(job)}
              aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark job'}
              aria-pressed={isBookmarked}
              className={`min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg transition ${
                isBookmarked
                  ? 'bg-[#F97316] text-white'
                  : 'text-white/90 hover:bg-white/10'
              }`}
            >
              <Bookmark className={`w-5 h-5 ${isBookmarked ? 'fill-white' : ''}`} />
            </button>
          </div>
        </div>
      </div>

      {/* Article Container */}
      <main className="max-w-4xl mx-auto px-3 sm:px-6 pt-4 sm:pt-6">
        <article className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="p-4 sm:p-8 border-b border-slate-100">
            {/* Clean Metadata Row */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-slate-600 mb-3">
              {job.categories.length > 0 && (
                <span className="font-semibold text-[#1E3A8A]">
                  {job.categories.slice(0, 3).join(' · ')}
                </span>
              )}
              {job.categories.length > 0 && (
                <span aria-hidden="true" className="text-slate-300">
                  /
                </span>
              )}
              <span className="inline-flex items-center gap-1 tabular-nums text-slate-500 font-medium">
                <Calendar className="w-3.5 h-3.5 text-slate-400" />
                Published {job.publishedFormatted}
              </span>
            </div>

            <h1 className="font-display text-xl sm:text-2xl lg:text-3xl font-bold text-slate-900 leading-snug text-balance">
              {job.title}
            </h1>

            {/* Action Row */}
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <a
                href={whatsappShareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:scale-[0.99] text-white text-sm font-semibold inline-flex items-center gap-2 shadow-xs transition whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" />
                Share on WhatsApp
              </a>

              <button
                type="button"
                onClick={() => onToggleBookmark(job)}
                className={`min-h-[44px] px-4 py-2.5 rounded-xl border text-sm font-semibold inline-flex items-center gap-2 transition whitespace-nowrap ${
                  isBookmarked
                    ? 'bg-orange-50 border-[#F97316]/40 text-orange-700'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <Bookmark
                  className={`w-4 h-4 ${
                    isBookmarked ? 'fill-[#F97316] text-[#F97316]' : 'text-slate-500'
                  }`}
                />
                {isBookmarked ? 'Saved' : 'Bookmark'}
              </button>

              <a
                href={job.link}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-4 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-sm font-semibold inline-flex items-center gap-1.5 transition whitespace-nowrap"
              >
                <span>Open on Website</span>
                <ExternalLink className="w-4 h-4 text-slate-400" />
              </a>
            </div>
          </div>

          {/* Full Post HTML Body */}
          <div className="p-4 sm:p-8">
            <div
              className="job-article-content"
              dangerouslySetInnerHTML={{ __html: job.contentHtml }}
            />
          </div>

          {/* Bottom Share Bar */}
          <div className="p-4 sm:px-8 sm:py-5 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-xs text-slate-600 leading-relaxed">
              Always verify dates and eligibility in the official recruitment notification before applying.
            </p>
            <a
              href={whatsappShareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] px-4 py-2.5 rounded-xl bg-[#F97316] hover:bg-orange-600 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-4 h-4" />
              Share on WhatsApp
            </a>
          </div>
        </article>
      </main>
    </div>
  );
};
