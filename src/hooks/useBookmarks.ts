import { useCallback, useEffect, useState } from 'react';
import type { JobPost } from '../types/job';

const BOOKMARKS_STORAGE_KEY = 'oaj_saved_jobs_v1';

export function useBookmarks() {
  const [savedJobs, setSavedJobs] = useState<JobPost[]>(() => {
    try {
      const raw = localStorage.getItem(BOOKMARKS_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(BOOKMARKS_STORAGE_KEY, JSON.stringify(savedJobs));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedJobs]);

  const isBookmarked = useCallback(
    (jobId: string) => savedJobs.some((item) => item.id === jobId),
    [savedJobs]
  );

  const toggleBookmark = useCallback((job: JobPost) => {
    setSavedJobs((prev) => {
      const exists = prev.some((item) => item.id === job.id);
      if (exists) {
        return prev.filter((item) => item.id !== job.id);
      }
      return [job, ...prev];
    });
  }, []);

  const clearBookmarks = useCallback(() => {
    setSavedJobs([]);
  }, []);

  return {
    savedJobs,
    isBookmarked,
    toggleBookmark,
    clearBookmarks,
  };
}
