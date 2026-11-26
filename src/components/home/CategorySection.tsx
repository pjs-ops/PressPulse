import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { Article } from '../../types';

interface CategorySectionProps {
  category: string;
  categoryLabel: string;
  articles: Article[];
}

function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });
}

export function CategorySection({ category, categoryLabel, articles }: CategorySectionProps) {
  const displayArticles = articles.slice(0, 4);

  if (displayArticles.length === 0) {
    return null;
  }

  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-12">
      {/* Section Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="font-serif text-xl md:text-2xl font-bold text-[#1F1F1F] dark:text-[#F5F5F5]">
            {categoryLabel}
          </h2>
          <div className="mt-1.5 w-12 h-0.5 bg-[#8B1E2D]" />
        </div>
        <Link
          to={`/category/${category}`}
          className="flex items-center gap-1.5 text-sm font-medium text-[#8B1E2D] dark:text-[#E5485E] hover:text-[#A0283D] dark:hover:text-[#FF6B81] transition-colors duration-200"
        >
          View All
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Horizontal Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {displayArticles.map((article) => (
          <Link
            key={article.id}
            to={`/article/${article.slug}`}
            className="group block bg-white dark:bg-[#1C1C1C] border border-[#E5E2DA] dark:border-[#2D2D2D] rounded overflow-hidden transition-all duration-300 hover:shadow-md hover:border-[#8B1E2D]/40"
          >
            {/* Image */}
            <div className="relative overflow-hidden aspect-[16/10]">
              <img
                src={article.imageUrl}
                alt={article.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            {/* Content */}
            <div className="p-4">
              <h3 className="font-serif text-sm font-bold text-[#1F1F1F] dark:text-[#F5F5F5] leading-snug line-clamp-2 group-hover:text-[#8B1E2D] dark:group-hover:text-[#E5485E] transition-colors duration-200">
                {article.title}
              </h3>
              <p className="mt-2 text-xs text-[#777777] dark:text-[#999999]">
                {formatDate(article.publishedAt)} &bull; {article.readingTime} min read
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
