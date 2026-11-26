import { Link } from 'react-router-dom';
import { Clock, Calendar } from 'lucide-react';
import type { Article } from '../../types';

interface HeroSectionProps {
  article: Article;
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
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

export function HeroSection({ article }: HeroSectionProps) {
  return (
    <section className="relative w-full h-[50vh] md:h-[60vh] overflow-hidden rounded-lg group shadow-sm">
      <Link to={`/article/${article.slug}`} className="block h-full">
        {/* Background Image */}
        <img
          src={article.imageUrl}
          alt={article.title}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />

        {/* Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent" />

        {/* Content */}
        <div className="absolute inset-0 flex items-end">
          <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-10 md:pb-14">
            {/* Category Badge */}
            <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white bg-[#8B1E2D] rounded mb-4">
              {CATEGORY_LABELS[article.category] ?? article.category}
            </span>

            {/* Title */}
            <h1 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-3 max-w-3xl">
              {article.title}
            </h1>

            {/* Excerpt */}
            <p className="text-sm sm:text-base text-gray-200 leading-relaxed mb-5 max-w-2xl line-clamp-2">
              {article.excerpt}
            </p>

            {/* Author Info */}
            <div className="flex items-center gap-4">
              <img
                src={article.authorAvatar}
                alt={article.author}
                className="w-10 h-10 rounded-full object-cover border-2 border-white/30"
              />
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-gray-300">
                <span className="font-medium text-white">{article.author}</span>
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  {formatDate(article.publishedAt)}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {article.readingTime} min read
                </span>
              </div>
            </div>

            {/* Read More */}
            <span className="inline-block mt-5 text-sm font-semibold text-white border-b border-white/50 pb-0.5 transition-colors duration-200 hover:border-white">
              Read Complete Story →
            </span>
          </div>
        </div>
      </Link>
    </section>
  );
}
