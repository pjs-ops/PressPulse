import { Link } from 'react-router-dom';
import { TrendingUp } from 'lucide-react';
import type { Article } from '../../types';

interface TrendingArticlesProps {
  articles: Article[];
}

const CATEGORY_LABELS: Record<string, string> = {
  politics: 'Politics',
  technology: 'Technology',
  business: 'Business',
  entertainment: 'Entertainment',
  sports: 'Sports',
  maharashtra: 'Maharashtra',
};

export function TrendingArticles({ articles }: TrendingArticlesProps) {
  const displayArticles = articles.slice(0, 5);

  return (
    <section className="w-full">
      {/* Section Header */}
      <div className="flex items-center gap-2 mb-6">
        <TrendingUp className="w-5 h-5 text-[#8B1E2D] dark:text-[#E5485E]" />
        <h2 className="font-serif text-xl md:text-2xl font-bold text-[#1F1F1F] dark:text-[#F5F5F5]">
          Trending Now
        </h2>
      </div>

      {/* Trending List */}
      <div className="space-y-4">
        {displayArticles.map((article, index) => (
          <Link
            key={article.id}
            to={`/article/${article.slug}`}
            className="group flex items-start gap-3.5 py-3.5 border-b border-[#E5E2DA] dark:border-[#2D2D2D] last:border-b-0 transition-colors duration-200"
          >
            {/* Number Badge */}
            <span className="flex-shrink-0 font-serif text-2xl md:text-3xl font-bold text-[#8B1E2D]/40 dark:text-[#E5485E]/50 leading-none pt-0.5 w-7 text-right">
              {String(index + 1).padStart(2, '0')}
            </span>

            {/* Thumbnail */}
            <div className="flex-shrink-0 w-16 h-16 rounded overflow-hidden">
              <img
                src={article.imageUrl}
                alt={article.title}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-[#8B1E2D] dark:text-[#E5485E]">
                {CATEGORY_LABELS[article.category] ?? article.category}
              </span>
              <h3 className="font-serif text-sm font-bold text-[#1F1F1F] dark:text-[#F5F5F5] leading-snug line-clamp-2 mt-0.5 group-hover:text-[#8B1E2D] dark:group-hover:text-[#E5485E] transition-colors duration-200">
                {article.title}
              </h3>
              <p className="text-xs text-[#777777] dark:text-[#999999] mt-1">
                {article.readingTime} min read
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
