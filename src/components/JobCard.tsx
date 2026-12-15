import React, { useState } from 'react';
import { ArrowRight, Bookmark, Briefcase, Calendar } from 'lucide-react';
import type { JobPost } from '../types/job';

interface JobCardProps {
  job: JobPost;
  isBookmarked: boolean;
  onToggleBookmark: (job: JobPost) => void;
  onSelectJob: (job: JobPost) => void;
}

export const JobCard: React.FC<JobCardProps> = ({
  job,
  isBookmarked,
  onToggleBookmark,
  onSelectJob,
}) => {
  const [imgError, setImgError] = useState(false);
  const primaryCategory = job.categories[0] || 'Assam Jobs';

  return (
    <article className="bg-white rounded-2xl border border-slate-200/90 shadow-xs hover:shadow-md transition-shadow flex flex-col overflow-hidden">
      {/* Thumbnail or clean branded fallback */}
      <button
        type="button"
        onClick={() => onSelectJob(job)}
        className="relative aspect-[16/9] w-full bg-slate-100 overflow-hidden text-left group focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#1E3A8A]"
      >
        {job.thumbnail && !imgError ? (
          <img
            src={job.thumbnail}
            alt={job.title}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-200"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-[#1E3A8A] via-blue-900 to-slate-900 flex flex-col justify-between p-4 text-white">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-orange-300">
                <Briefcase className="w-3.5 h-3.5" />
                {primaryCategory}
              </span>
              <span className="text-[11px] text-blue-200 font-medium tabular-nums">
                {job.publishedFormatted}
              </span>
            </div>
            <p className="font-display text-sm font-bold text-white/95 line-clamp-2 leading-snug">
              {job.title}
            </p>
          </div>
        )}
      </button>

      {/* Card Body */}
      <div className="p-4 flex-1 flex flex-col">
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="inline-block rounded-md bg-blue-50 text-[#1E3A8A] px-2.5 py-1 text-xs font-semibold truncate max-w-[65%]">
            {primaryCategory}
          </span>
          <span className="inline-flex items-center gap-1 text-xs text-slate-500 font-medium tabular-nums whitespace-nowrap shrink-0">
            <Calendar className="w-3.5 h-3.5 text-slate-400" />
            {job.publishedFormatted}
          </span>
        </div>

        <h2 className="font-display text-base font-bold text-slate-900 leading-snug line-clamp-2 mb-2">
          <button
            type="button"
            onClick={() => onSelectJob(job)}
            className="text-left hover:text-[#1E3A8A] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
          >
            {job.title}
          </button>
        </h2>

        {job.excerpt && (
          <p className="text-sm text-slate-600 line-clamp-2 leading-relaxed mb-4 flex-1">
            {job.excerpt}
          </p>
        )}

        <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2 mt-auto">
          <button
            type="button"
            onClick={() => onSelectJob(job)}
            className="flex-1 min-h-[44px] px-4 py-2 rounded-xl bg-[#F97316] hover:bg-orange-600 active:scale-[0.99] text-white text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition whitespace-nowrap"
          >
            View Details
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => onToggleBookmark(job)}
            aria-label={isBookmarked ? 'Remove from saved jobs' : 'Save job'}
            aria-pressed={isBookmarked}
            className={`min-h-[44px] min-w-[44px] rounded-xl border flex items-center justify-center transition ${
              isBookmarked
                ? 'bg-blue-50 border-[#1E3A8A]/30 text-[#1E3A8A]'
                : 'bg-white border-slate-200 text-slate-500 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            <Bookmark className={`w-5 h-5 ${isBookmarked ? 'fill-[#1E3A8A] text-[#1E3A8A]' : ''}`} />
          </button>
        </div>
      </div>
    </article>
  );
};
