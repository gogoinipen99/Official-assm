import { useCallback, useEffect, useMemo, useState } from 'react';
import { AlertCircle, RefreshCw, SearchX } from 'lucide-react';
import { BottomNav } from './components/BottomNav';
import { CategoriesView } from './components/CategoriesView';
import { CategoryTabs } from './components/CategoryTabs';
import { Header } from './components/Header';
import { JobCard } from './components/JobCard';
import { JobDetailView } from './components/JobDetailView';
import { MenuView } from './components/MenuView';
import { OfflineBanner } from './components/OfflineBanner';
import { SavedJobsView } from './components/SavedJobsView';
import { useBookmarks } from './hooks/useBookmarks';
import { useCategoryAlerts } from './hooks/useCategoryAlerts';
import {
  fetchBloggerPostsJsonp,
  getCachedPosts,
} from './services/bloggerFeed';
import type { BottomNavTab, CategoryTab, JobPost } from './types/job';

export default function App() {
  const [posts, setPosts] = useState<JobPost[]>(() => getCachedPosts().posts);
  const [categoryCache, setCategoryCache] = useState<Record<string, JobPost[]>>({});
  const [loading, setLoading] = useState<boolean>(() => getCachedPosts().posts.length === 0);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const [activeTab, setActiveTab] = useState<BottomNavTab>('home');
  const [selectedCategory, setSelectedCategory] = useState<CategoryTab>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [selectedJob, setSelectedJob] = useState<JobPost | null>(null);

  const { savedJobs, isBookmarked, toggleBookmark, clearBookmarks } = useBookmarks();
  const { selectableCategories, toggleCategoryAlert, isSubscribed } = useCategoryAlerts();

  const loadFeed = useCallback(async (isManualRefresh = false) => {
    if (isManualRefresh) {
      setRefreshing(true);
    } else {
      setLoading((prev) => (posts.length === 0 ? true : prev));
    }
    setError(null);

    try {
      const freshPosts = await fetchBloggerPostsJsonp();
      setPosts(freshPosts);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Unable to fetch latest job posts.';
      setError(message);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [posts.length]);

  useEffect(() => {
    loadFeed(false);
    // Run once on initial mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Support mobile hardware back button when viewing job details
  useEffect(() => {
    const handlePopState = () => {
      setSelectedJob(null);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleOpenJob = (job: JobPost) => {
    setSelectedJob(job);
    try {
      window.history.pushState({ jobId: job.id }, '', `#job`);
    } catch {
      // Ignore history push issues in restricted iframes
    }
  };

  const handleCloseJob = () => {
    setSelectedJob(null);
    if (window.location.hash === '#job') {
      try {
        window.history.back();
      } catch {
        // Ignore
      }
    }
  };

  // When a specific category is picked and has 0 matches in the top 25 posts,
  // fetch Blogger's label-specific JSONP feed as a seamless fallback.
  useEffect(() => {
    if (selectedCategory === 'All') return;
    const target = selectedCategory.toLowerCase();
    const localMatches = posts.filter((post) =>
      post.categories.some((c) => c.toLowerCase() === target)
    );
    if (localMatches.length > 0 || categoryCache[selectedCategory]) return;

    let cancelled = false;
    fetchBloggerPostsJsonp(selectedCategory)
      .then((catPosts) => {
        if (!cancelled) {
          setCategoryCache((prev) => ({ ...prev, [selectedCategory]: catPosts }));
        }
      })
      .catch(() => {
        // Keep local empty state silently if label fetch returns nothing
      });

    return () => {
      cancelled = true;
    };
  }, [selectedCategory, posts, categoryCache]);

  const filteredPosts = useMemo(() => {
    let baseList = posts;

    if (selectedCategory !== 'All') {
      const target = selectedCategory.toLowerCase();
      const localMatches = posts.filter((post) =>
        post.categories.some((c) => c.toLowerCase() === target)
      );
      baseList =
        localMatches.length > 0
          ? localMatches
          : categoryCache[selectedCategory] || [];
    }

    const q = searchQuery.trim().toLowerCase();
    if (!q) return baseList;

    return baseList.filter(
      (post) =>
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.categories.some((cat) => cat.toLowerCase().includes(q))
    );
  }, [posts, categoryCache, selectedCategory, searchQuery]);

  if (selectedJob) {
    return (
      <>
        <JobDetailView
          job={selectedJob}
          isBookmarked={isBookmarked(selectedJob.id)}
          onToggleBookmark={toggleBookmark}
          onBack={handleCloseJob}
        />
        <BottomNav
          activeTab={activeTab}
          onTabChange={(tab) => {
            setSelectedJob(null);
            setActiveTab(tab);
          }}
          savedCount={savedJobs.length}
        />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-20 flex flex-col">
      <Header
        searchQuery={searchQuery}
        onSearchChange={(val) => {
          setSearchQuery(val);
          if (activeTab !== 'home') setActiveTab('home');
        }}
        isSearchOpen={isSearchOpen}
        onToggleSearch={() => setIsSearchOpen((prev) => !prev)}
        onRefresh={() => loadFeed(true)}
        isRefreshing={refreshing}
        onBrandClick={() => {
          setActiveTab('home');
          setSelectedCategory('All');
          setSearchQuery('');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      <OfflineBanner />

      {activeTab === 'home' && (
        <>
          <CategoryTabs
            selectedCategory={selectedCategory}
            onSelectCategory={(cat) => {
              setSelectedCategory(cat);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />

          <main className="max-w-6xl w-full mx-auto px-3 sm:px-6 py-4 sm:py-6 flex-1">
            {error && posts.length === 0 && (
              <div className="bg-white rounded-2xl border border-red-200 p-6 text-center max-w-md mx-auto my-8 shadow-xs">
                <AlertCircle className="w-10 h-10 text-red-600 mx-auto mb-3" />
                <h2 className="font-display text-base font-bold text-slate-900">
                  Could not load latest jobs
                </h2>
                <p className="text-sm text-slate-600 mt-1 mb-5">{error}</p>
                <button
                  type="button"
                  onClick={() => loadFeed(true)}
                  className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#1E3A8A] hover:bg-blue-900 text-white text-sm font-semibold inline-flex items-center gap-2 transition"
                >
                  <RefreshCw className="w-4 h-4" />
                  Try Again
                </button>
              </div>
            )}

            {error && posts.length > 0 && (
              <div className="mb-4 rounded-xl bg-amber-50 border border-amber-200 px-4 py-2.5 flex items-center justify-between gap-3 text-xs text-amber-900">
                <span>Showing cached notifications. Could not reach live feed.</span>
                <button
                  type="button"
                  onClick={() => loadFeed(true)}
                  className="font-semibold text-[#1E3A8A] underline shrink-0"
                >
                  Retry
                </button>
              </div>
            )}

            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {Array.from({ length: 6 }).map((_, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-2xl border border-slate-200 overflow-hidden animate-pulse"
                  >
                    <div className="aspect-[16/9] bg-slate-200" />
                    <div className="p-4 space-y-3">
                      <div className="flex justify-between">
                        <div className="h-5 w-24 bg-slate-200 rounded" />
                        <div className="h-4 w-20 bg-slate-200 rounded" />
                      </div>
                      <div className="h-5 w-full bg-slate-200 rounded" />
                      <div className="h-5 w-3/4 bg-slate-200 rounded" />
                      <div className="h-11 w-full bg-slate-200 rounded-xl mt-2" />
                    </div>
                  </div>
                ))}
              </div>
            ) : filteredPosts.length > 0 ? (
              <>
                <div className="flex items-center justify-between gap-2 mb-3.5">
                  <h1 className="font-display text-sm sm:text-base font-bold text-slate-900">
                    {selectedCategory === 'All'
                      ? 'Latest Job Notifications'
                      : selectedCategory}
                  </h1>
                  <span className="text-xs font-medium text-slate-500 tabular-nums">
                    {filteredPosts.length}{' '}
                    {filteredPosts.length === 1 ? 'post' : 'posts'}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredPosts.map((job) => (
                    <JobCard
                      key={job.id}
                      job={job}
                      isBookmarked={isBookmarked(job.id)}
                      onToggleBookmark={toggleBookmark}
                      onSelectJob={handleOpenJob}
                    />
                  ))}
                </div>
              </>
            ) : (
              !error && (
                <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center max-w-md mx-auto my-8">
                  <SearchX className="w-10 h-10 text-slate-400 mx-auto mb-3" />
                  <h2 className="font-display text-base font-bold text-slate-900">
                    No matching job posts found
                  </h2>
                  <p className="text-sm text-slate-600 mt-1 mb-5">
                    {searchQuery
                      ? `No results matched "${searchQuery}". Try another keyword or clear your search.`
                      : `No recent posts found under "${selectedCategory}" right now.`}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedCategory('All');
                    }}
                    className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#F97316] hover:bg-orange-600 text-white text-sm font-semibold transition"
                  >
                    Show All Jobs
                  </button>
                </div>
              )
            )}
          </main>
        </>
      )}

      {activeTab === 'saved' && (
        <main className="flex-1">
          <SavedJobsView
            savedJobs={savedJobs}
            onToggleBookmark={toggleBookmark}
            onClearAll={clearBookmarks}
            onSelectJob={handleOpenJob}
            onBrowseJobs={() => setActiveTab('home')}
          />
        </main>
      )}

      {activeTab === 'categories' && (
        <main className="flex-1">
          <CategoriesView
            posts={posts}
            selectableCategories={selectableCategories}
            isSubscribed={isSubscribed}
            onToggleAlert={toggleCategoryAlert}
            onOpenCategory={(cat) => {
              setSelectedCategory(cat);
              setActiveTab('home');
            }}
          />
        </main>
      )}

      {activeTab === 'menu' && (
        <main className="flex-1">
          <MenuView />
        </main>
      )}

      <BottomNav
        activeTab={activeTab}
        onTabChange={setActiveTab}
        savedCount={savedJobs.length}
      />
    </div>
  );
}
