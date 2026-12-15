import React from 'react';
import { Bell, BellOff, ChevronRight } from 'lucide-react';
import type { CategoryTab, JobPost } from '../types/job';

interface CategoriesViewProps {
  posts: JobPost[];
  selectableCategories: CategoryTab[];
  isSubscribed: (category: string) => boolean;
  onToggleAlert: (category: string) => void;
  onOpenCategory: (category: CategoryTab) => void;
}

export const CategoriesView: React.FC<CategoriesViewProps> = ({
  posts,
  selectableCategories,
  isSubscribed,
  onToggleAlert,
  onOpenCategory,
}) => {
  const getCategoryCount = (category: string) => {
    const target = category.toLowerCase();
    return posts.filter((post) =>
      post.categories.some((c) => c.toLowerCase() === target)
    ).length;
  };

  const activeAlertsCount = selectableCategories.filter((c) => isSubscribed(c)).length;

  return (
    <section className="max-w-4xl mx-auto px-3 sm:px-6 py-5">
      <div className="mb-5">
        <h1 className="font-display text-lg sm:text-xl font-bold text-slate-900">
          Notification Categories
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 mt-1">
          Select job categories to follow ({activeAlertsCount} active) or tap any category to browse posts.
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 divide-y divide-slate-100 overflow-hidden shadow-xs">
        {selectableCategories.map((category) => {
          const subscribed = isSubscribed(category);
          const count = getCategoryCount(category);

          return (
            <div
              key={category}
              className="flex items-center justify-between gap-3 p-3.5 sm:px-5 hover:bg-slate-50/70 transition-colors"
            >
              <button
                type="button"
                onClick={() => onOpenCategory(category)}
                className="flex-1 min-w-0 flex items-center justify-between gap-3 text-left min-h-[44px] rounded-lg focus-visible:outline-2 focus-visible:outline-[#1E3A8A]"
              >
                <div className="min-w-0">
                  <div className="font-display text-sm sm:text-base font-semibold text-slate-900 truncate">
                    {category}
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5 tabular-nums">
                    {count} recent {count === 1 ? 'post' : 'posts'} in feed
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
              </button>

              <button
                type="button"
                onClick={() => onToggleAlert(category)}
                aria-label={
                  subscribed
                    ? `Mute notifications for ${category}`
                    : `Enable notifications for ${category}`
                }
                aria-pressed={subscribed}
                className={`min-h-[44px] px-3.5 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 transition shrink-0 whitespace-nowrap ${
                  subscribed
                    ? 'bg-orange-50 border-[#F97316]/40 text-[#F97316]'
                    : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                }`}
              >
                {subscribed ? (
                  <>
                    <Bell className="w-4 h-4 fill-[#F97316]/20" />
                    <span>Following</span>
                  </>
                ) : (
                  <>
                    <BellOff className="w-4 h-4" />
                    <span>Follow</span>
                  </>
                )}
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
};
