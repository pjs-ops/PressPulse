import { Link } from 'react-router-dom';
import { Clock, Calendar, Bookmark } from 'lucide-react';
import type { Article } from '../../types';

interface ArticleCardProps {
  article: Article;
  variant?: 'default' | 'compact' | 'horizontal';
  showExcerpt?: boolean;
  onBookmarkToggle?: (id: string) => void;
  isBookmarked?: boolean;
}

const CATEGORY_LABELS: Record<string, string> = {
  politics: 'Politics',
  technology: 'Technology',
  business: 'Business',
  entertainment: 'Entertainment',
  sports: 'Sports',
  maharashtra: 'Maharashtra',
};

function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function ArticleCard({
  article,
  variant = 'default',
  showExcerpt = true,
  onBookmarkToggle,
  isBookmarked = false,
}: ArticleCardProps) {
  function handleBookmarkClick(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    onBookmarkToggle?.(article.id);
  }

  if (variant === 'horizontal') {
    return (
      <Link
        to={`/article/${article.slug}`}
        className="group flex gap-4 bg-white dark:bg-[#1C1C1C] border border-[#E5E2DA] dark:border-[#2D2D2D] rounded overflow-hidden transition-all duration-300 hover:shadow-md hover:border-[#8B1E2D]/40"
      >
        {/* Image */}
        <div className="relative flex-shrink-0 w-32 sm:w-40 md:w-48 overflow-hidden">
          <img
            src={article.imageUrl}
            alt={article.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>

        {/* Content */}
        <div className="flex-1 py-3 pr-4 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-[#8B1E2D] dark:text-[#E5485E]">
                {CATEGORY_LABELS[article.category] ?? article.category}
              </span>
              <h3 className="font-serif text-sm md:text-base font-bold text-[#1F1F1F] dark:text-[#F5F5F5] leading-snug line-clamp-2 mt-0.5 group-hover:text-[#8B1E2D] dark:group-hover:text-[#E5485E] transition-colors duration-200">
                {article.title}
              </h3>
            </div>
            {onBookmarkToggle && (
              <button
                onClick={handleBookmarkClick}
                className="flex-shrink-0 p-1 mt-0.5 transition-colors duration-200"
                aria-label={isBookmarked ? 'Remove bookmark' : 'Add bookmark'}
              >
                <Bookmark
                  className={`w-4 h-4 ${
                    isBookmarked
                      ? 'fill-[#8B1E2D] text-[#8B1E2D] dark:fill-[#E5485E] dark:text-[#E5485E]'
                      : 'text-[#888888] hover:text-[#8B1E2D] dark:hover:text-[#E5485E]'
                  }`}
                />
              </button>
            )}
          </div>

          {showExcerpt && (
            <p className="text-xs text-[#555555] dark:text-[#A5A5A5] leading-relaxed line-clamp-2 mt-1.5">
              {article.excerpt}
            </p>
          )}

          <div className="flex items-center gap-3 mt-2 text-xs text-[#666666] dark:text-[#999999]">
            <span className="font-medium text-[#1F1F1F] dark:text-[#E5E5E0]">
              {article.author}
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              {formatDate(article.publishedAt)}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {article.readingTime} min
            </span>
          </div>
        </div>
      </Link>
    );
  }

  if (variant === 'compact') {
    return (
      <Link
        to={`/article/${article.slug}`}
        className="group block bg-white dark:bg-[#1C1C1C] border border-[#E5E2DA] dark:border-[#2D2D2D] rounded overflow-hidden transition-all duration-300 hover:shadow-md hover:border-[#8B1E2D]/40"
      >
        {/* Image */}
        <div className="relative overflow-hidden aspect-[16/9]">
          <img
            src={article.imageUrl}
            alt={article.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <span className="absolute top-2 left-2 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white bg-[#8B1E2D] rounded">
            {CATEGORY_LABELS[article.category] ?? article.category}
          </span>
        </div>

        {/* Content */}
        <div className="p-3">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-serif text-sm font-bold text-[#1F1F1F] dark:text-[#F5F5F5] leading-snug line-clamp-2 group-hover:text-[#8B1E2D] dark:group-hover:text-[#E5485E] transition-colors duration-200">
              {article.title}
            </h3>
            {onBookmarkToggle && (
              <button
                onClick={handleBookmarkClick}
                className="flex-shrink-0 p-0.5 transition-colors duration-200"
                aria-label={isBookmarked ? 'Remove bookmark' : 'Add bookmark'}
              >
                <Bookmark
                  className={`w-3.5 h-3.5 ${
                    isBookmarked
                      ? 'fill-[#8B1E2D] text-[#8B1E2D] dark:fill-[#E5485E] dark:text-[#E5485E]'
                      : 'text-[#888888] hover:text-[#8B1E2D] dark:hover:text-[#E5485E]'
                  }`}
                />
              </button>
            )}
          </div>
          <p className="mt-1.5 text-xs text-[#666666] dark:text-[#999999]">
            {formatDate(article.publishedAt)}
          </p>
        </div>
      </Link>
    );
  }

  // Default variant
  return (
    <Link
      to={`/article/${article.slug}`}
      className="group block bg-white dark:bg-[#1C1C1C] border border-[#E5E2DA] dark:border-[#2D2D2D] rounded overflow-hidden transition-all duration-300 hover:shadow-lg hover:border-[#8B1E2D]/40"
    >
      {/* Image */}
      <div className="relative overflow-hidden aspect-[16/10]">
        <img
          src={article.imageUrl}
          alt={article.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute top-3 left-3 px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wider text-white bg-[#8B1E2D] rounded">
          {CATEGORY_LABELS[article.category] ?? article.category}
        </span>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-serif text-lg font-bold text-[#1F1F1F] dark:text-[#F5F5F5] leading-snug line-clamp-2 group-hover:text-[#8B1E2D] dark:group-hover:text-[#E5485E] transition-colors duration-200">
            {article.title}
          </h3>
          {onBookmarkToggle && (
            <button
              onClick={handleBookmarkClick}
              className="flex-shrink-0 p-1 transition-colors duration-200"
              aria-label={isBookmarked ? 'Remove bookmark' : 'Add bookmark'}
            >
              <Bookmark
                className={`w-4 h-4 ${
                  isBookmarked
                    ? 'fill-[#8B1E2D] text-[#8B1E2D] dark:fill-[#E5485E] dark:text-[#E5485E]'
                    : 'text-[#888888] hover:text-[#8B1E2D] dark:hover:text-[#E5485E]'
                }`}
              />
            </button>
          )}
        </div>

        {showExcerpt && (
          <p className="text-sm text-[#555555] dark:text-[#A5A5A5] leading-relaxed line-clamp-3 mt-2">
            {article.excerpt}
          </p>
        )}

        {/* Meta */}
        <div className="flex items-center gap-3 mt-4">
          <img
            src={article.authorAvatar}
            alt={article.author}
            className="w-7 h-7 rounded-full object-cover"
          />
          <div className="flex flex-wrap items-center gap-x-3 text-xs text-[#666666] dark:text-[#999999]">
            <span className="font-medium text-[#1F1F1F] dark:text-[#E5E5E0]">
              {article.author}
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              {formatDate(article.publishedAt)}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {article.readingTime} min
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
