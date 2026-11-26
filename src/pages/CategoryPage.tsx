import { useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import type { Category, Language } from '../types';
import { useArticles } from '../hooks/useArticles';
import { useBookmarks } from '../hooks/useBookmarks';
import { ArticleCard } from '../components/common/ArticleCard';
import { EmptyState } from '../components/common/EmptyState';
import { Newspaper, ChevronRight } from 'lucide-react';

interface CategoryPageProps {
  language: Language;
}

const CATEGORY_TITLES: Record<string, { en: string; mr: string; desc: string }> = {
  politics: {
    en: 'Politics & Public Governance',
    mr: 'राजकारण आणि सार्वजनिक प्रशासन',
    desc: 'Parliamentary coverage, constitutional jurisprudence, state legislative updates, and policy analysis.',
  },
  technology: {
    en: 'Technology & Computing',
    mr: 'तंत्रज्ञान आणि नवकल्पना',
    desc: 'Quantum computing breakthroughs, artificial intelligence architectures, clean energy innovation, and deeptech.',
  },
  business: {
    en: 'Business, Markets & Economy',
    mr: 'उद्योग, बाजार आणि अर्थव्यवस्था',
    desc: 'Monetary policy developments, bilateral financial settlements, venture investments, and enterprise reporting.',
  },
  entertainment: {
    en: 'Culture, Cinema & Arts',
    mr: 'संस्कृती, चित्रपट आणि कला',
    desc: 'International film laureates, restored heritage audio archives, and regional cinematic movements.',
  },
  sports: {
    en: 'Sports & Global Competitions',
    mr: 'क्रीडा आणि जागतिक स्पर्धा',
    desc: 'World cricket championships, Olympic training academies, youth tournaments, and grandmaster triumphs.',
  },
  maharashtra: {
    en: 'Maharashtra State & Region',
    mr: 'महाराष्ट्र राज्य आणि विभाग',
    desc: 'Infrastructure corridors, agricultural trade records, historical fortification heritage, and regional governance.',
  },
};

export function CategoryPage({ language }: CategoryPageProps) {
  const { category } = useParams<{ category: string }>();
  const { articles } = useArticles();
  const { isBookmarked, toggleBookmark } = useBookmarks();

  const currentCategory = (category?.toLowerCase() || 'politics') as Category;
  const meta = CATEGORY_TITLES[currentCategory] || {
    en: currentCategory.toUpperCase(),
    mr: currentCategory,
    desc: 'Curated editorial coverage from the PressPulse newsroom.',
  };

  const filteredArticles = useMemo(() => {
    return articles.filter(
      (a) =>
        a.category === currentCategory &&
        a.status === 'published' &&
        (a.language === language || currentCategory === 'maharashtra'),
    );
  }, [articles, currentCategory, language]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1.5 text-xs text-[#777777] dark:text-[#999999] mb-6">
        <Link to="/" className="hover:text-[#8B1E2D] dark:hover:text-[#E5485E] transition-colors">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="capitalize font-medium text-[#1F1F1F] dark:text-[#F5F5F5]">
          {currentCategory}
        </span>
      </nav>

      {/* Header */}
      <div className="mb-10 pb-6 border-b border-[#E5E2DA] dark:border-[#2D2D2D]">
        <h1 className="font-serif text-3xl md:text-4xl font-bold text-[#1F1F1F] dark:text-[#F5F5F5]">
          {language === 'mr' ? meta.mr : meta.en}
        </h1>
        <div className="mt-2 w-16 h-0.5 bg-[#8B1E2D]" />
        <p className="mt-3 text-sm text-[#555555] dark:text-[#A5A5A5] max-w-2xl leading-relaxed">
          {meta.desc}
        </p>
      </div>

      {/* Articles Grid */}
      {filteredArticles.length === 0 ? (
        <EmptyState
          icon={<Newspaper className="w-12 h-12 text-[#8B1E2D]" />}
          title={`No Stories in ${meta.en}`}
          description="There are currently no published articles filed under this news desk for the selected language."
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredArticles.map((article) => (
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
