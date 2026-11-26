import { Link } from 'react-router-dom';
import { Clock, Calendar } from 'lucide-react';
import type { Article } from '../../types';

interface LatestNewsGridProps {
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

function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function LatestNewsGrid({ articles }: LatestNewsGridProps) {
  const displayArticles = articles.slice(0, 6);

  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
      {/* Section Header */}
      <div className="mb-8">
        <h2 className="font-serif text-2xl md:text-3xl font-bold text-[#1F1F1F] dark:text-[#F5F5F5]">
          Latest News
        </h2>
        <div className="mt-2 w-16 h-0.5 bg-[#8B1E2D]" />
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {displayArticles.map((article) => (
          <Link
            key={article.id}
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
              {/* Category Badge */}
              <span className="absolute top-3 left-3 px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wider text-white bg-[#8B1E2D] rounded">
                {CATEGORY_LABELS[article.category] ?? article.category}
              </span>
            </div>

            {/* Content */}
            <div className="p-5">
              <h3 className="font-serif text-lg font-bold text-[#1F1F1F] dark:text-[#F5F5F5] leading-snug line-clamp-2 mb-2 group-hover:text-[#8B1E2D] dark:group-hover:text-[#E5485E] transition-colors duration-200">
                {article.title}
              </h3>

              <p className="text-sm text-[#555555] dark:text-[#A5A5A5] leading-relaxed line-clamp-3 mb-4">
                {article.excerpt}
              </p>

              {/* Meta */}
              <div className="flex items-center gap-3">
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
        ))}
      </div>
    </section>
  );
}
