import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Filter, Newspaper } from 'lucide-react';
import type { Language } from '../types';
import { useArticles } from '../hooks/useArticles';
import { useBookmarks } from '../hooks/useBookmarks';
import { ArticleCard } from '../components/common/ArticleCard';
import { EmptyState } from '../components/common/EmptyState';

interface SearchPageProps {
  language: Language;
}

const CATEGORIES = [
  { value: 'all', label: 'All Desks' },
  { value: 'politics', label: 'Politics' },
  { value: 'technology', label: 'Technology' },
  { value: 'business', label: 'Business' },
  { value: 'entertainment', label: 'Entertainment' },
  { value: 'sports', label: 'Sports' },
  { value: 'maharashtra', label: 'Maharashtra' },
];

export function SearchPage({ language: _language }: SearchPageProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const queryParam = searchParams.get('q') || '';
  const [searchTerm, setSearchTerm] = useState(queryParam);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const { searchArticles } = useArticles();
  const { isBookmarked, toggleBookmark } = useBookmarks();

  useEffect(() => {
    setSearchTerm(queryParam);
  }, [queryParam]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchParams(searchTerm.trim() ? { q: searchTerm.trim() } : {});
  };

  const results = useMemo(() => {
    const raw = searchArticles(searchTerm);
    if (selectedCategory === 'all') return raw;
    return raw.filter((a) => a.category === selectedCategory);
  }, [searchArticles, searchTerm, selectedCategory]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      {/* Search Header */}
      <div className="max-w-3xl mx-auto text-center mb-10">
        <h1 className="font-serif text-3xl md:text-4xl font-bold text-[#1F1F1F] dark:text-[#F5F5F5] mb-3">
          Search PressPulse Dispatch
        </h1>
        <p className="text-sm text-[#666666] dark:text-[#999999]">
          Search articles across all editorial categories, investigative reports, authors, and keywords.
        </p>

        {/* Search Bar Form */}
        <form onSubmit={handleSearchSubmit} className="mt-6 flex items-center gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#777777] dark:text-[#999999]" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Enter search keywords, topic, or author..."
              className="w-full pl-10 pr-4 py-3 bg-white dark:bg-[#1C1C1C] border border-[#E5E2DA] dark:border-[#2D2D2D] rounded text-sm text-[#1F1F1F] dark:text-[#F5F5F5] placeholder-[#888888] shadow-xs focus:outline-none focus:border-[#8B1E2D]"
            />
          </div>
          <button
            type="submit"
            className="px-6 py-3 bg-[#8B1E2D] text-white text-sm font-semibold rounded hover:bg-[#A0283D] transition-colors shadow-xs"
          >
            Search
          </button>
        </form>

        {/* Category Pill Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mt-4">
          <div className="flex items-center gap-1 text-xs text-[#777777] dark:text-[#999999] mr-1">
            <Filter className="w-3.5 h-3.5" />
            <span>Desk:</span>
          </div>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setSelectedCategory(cat.value)}
              className={`px-3 py-1 rounded text-xs font-medium transition-colors ${
                selectedCategory === cat.value
                  ? 'bg-[#8B1E2D] text-white'
                  : 'bg-[#EFECE4] dark:bg-[#1C1C1C] text-[#555555] dark:text-[#AAAAAA] hover:text-[#1F1F1F] dark:hover:text-[#F5F5F5]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Results Count */}
      <div className="mb-6 pb-2 border-b border-[#E5E2DA] dark:border-[#2D2D2D] flex items-center justify-between text-xs text-[#666666] dark:text-[#999999]">
        <span>
          Showing <strong>{results.length}</strong> {results.length === 1 ? 'story' : 'stories'}{' '}
          {searchTerm ? `for "${searchTerm}"` : ''}
        </span>
        {selectedCategory !== 'all' && (
          <span className="capitalize">Desk: {selectedCategory}</span>
        )}
      </div>

      {/* Results Grid */}
      {results.length === 0 ? (
        <EmptyState
          icon={<Newspaper className="w-12 h-12 text-[#8B1E2D]" />}
          title="No Results Found"
          description={
            searchTerm
              ? `We couldn't find any articles matching "${searchTerm}". Try checking for spelling errors or trying broader keywords.`
              : 'Enter a search term above to begin exploring stories across all news desks.'
          }
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {results.map((article) => (
            <ArticleCard
              key={article.id}
              article={article}
              onBookmarkToggle={toggleBookmark}
              isBookmarked={isBookmarked(article.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
