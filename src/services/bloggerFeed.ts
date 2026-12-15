import type { BloggerFeedEntry, BloggerFeedResponse, JobPost } from '../types/job';

export const BLOGGER_BASE_URL = 'https://officialassamjobs.blogspot.com';
export const BLOGGER_FEED_URL = `${BLOGGER_BASE_URL}/feeds/posts/default?alt=json-in-script&max-results=25`;
const CACHE_STORAGE_KEY = 'oaj_cached_posts_v1';
const CACHE_TIMESTAMP_KEY = 'oaj_cached_timestamp_v1';

/**
 * Upgrades small Blogger thumbnail URLs (e.g. /s72-c/ or =s72-c) to crisp card size.
 */
function upgradeBloggerThumbnail(url: string): string {
  if (!url) return url;
  return url
    .replace(/\/s\d+(-c)?\//i, '/w640-h360-c/')
    .replace(/=s\d+(-c)?$/i, '=w640-h360-c')
    .replace(/^http:\/\//i, 'https://');
}

/**
 * Extracts the first image URL from HTML content if media$thumbnail is missing.
 */
function extractFirstImageFromHtml(html: string): string | null {
  if (!html) return null;
  const parser = new DOMParser();
  const doc = parser.parseFromString(html, 'text/html');
  const img = doc.querySelector('img[src]');
  const src = img?.getAttribute('src')?.trim();
  if (!src) return null;
  if (src.startsWith('http://')) {
    return src.replace(/^http:\/\//i, 'https://');
  }
  if (src.startsWith('https://')) {
    return src;
  }
  return null;
}

/**
 * Generates a clean plain-text excerpt from HTML body content.
 */
function extractExcerpt(html: string, maxLength = 130): string {
  if (!html) return '';
  const parser = new DOMParser();
  const doc = parser.parseFromString(html, 'text/html');
  const text = (doc.body.textContent || '').replace(/\s+/g, ' ').trim();
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength).trimEnd()}…`;
}

/**
 * Formats ISO date string from Blogger into readable date (e.g., "15 Dec 2026").
 */
export function formatJobDate(isoString?: string): string {
  if (!isoString) return 'Recent';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return 'Recent';
  return new Intl.DateTimeFormat('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(date);
}

/**
 * Sanitizes Blogger HTML content and wraps every <table> in a horizontally
 * scrollable container so mobile layouts never overflow.
 */
export function sanitizeAndFormatPostHtml(rawHtml: string): string {
  if (!rawHtml) return '<p>No job details available.</p>';

  const parser = new DOMParser();
  const doc = parser.parseFromString(rawHtml, 'text/html');

  // Remove dangerous or noisy tags
  const blockedTags = ['script', 'style', 'iframe', 'object', 'embed', 'form', 'input', 'textarea', 'button'];
  blockedTags.forEach((tag) => {
    doc.querySelectorAll(tag).forEach((el) => el.remove());
  });

  // Strip event handlers, unsafe javascript: URLs, and fixed inline widths that break mobile
  doc.body.querySelectorAll('*').forEach((el) => {
    Array.from(el.attributes).forEach((attr) => {
      const name = attr.name.toLowerCase();
      const val = attr.value.trim();

      if (name.startsWith('on')) {
        el.removeAttribute(attr.name);
        return;
      }

      if ((name === 'href' || name === 'src') && /^javascript:/i.test(val)) {
        el.removeAttribute(attr.name);
        return;
      }

      if (name === 'width' || name === 'height') {
        el.removeAttribute(attr.name);
      }

      if (name === 'style') {
        // Strip fixed pixel widths/heights from Blogger inline styles so tables & blocks stay responsive
        const cleanedStyle = val
          .replace(/(?:^|;)\s*(?:width|min-width|max-width|height|margin-left|margin-right)\s*:[^;]+/gi, '')
          .trim();
        if (cleanedStyle) {
          el.setAttribute('style', cleanedStyle);
        } else {
          el.removeAttribute('style');
        }
      }
    });

    // Safe external link handling & image referrer policy
    if (el.tagName === 'A') {
      const href = el.getAttribute('href');
      if (href && /^https?:\/\//i.test(href)) {
        el.setAttribute('target', '_blank');
        el.setAttribute('rel', 'noopener noreferrer');
      }
    }

    if (el.tagName === 'IMG') {
      el.setAttribute('referrerpolicy', 'no-referrer');
      el.setAttribute('loading', 'lazy');
      const src = el.getAttribute('src');
      if (src && src.startsWith('http://')) {
        el.setAttribute('src', src.replace(/^http:\/\//i, 'https://'));
      }
    }
  });

  // Wrap every top-level or nested table in .table-scroll-wrapper
  doc.body.querySelectorAll('table').forEach((table) => {
    if (table.parentElement?.classList.contains('table-scroll-wrapper')) return;
    const wrapper = doc.createElement('div');
    wrapper.className = 'table-scroll-wrapper';
    table.parentNode?.insertBefore(wrapper, table);
    wrapper.appendChild(table);
  });

  return doc.body.innerHTML;
}

function parseEntry(entry: BloggerFeedEntry, index: number): JobPost {
  const rawHtml = entry.content?.$t || entry.summary?.$t || '';
  const alternateLink =
    entry.link?.find((l) => l.rel === 'alternate')?.href || BLOGGER_BASE_URL;
  const id = entry.id?.$t || alternateLink || `post-${index}`;
  const title = (entry.title?.$t || 'Untitled Job Notification').trim();
  const publishedAt = entry.published?.$t || entry.updated?.$t || new Date().toISOString();
  const updatedAt = entry.updated?.$t || publishedAt;
  const categories = (entry.category || [])
    .map((c) => c.term?.trim())
    .filter((term): term is string => Boolean(term));

  const mediaThumb = entry.media$thumbnail?.url
    ? upgradeBloggerThumbnail(entry.media$thumbnail.url)
    : null;
  const thumbnail = mediaThumb || extractFirstImageFromHtml(rawHtml);

  return {
    id,
    title,
    publishedAt,
    publishedFormatted: formatJobDate(publishedAt),
    updatedAt,
    categories,
    thumbnail,
    contentHtml: sanitizeAndFormatPostHtml(rawHtml),
    excerpt: extractExcerpt(rawHtml),
    link: alternateLink,
  };
}

/**
 * Fetches Blogger posts using JSONP (<script> tag callback) to avoid browser CORS restrictions.
 */
export function fetchBloggerPostsJsonp(categoryLabel?: string): Promise<JobPost[]> {
  return new Promise((resolve, reject) => {
    const callbackName = `__oajJsonpCb_${Date.now()}_${Math.floor(Math.random() * 100000)}`;
    const script = document.createElement('script');
    let settled = false;

    const cleanup = () => {
      if (script.parentNode) {
        script.parentNode.removeChild(script);
      }
      try {
        delete (window as unknown as Record<string, unknown>)[callbackName];
      } catch {
        (window as unknown as Record<string, unknown>)[callbackName] = undefined;
      }
    };

    const timeoutId = window.setTimeout(() => {
      if (settled) return;
      settled = true;
      cleanup();
      reject(new Error('Request timed out while fetching latest Assam job updates.'));
    }, 15000);

    (window as unknown as Record<string, unknown>)[callbackName] = (data: BloggerFeedResponse) => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timeoutId);
      cleanup();

      const entries = data?.feed?.entry || [];
      const posts = entries.map((entry, idx) => parseEntry(entry, idx));

      if (!categoryLabel) {
        try {
          localStorage.setItem(CACHE_STORAGE_KEY, JSON.stringify(posts));
          localStorage.setItem(CACHE_TIMESTAMP_KEY, new Date().toISOString());
        } catch {
          // Ignore quota errors
        }
      }

      resolve(posts);
    };

    const baseFeed = categoryLabel
      ? `${BLOGGER_BASE_URL}/feeds/posts/default/-/${encodeURIComponent(categoryLabel)}?alt=json-in-script&max-results=25`
      : BLOGGER_FEED_URL;

    script.src = `${baseFeed}&callback=${callbackName}&_t=${Date.now()}`;
    script.async = true;

    script.onerror = () => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timeoutId);
      cleanup();
      reject(new Error('Unable to connect to Official Assam Jobs feed. Check your connection and retry.'));
    };

    document.head.appendChild(script);
  });
}

export function getCachedPosts(): { posts: JobPost[]; cachedAt: string | null } {
  try {
    const raw = localStorage.getItem(CACHE_STORAGE_KEY);
    const cachedAt = localStorage.getItem(CACHE_TIMESTAMP_KEY);
    if (!raw) return { posts: [], cachedAt: null };
    const parsed = JSON.parse(raw);
    return {
      posts: Array.isArray(parsed) ? parsed : [],
      cachedAt,
    };
  } catch {
    return { posts: [], cachedAt: null };
  }
}
