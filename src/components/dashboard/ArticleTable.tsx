import { Link } from 'react-router-dom';
import {
  Edit3,
  Trash2,
  Eye,
  EyeOff,
  ExternalLink,
  Search,
  Filter,
  CheckCircle2,
  Clock,
} from 'lucide-react';
import type { Article } from '../../types';
import { formatDate } from '../../utils/helpers';

interface ArticleTableProps {
  articles: Article[];
  onEdit: (article: Article) => void;
  onDelete: (id: string) => void;
  onTogglePublish: (id: string) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  filterCategory: string;
  onFilterCategoryChange: (c: string) => void;
  filterStatus: string;
  onFilterStatusChange: (s: string) => void;
  filterLanguage: string;
  onFilterLanguageChange: (l: string) => void;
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

export function ArticleTable({
  articles,
  onEdit,
  onDelete,
  onTogglePublish,
  searchQuery,
  onSearchChange,
  filterCategory,
  onFilterCategoryChange,
  filterStatus,
  onFilterStatusChange,
  filterLanguage,
  onFilterLanguageChange,
}: ArticleTableProps) {
  function handleDeleteConfirm(id: string, title: string) {
    if (window.confirm(`Are you sure you want to delete "${title}"? This action cannot be undone.`)) {
      onDelete(id);
    }
  }

  return (
    <div className="bg-white dark:bg-[#1C1C1C] border border-[#E5E2DA] dark:border-[#2D2D2D] rounded-lg overflow-hidden shadow-sm">
      {/* Controls Bar */}
      <div className="p-4 border-b border-[#E5E2DA] dark:border-[#2D2D2D] flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#777777] dark:text-[#999999]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search stories by headline, author, or tags..."
            className="w-full pl-9 pr-4 py-2 text-sm bg-[#FAF8F3] dark:bg-[#121212] border border-[#E5E2DA] dark:border-[#2D2D2D] rounded text-[#1F1F1F] dark:text-[#F5F5F5] placeholder-[#888888] focus:outline-none focus:border-[#8B1E2D]"
          />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1.5 text-xs text-[#777777] dark:text-[#999999]">
            <Filter className="w-3.5 h-3.5" />
            <span>Filter:</span>
          </div>

          {/* Category Filter */}
          <select
            value={filterCategory}
            onChange={(e) => onFilterCategoryChange(e.target.value)}
            aria-label="Filter by category"
            className="text-xs bg-[#FAF8F3] dark:bg-[#121212] border border-[#E5E2DA] dark:border-[#2D2D2D] rounded px-2.5 py-1.5 text-[#1F1F1F] dark:text-[#F5F5F5] focus:outline-none focus:border-[#8B1E2D]"
          >
            {CATEGORIES.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </select>

          {/* Status Filter */}
          <select
            value={filterStatus}
            onChange={(e) => onFilterStatusChange(e.target.value)}
            aria-label="Filter by status"
            className="text-xs bg-[#FAF8F3] dark:bg-[#121212] border border-[#E5E2DA] dark:border-[#2D2D2D] rounded px-2.5 py-1.5 text-[#1F1F1F] dark:text-[#F5F5F5] focus:outline-none focus:border-[#8B1E2D]"
          >
            <option value="all">All Status</option>
            <option value="published">Published</option>
            <option value="draft">Draft</option>
          </select>

          {/* Language Filter */}
          <select
            value={filterLanguage}
            onChange={(e) => onFilterLanguageChange(e.target.value)}
            aria-label="Filter by language"
            className="text-xs bg-[#FAF8F3] dark:bg-[#121212] border border-[#E5E2DA] dark:border-[#2D2D2D] rounded px-2.5 py-1.5 text-[#1F1F1F] dark:text-[#F5F5F5] focus:outline-none focus:border-[#8B1E2D]"
          >
            <option value="all">All Languages</option>
            <option value="en">English (EN)</option>
            <option value="mr">Marathi (मरा)</option>
          </select>
        </div>
      </div>

      {/* Desktop Table View */}
      <div className="hidden lg:block overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#FAF8F3] dark:bg-[#161616] border-b border-[#E5E2DA] dark:border-[#2D2D2D] text-xs font-semibold text-[#777777] dark:text-[#AAAAAA] uppercase tracking-wider">
              <th className="py-3 px-4">Story</th>
              <th className="py-3 px-4">Category</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4">Lang</th>
              <th className="py-3 px-4">Date</th>
              <th className="py-3 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5E2DA] dark:divide-[#2D2D2D] text-sm">
            {articles.length === 0 ? (
              <tr>
                <td colSpan={6} className="py-12 text-center text-[#777777] dark:text-[#999999]">
                  No articles found matching the selected criteria.
                </td>
              </tr>
            ) : (
              articles.map((article) => (
                <tr
                  key={article.id}
                  className="hover:bg-[#FAF8F3]/80 dark:hover:bg-[#252525]/60 transition-colors duration-150"
                >
                  {/* Story Title & Thumbnail */}
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={article.imageUrl}
                        alt=""
                        className="w-12 h-12 object-cover rounded flex-shrink-0"
                      />
                      <div className="min-w-0 max-w-sm">
                        <p className="font-serif font-bold text-[#1F1F1F] dark:text-[#F5F5F5] truncate">
                          {article.title}
                        </p>
                        <p className="text-xs text-[#777777] dark:text-[#AAAAAA] truncate mt-0.5">
                          By {article.author} &bull; {article.readingTime} min read
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* Category */}
                  <td className="py-3 px-4 whitespace-nowrap">
                    <span className="capitalize text-xs font-medium px-2 py-0.5 rounded bg-black/5 dark:bg-white/10 text-[#1F1F1F] dark:text-[#F5F5F5]">
                      {article.category}
                    </span>
                  </td>

                  {/* Status */}
                  <td className="py-3 px-4 whitespace-nowrap">
                    {article.status === 'published' ? (
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 px-2 py-0.5 rounded">
                        <CheckCircle2 className="w-3 h-3" />
                        Published
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 px-2 py-0.5 rounded">
                        <Clock className="w-3 h-3" />
                        Draft
                      </span>
                    )}
                  </td>

                  {/* Language */}
                  <td className="py-3 px-4 whitespace-nowrap text-xs font-medium uppercase text-[#777777] dark:text-[#AAAAAA]">
                    {article.language}
                  </td>

                  {/* Date */}
                  <td className="py-3 px-4 whitespace-nowrap text-xs text-[#777777] dark:text-[#AAAAAA]">
                    {formatDate(article.publishedAt)}
                  </td>

                  {/* Actions */}
                  <td className="py-3 px-4 whitespace-nowrap text-right">
                    <div className="inline-flex items-center gap-1">
                      {/* Preview */}
                      <Link
                        to={`/article/${article.slug}`}
                        target="_blank"
                        rel="noreferrer"
                        title="Preview Public Story"
                        className="p-1.5 text-[#777777] dark:text-[#AAAAAA] hover:text-[#1F1F1F] dark:hover:text-[#F5F5F5] hover:bg-black/5 dark:hover:bg-white/5 rounded transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </Link>

                      {/* Toggle Publish */}
                      <button
                        onClick={() => onTogglePublish(article.id)}
                        title={article.status === 'published' ? 'Unpublish story' : 'Publish story'}
                        className="p-1.5 text-[#777777] dark:text-[#AAAAAA] hover:text-[#8B1E2D] dark:hover:text-[#E5485E] hover:bg-black/5 dark:hover:bg-white/5 rounded transition-colors"
                      >
                        {article.status === 'published' ? (
                          <EyeOff className="w-4 h-4" />
                        ) : (
                          <Eye className="w-4 h-4" />
                        )}
                      </button>

                      {/* Edit */}
                      <button
                        onClick={() => onEdit(article)}
                        title="Edit Story"
                        className="p-1.5 text-[#777777] dark:text-[#AAAAAA] hover:text-blue-600 dark:hover:text-blue-400 hover:bg-black/5 dark:hover:bg-white/5 rounded transition-colors"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>

                      {/* Delete */}
                      <button
                        onClick={() => handleDeleteConfirm(article.id, article.title)}
                        title="Delete Story"
                        className="p-1.5 text-[#777777] dark:text-[#AAAAAA] hover:text-red-600 dark:hover:text-red-400 hover:bg-black/5 dark:hover:bg-white/5 rounded transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Mobile Card List View */}
      <div className="lg:hidden divide-y divide-[#E5E2DA] dark:divide-[#2D2D2D]">
        {articles.length === 0 ? (
          <div className="p-8 text-center text-sm text-[#777777] dark:text-[#999999]">
            No articles found matching the selected criteria.
          </div>
        ) : (
          articles.map((article) => (
            <div key={article.id} className="p-4 space-y-3">
              <div className="flex gap-3">
                <img
                  src={article.imageUrl}
                  alt=""
                  className="w-16 h-16 object-cover rounded flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="capitalize text-[10px] font-semibold px-1.5 py-0.5 rounded bg-black/5 dark:bg-white/10">
                      {article.category}
                    </span>
                    <span className="text-[10px] font-bold uppercase text-[#777777] dark:text-[#AAAAAA]">
                      {article.language}
                    </span>
                    {article.status === 'published' ? (
                      <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-medium">Published</span>
                    ) : (
                      <span className="text-[10px] text-amber-600 dark:text-amber-400 font-medium">Draft</span>
                    )}
                  </div>
                  <h4 className="font-serif font-bold text-sm text-[#1F1F1F] dark:text-[#F5F5F5] line-clamp-2">
                    {article.title}
                  </h4>
                  <p className="text-xs text-[#777777] dark:text-[#AAAAAA] mt-1">
                    By {article.author} &bull; {formatDate(article.publishedAt)}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#E5E2DA]/80 dark:border-[#2D2D2D]">
                <Link
                  to={`/article/${article.slug}`}
                  target="_blank"
                  className="inline-flex items-center gap-1 text-xs px-2.5 py-1 border border-[#E5E2DA] dark:border-[#2D2D2D] text-[#1F1F1F] dark:text-[#F5F5F5] rounded hover:border-[#8B1E2D]"
                >
                  <ExternalLink className="w-3 h-3" />
                  Preview
                </Link>
                <button
                  onClick={() => onTogglePublish(article.id)}
                  className="inline-flex items-center gap-1 text-xs px-2.5 py-1 border border-[#E5E2DA] dark:border-[#2D2D2D] text-[#1F1F1F] dark:text-[#F5F5F5] rounded hover:border-[#8B1E2D]"
                >
                  {article.status === 'published' ? 'Unpublish' : 'Publish'}
                </button>
                <button
                  onClick={() => onEdit(article)}
                  className="inline-flex items-center gap-1 text-xs px-2.5 py-1 bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 rounded"
                >
                  <Edit3 className="w-3 h-3" />
                  Edit
                </button>
                <button
                  onClick={() => handleDeleteConfirm(article.id, article.title)}
                  className="inline-flex items-center gap-1 text-xs px-2.5 py-1 bg-red-50 dark:bg-red-950/40 text-red-600 dark:text-red-400 rounded"
                >
                  <Trash2 className="w-3 h-3" />
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
