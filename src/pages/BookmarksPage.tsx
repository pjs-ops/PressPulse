import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, ArrowRight } from 'lucide-react';
import type { Language } from '../types';
import { useArticles } from '../hooks/useArticles';
import { useBookmarks } from '../hooks/useBookmarks';
import { ArticleCard } from '../components/common/ArticleCard';
import { EmptyState } from '../components/common/EmptyState';

interface BookmarksPageProps {
  language: Language;
}

export function BookmarksPage({ language: _language }: BookmarksPageProps) {
  const { articles } = useArticles();
  const { bookmarks, isBookmarked, toggleBookmark } = useBookmarks();

  const bookmarkedArticles = useMemo(() => {
    return articles.filter((a) => bookmarks.includes(a.id));
  }, [articles, bookmarks]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      {/* Header */}
      <div className="mb-10 pb-6 border-b border-[#E5E2DA] dark:border-[#2D2D2D]">
        <div className="flex items-center gap-2 mb-2">
          <Bookmark className="w-6 h-6 text-[#8B1E2D] fill-current" />
          <h1 className="font-serif text-3xl md:text-4xl font-bold text-[#1F1F1F] dark:text-[#F5F5F5]">
            Reading Library & Bookmarks
          </h1>
        </div>
        <div className="w-16 h-0.5 bg-[#8B1E2D]" />
        <p className="mt-3 text-sm text-[#555555] dark:text-[#A5A5A5] max-w-2xl leading-relaxed">
          Your saved stories, investigations, and analytical reports saved for later reading. All bookmarks persist in your local browser storage.
        </p>
      </div>

      {/* Grid or Empty */}
      {bookmarkedArticles.length === 0 ? (
        <EmptyState
          icon={<Bookmark className="w-12 h-12 text-[#8B1E2D]" />}
          title="No Bookmarks Saved Yet"
          description="Click the bookmark icon on any article card or story detail page to save it to your personal reading library."
          actionLabel="Explore Latest News"
          onAction={() => (window.location.href = '/')}
        />
      ) : (
        <div className="space-y-6">
          <div className="flex items-center justify-between text-xs text-[#666666] dark:text-[#999999]">
            <span>
              You have <strong>{bookmarkedArticles.length}</strong> saved{' '}
              {bookmarkedArticles.length === 1 ? 'article' : 'articles'}
            </span>
            <Link
              to="/"
              className="inline-flex items-center gap-1 text-[#8B1E2D] dark:text-[#E5485E] hover:underline font-medium"
            >
              Browse more news
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {bookmarkedArticles.map((article) => (
              <ArticleCard
                key={article.id}
                article={article}
                onBookmarkToggle={toggleBookmark}
                isBookmarked={isBookmarked(article.id)}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
