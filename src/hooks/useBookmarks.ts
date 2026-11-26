import { useState, useCallback } from 'react';
import type { Article } from '../types';
import { getBookmarks, saveBookmarks } from '../utils/storage';

export function useBookmarks() {
  const [bookmarks, setBookmarks] = useState<string[]>(() => getBookmarks());

  const toggleBookmark = useCallback((id: string) => {
    setBookmarks((prev) => {
      const next = prev.includes(id) ? prev.filter((b) => b !== id) : [...prev, id];
      saveBookmarks(next);
      return next;
    });
  }, []);

  const isBookmarked = useCallback(
    (id: string): boolean => bookmarks.includes(id),
    [bookmarks],
  );

  const getBookmarkedArticles = useCallback(
    (articles: Article[]): Article[] => articles.filter((a) => bookmarks.includes(a.id)),
    [bookmarks],
  );

  return {
    bookmarks,
    toggleBookmark,
    isBookmarked,
    getBookmarkedArticles,
  };
}
