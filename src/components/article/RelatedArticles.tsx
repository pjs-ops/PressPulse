import type { Article } from '../../types';
import { ArticleCard } from '../common/ArticleCard';

interface RelatedArticlesProps {
  articles: Article[];
  currentArticleId: string;
}

export function RelatedArticles({ articles, currentArticleId }: RelatedArticlesProps) {
  const filtered = articles
    .filter((a) => a.id !== currentArticleId && a.status === 'published')
    .slice(0, 3);

  if (filtered.length === 0) {
    return null;
  }

  return (
    <section className="mt-12 pt-8 border-t border-[#E5E2DA] dark:border-[#2D2D2D]">
      <div className="mb-6">
        <h3 className="font-serif text-2xl font-bold text-[#1F1F1F] dark:text-[#F5F5F5]">
          Related Coverage
        </h3>
        <div className="mt-2 w-12 h-0.5 bg-[#8B1E2D]" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filtered.map((article) => (
          <ArticleCard key={article.id} article={article} variant="compact" />
        ))}
      </div>
    </section>
  );
}
