import { useCallback, useEffect, useState } from 'react';
import { CATEGORY_TABS, type CategoryTab } from '../types/job';

const ALERTS_STORAGE_KEY = 'oaj_category_alerts_v1';

const DEFAULT_SUBSCRIBED: CategoryTab[] = [
  'Assam Govt Jobs',
  'Central Govt Jobs',
  'Bank & SSC Jobs',
];

export function useCategoryAlerts() {
  const [subscribedCategories, setSubscribedCategories] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(ALERTS_STORAGE_KEY);
      if (!raw) return DEFAULT_SUBSCRIBED;
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : DEFAULT_SUBSCRIBED;
    } catch {
      return DEFAULT_SUBSCRIBED;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(ALERTS_STORAGE_KEY, JSON.stringify(subscribedCategories));
    } catch {
      // Ignore storage errors
    }
  }, [subscribedCategories]);

  const toggleCategoryAlert = useCallback((category: string) => {
    if (category === 'All') return;
    setSubscribedCategories((prev) =>
      prev.includes(category) ? prev.filter((c) => c !== category) : [...prev, category]
    );
  }, []);

  const isSubscribed = useCallback(
    (category: string) => subscribedCategories.includes(category),
    [subscribedCategories]
  );

  const selectableCategories = CATEGORY_TABS.filter((c) => c !== 'All');

  return {
    subscribedCategories,
    selectableCategories,
    toggleCategoryAlert,
    isSubscribed,
  };
}
