export const CATEGORY_TABS = [
  'All',
  'Assam Govt Jobs',
  'Central Govt Jobs',
  'Bank & SSC Jobs',
  'Banking',
  'UPSC',
  'Addmission',
  'Examination',
  'ASSEB',
] as const;

export type CategoryTab = (typeof CATEGORY_TABS)[number];

export type BottomNavTab = 'home' | 'saved' | 'categories' | 'menu';

export interface JobPost {
  id: string;
  title: string;
  publishedAt: string;
  publishedFormatted: string;
  updatedAt: string;
  categories: string[];
  thumbnail: string | null;
  contentHtml: string;
  excerpt: string;
  link: string;
}

export interface BloggerFeedEntry {
  id?: { $t?: string };
  title?: { $t?: string };
  published?: { $t?: string };
  updated?: { $t?: string };
  category?: Array<{ term?: string }>;
  content?: { $t?: string };
  summary?: { $t?: string };
  media$thumbnail?: { url?: string };
  link?: Array<{ rel?: string; href?: string; type?: string }>;
}

export interface BloggerFeedResponse {
  feed?: {
    title?: { $t?: string };
    entry?: BloggerFeedEntry[];
  };
}
