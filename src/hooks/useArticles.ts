import { useState, useCallback, useMemo } from 'react';
import type { Article, Category } from '../types';
import { getArticles, saveArticles } from '../utils/storage';

export function useArticles() {
  const [articles, setArticles] = useState<Article[]>(() => getArticles());

  const persistAndSet = useCallback((updater: (prev: Article[]) => Article[]) => {
    setArticles((prev) => {
      const next = updater(prev);
      saveArticles(next);
      return next;
    });
  }, []);

  const getArticleBySlug = useCallback(
    (slug: string): Article | undefined => articles.find((a) => a.slug === slug),
    [articles],
  );

  const getArticlesByCategory = useCallback(
    (category: Category): Article[] =>
      articles.filter((a) => a.category === category && a.status === 'published'),
    [articles],
  );

  const getPublishedArticles = useMemo(
    () => articles.filter((a) => a.status === 'published'),
    [articles],
  );

  const getFeaturedArticles = useMemo(
    () => articles.filter((a) => a.featured && a.status === 'published'),
    [articles],
  );

  const getTrendingArticles = useMemo(
    () => articles.filter((a) => a.trending && a.status === 'published'),
    [articles],
  );

  const searchArticles = useCallback(
    (query: string): Article[] => {
      const q = query.toLowerCase().trim();
      if (!q) return articles.filter((a) => a.status === 'published');
      return articles.filter(
        (a) =>
          a.status === 'published' &&
          (a.title.toLowerCase().includes(q) ||
            a.excerpt.toLowerCase().includes(q) ||
            a.category.toLowerCase().includes(q) ||
            a.tags.some((tag) => tag.toLowerCase().includes(q))),
      );
    },
    [articles],
  );

  const addArticle = useCallback(
    (article: Article) => {
      persistAndSet((prev) => [article, ...prev]);
    },
    [persistAndSet],
  );

  const updateArticle = useCallback(
    (updated: Article) => {
      persistAndSet((prev) => prev.map((a) => (a.id === updated.id ? updated : a)));
    },
    [persistAndSet],
  );

  const deleteArticle = useCallback(
    (id: string) => {
      persistAndSet((prev) => prev.filter((a) => a.id !== id));
    },
    [persistAndSet],
  );

  const togglePublish = useCallback(
    (id: string) => {
      persistAndSet((prev) =>
        prev.map((a) =>
          a.id === id
            ? { ...a, status: a.status === 'published' ? ('draft' as const) : ('published' as const) }
            : a,
        ),
      );
    },
    [persistAndSet],
  );

  return {
    articles,
    setArticles,
    getArticleBySlug,
    getArticlesByCategory,
    getPublishedArticles,
    getFeaturedArticles,
    getTrendingArticles,
    searchArticles,
    addArticle,
    updateArticle,
    deleteArticle,
    togglePublish,
  };
}
