import type { Article } from '../types';
import { sampleArticles } from '../data/articles';

const ARTICLES_KEY = 'presspulse_articles_data';
const BOOKMARKS_KEY = 'presspulse_bookmarks_list';

export function getArticles(): Article[] {
  try {
    const raw = localStorage.getItem(ARTICLES_KEY);
    if (!raw) {
      localStorage.setItem(ARTICLES_KEY, JSON.stringify(sampleArticles));
      return sampleArticles;
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      localStorage.setItem(ARTICLES_KEY, JSON.stringify(sampleArticles));
      return sampleArticles;
    }
    return parsed as Article[];
  } catch (err) {
    console.error('Failed to load articles from localStorage:', err);
    return sampleArticles;
  }
}

export function saveArticles(articles: Article[]): void {
  try {
    localStorage.setItem(ARTICLES_KEY, JSON.stringify(articles));
  } catch (err) {
    console.error('Failed to save articles to localStorage:', err);
  }
}

export function getBookmarks(): string[] {
  try {
    const raw = localStorage.getItem(BOOKMARKS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    console.error('Failed to load bookmarks from localStorage:', err);
    return [];
  }
}

export function saveBookmarks(bookmarks: string[]): void {
  try {
    localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(bookmarks));
  } catch (err) {
    console.error('Failed to save bookmarks to localStorage:', err);
  }
}

export function toggleBookmark(articleId: string): boolean {
  const current = getBookmarks();
  const exists = current.includes(articleId);
  const updated = exists ? current.filter((id) => id !== articleId) : [...current, articleId];
  saveBookmarks(updated);
  return !exists;
}

export function isBookmarked(articleId: string): boolean {
  const current = getBookmarks();
  return current.includes(articleId);
}
