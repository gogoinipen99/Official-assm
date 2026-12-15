import React from 'react';
import { Bookmark, Trash2 } from 'lucide-react';
import type { JobPost } from '../types/job';
import { JobCard } from './JobCard';

interface SavedJobsViewProps {
  savedJobs: JobPost[];
  onToggleBookmark: (job: JobPost) => void;
  onClearAll: () => void;
  onSelectJob: (job: JobPost) => void;
  onBrowseJobs: () => void;
}

export const SavedJobsView: React.FC<SavedJobsViewProps> = ({
  savedJobs,
  onToggleBookmark,
  onClearAll,
  onSelectJob,
  onBrowseJobs,
}) => {
  return (
    <section className="max-w-6xl mx-auto px-3 sm:px-6 py-5">
      <div className="flex items-center justify-between gap-3 mb-4">
        <div>
          <h1 className="font-display text-lg sm:text-xl font-bold text-slate-900">
            Saved Jobs
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 tabular-nums">
            {savedJobs.length} {savedJobs.length === 1 ? 'notification' : 'notifications'} saved on this device
          </p>
        </div>

        {savedJobs.length > 0 && (
          <button
            type="button"
            onClick={onClearAll}
            className="min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-red-50 hover:text-red-700 hover:border-red-200 text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 transition"
          >
            <Trash2 className="w-4 h-4" />
            Clear All
          </button>
        )}
      </div>

      {savedJobs.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-8 sm:p-12 text-center max-w-lg mx-auto mt-6">
          <div className="w-14 h-14 rounded-2xl bg-blue-50 text-[#1E3A8A] flex items-center justify-center mx-auto mb-4">
            <Bookmark className="w-7 h-7" />
          </div>
          <h2 className="font-display text-lg font-bold text-slate-900 mb-2">
            No saved jobs yet
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed mb-6">
            Tap the bookmark button on any job notification to save it here for quick offline reading.
          </p>
          <button
            type="button"
            onClick={onBrowseJobs}
            className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#F97316] hover:bg-orange-600 text-white text-sm font-semibold transition"
          >
            Browse Latest Jobs
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {savedJobs.map((job) => (
            <JobCard
              key={job.id}
              job={job}
              isBookmarked={true}
              onToggleBookmark={onToggleBookmark}
              onSelectJob={onSelectJob}
            />
          ))}
        </div>
      )}
    </section>
  );
};
