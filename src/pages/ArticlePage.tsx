import { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Calendar,
  Clock,
  Bookmark,
  Share2,
  Check,
  ArrowLeft,
  Tag,
  Newspaper,
} from 'lucide-react';
import type { Language } from '../types';
import { useArticles } from '../hooks/useArticles';
import { useBookmarks } from '../hooks/useBookmarks';
import { RelatedArticles } from '../components/article/RelatedArticles';
import { EmptyState } from '../components/common/EmptyState';
import { formatDate } from '../utils/helpers';

interface ArticlePageProps {
  language: Language;
}

export function ArticlePage({ language: _language }: ArticlePageProps) {
  const { slug } = useParams<{ slug: string }>();
  const { articles, getArticleBySlug } = useArticles();
  const { isBookmarked, toggleBookmark } = useBookmarks();
  const [copied, setCopied] = useState(false);

  const article = useMemo(() => {
    return slug ? getArticleBySlug(slug) : undefined;
  }, [slug, getArticleBySlug]);

  const bookmarked = article ? isBookmarked(article.id) : false;

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  if (!article) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <EmptyState
          icon={<Newspaper className="w-12 h-12 text-[#8B1E2D]" />}
          title="Story Not Found"
          description="The article you are looking for may have been archived, unpublished, or the URL might be incorrect."
          actionLabel="Return to Homepage"
          onAction={() => (window.location.href = '/')}
        />
      </div>
    );
  }

  // Related articles from same category
  const relatedArticles = articles.filter(
    (a) => a.category === article.category && a.id !== article.id,
  );

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      {/* Back button */}
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#666666] dark:text-[#999999] hover:text-[#8B1E2D] dark:hover:text-[#E5485E] transition-colors mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Headlines
      </Link>

      {/* Category Badge */}
      <div className="mb-4">
        <Link
          to={`/category/${article.category}`}
          className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white bg-[#8B1E2D] rounded hover:bg-[#A0283D] transition-colors"
        >
          {article.category}
        </Link>
      </div>

      {/* Headline */}
      <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#1F1F1F] dark:text-[#F5F5F5] leading-tight mb-4">
        {article.title}
      </h1>

      {/* Excerpt / Deck */}
      <p className="text-lg md:text-xl text-[#3A3A3A] dark:text-[#C5C5C5] font-serif italic leading-relaxed mb-6 border-l-2 border-[#8B1E2D] pl-4">
        {article.excerpt}
      </p>

      {/* Byline & Meta Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 py-4 border-y border-[#E5E2DA] dark:border-[#2D2D2D] mb-8">
        {/* Author info */}
        <div className="flex items-center gap-3">
          <img
            src={article.authorAvatar}
            alt={article.author}
            className="w-11 h-11 rounded-full object-cover border border-[#E5E2DA] dark:border-[#2D2D2D]"
          />
          <div>
            <p className="text-sm font-semibold text-[#1F1F1F] dark:text-[#F5F5F5]">
              By {article.author}
            </p>
            <div className="flex items-center gap-3 text-xs text-[#666666] dark:text-[#999999] mt-0.5">
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                {formatDate(article.publishedAt)}
              </span>
              <span>&bull;</span>
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {article.readingTime} min read
              </span>
            </div>
          </div>
        </div>

        {/* Action buttons (Bookmark & Share) */}
        <div className="flex items-center gap-2">
          {/* Bookmark */}
          <button
            onClick={() => toggleBookmark(article.id)}
            title={bookmarked ? 'Remove bookmark' : 'Bookmark story'}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-medium border transition-colors ${
              bookmarked
                ? 'bg-[#8B1E2D] text-white border-[#8B1E2D]'
                : 'border-[#E5E2DA] dark:border-[#2D2D2D] text-[#1F1F1F] dark:text-[#F5F5F5] hover:border-[#8B1E2D]'
            }`}
          >
            <Bookmark className={`w-4 h-4 ${bookmarked ? 'fill-current' : ''}`} />
            <span>{bookmarked ? 'Saved' : 'Bookmark'}</span>
          </button>

          {/* Share */}
          <button
            onClick={handleShare}
            title="Share story"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-medium border border-[#E5E2DA] dark:border-[#2D2D2D] text-[#1F1F1F] dark:text-[#F5F5F5] hover:border-[#8B1E2D] transition-colors"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Share2 className="w-4 h-4" />}
            <span>{copied ? 'Link Copied!' : 'Share'}</span>
          </button>
        </div>
      </div>

      {/* Featured Lead Image */}
      <div className="relative mb-10 overflow-hidden rounded-lg bg-black/5 dark:bg-white/5">
        <img
          src={article.imageUrl}
          alt={article.title}
          className="w-full h-auto max-h-[520px] object-cover"
        />
        <div className="p-2 text-right">
          <span className="text-[11px] text-[#777777] dark:text-[#999999] italic">
            Editorial Photo Archive &bull; PressPulse Dispatch
          </span>
        </div>
      </div>

      {/* Story Content */}
      <div className="prose dark:prose-invert max-w-none text-[#2D2D2D] dark:text-[#D5D5D5] leading-relaxed text-base md:text-lg font-sans space-y-6">
        {article.content.split('\n\n').map((paragraph, idx) => (
          <p key={idx} className="first-letter:text-4xl first-letter:font-serif first-letter:font-bold first-letter:mr-1 first-letter:float-left first-letter:text-[#8B1E2D] dark:first-letter:text-[#E5485E]">
            {paragraph}
          </p>
        ))}
      </div>

      {/* Tags section */}
      {article.tags.length > 0 && (
        <div className="mt-10 pt-6 border-t border-[#E5E2DA] dark:border-[#2D2D2D] flex flex-wrap items-center gap-2">
          <span className="flex items-center gap-1 text-xs font-semibold text-[#666666] dark:text-[#999999] uppercase tracking-wider mr-2">
            <Tag className="w-3.5 h-3.5" />
            Filed Under:
          </span>
          {article.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs px-2.5 py-1 rounded bg-[#EFECE4] dark:bg-[#1C1C1C] border border-[#E5E2DA] dark:border-[#2D2D2D] text-[#1F1F1F] dark:text-[#F5F5F5]"
            >
              #{tag}
            </span>
          ))}
        </div>
      )}

      {/* Demonstration Notice */}
      <div className="mt-8 p-4 rounded bg-[#FAF8F3] dark:bg-[#181818] border border-[#E5E2DA] dark:border-[#2D2D2D] text-xs text-[#666666] dark:text-[#999999]">
        <strong className="text-[#8B1E2D] dark:text-[#E5485E]">Demonstration Notice:</strong> This article is part of the PressPulse editorial portfolio demonstration. All reporting and names represent showcase journalistic content.
      </div>

      {/* Related Stories */}
      <RelatedArticles articles={relatedArticles} currentArticleId={article.id} />
    </article>
  );
}
