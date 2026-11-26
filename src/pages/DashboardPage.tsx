import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Plus,
  ShieldAlert,
  ArrowLeft,
  RefreshCw,
  Sparkles,
  Sun,
  Moon,
} from 'lucide-react';
import type { Article } from '../types';
import { useArticles } from '../hooks/useArticles';
import { useDarkMode } from '../context/ThemeContext';
import { DashboardStats } from '../components/dashboard/DashboardStats';
import { CategoryChart } from '../components/dashboard/CategoryChart';
import { ArticleTable } from '../components/dashboard/ArticleTable';
import { ArticleForm } from '../components/dashboard/ArticleForm';
import { sampleArticles } from '../data/articles';

export function DashboardPage() {
  const {
    articles,
    setArticles,
    addArticle,
    updateArticle,
    deleteArticle,
    togglePublish,
  } = useArticles();

  const [isDark, toggleDark] = useDarkMode();

  const [formOpen, setFormOpen] = useState(false);
  const [editingArticle, setEditingArticle] = useState<Article | null>(null);

  // Filter and search states
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterLanguage, setFilterLanguage] = useState('all');

  // Stats calculation
  const totalArticles = articles.length;
  const publishedCount = articles.filter((a) => a.status === 'published').length;
  const draftCount = articles.filter((a) => a.status === 'draft').length;
  const categoriesCount = new Set(articles.map((a) => a.category)).size;

  // Filtered list for table
  const filteredArticles = useMemo(() => {
    return articles.filter((a) => {
      // Search
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        a.title.toLowerCase().includes(q) ||
        a.author.toLowerCase().includes(q) ||
        a.tags.some((t) => t.toLowerCase().includes(q)) ||
        a.excerpt.toLowerCase().includes(q);

      // Category
      const matchesCat = filterCategory === 'all' || a.category === filterCategory;

      // Status
      const matchesStatus = filterStatus === 'all' || a.status === filterStatus;

      // Language
      const matchesLang = filterLanguage === 'all' || a.language === filterLanguage;

      return matchesSearch && matchesCat && matchesStatus && matchesLang;
    });
  }, [articles, searchQuery, filterCategory, filterStatus, filterLanguage]);

  function handleCreateClick() {
    setEditingArticle(null);
    setFormOpen(true);
  }

  function handleEditClick(article: Article) {
    setEditingArticle(article);
    setFormOpen(true);
  }

  function handleFormSubmit(article: Article) {
    if (editingArticle) {
      updateArticle(article);
    } else {
      addArticle(article);
    }
    setFormOpen(false);
    setEditingArticle(null);
  }

  function handleResetDemoData() {
    if (
      window.confirm(
        'Are you sure you want to restore original demonstration data? Any custom articles created will be reset.',
      )
    ) {
      localStorage.setItem('presspulse_articles_data', JSON.stringify(sampleArticles));
      setArticles(sampleArticles);
    }
  }

  return (
    <div className="min-h-screen bg-[#FAF8F3] dark:bg-[#121212] text-[#1F1F1F] dark:text-[#F5F5F5] py-8 px-4 sm:px-6 lg:px-8 transition-colors duration-200">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Top Breadcrumb & Actions */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E5E2DA] dark:border-[#2D2D2D]">
          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#666666] dark:text-[#999999] hover:text-[#8B1E2D] dark:hover:text-[#E5485E] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Return to Public Portal
            </Link>
            <span className="text-gray-300 dark:text-gray-700">|</span>
            <span className="text-xs text-[#666666] dark:text-[#999999] font-medium">Newsroom CMS v1.4</span>
          </div>

          <div className="flex items-center gap-2">
            {/* Theme Toggle inside dashboard */}
            <button
              onClick={toggleDark}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-[#E5E2DA] dark:border-[#2D2D2D] rounded text-[#1F1F1F] dark:text-[#F5F5F5] hover:border-[#8B1E2D] transition-colors"
            >
              {isDark ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-amber-400" />
                  <span>Light Mode</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-[#1F1F1F]" />
                  <span>Dark Mode</span>
                </>
              )}
            </button>

            <button
              onClick={handleResetDemoData}
              title="Reset to default 18 demonstration articles"
              className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium border border-[#E5E2DA] dark:border-[#2D2D2D] rounded hover:border-[#8B1E2D] text-[#666666] hover:text-[#1F1F1F] dark:text-[#AAAAAA] dark:hover:text-[#F5F5F5] transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Reset Demo Articles
            </button>
            <button
              onClick={handleCreateClick}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-[#8B1E2D] text-white text-xs font-semibold rounded hover:bg-[#A0283D] transition-colors shadow-xs"
            >
              <Plus className="w-4 h-4" />
              Create Article
            </button>
          </div>
        </div>

        {/* Demo Warning Banner */}
        <div className="flex items-start gap-3 p-4 rounded-lg bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-200 text-xs">
          <ShieldAlert className="w-5 h-5 flex-shrink-0 text-amber-600 dark:text-amber-400 mt-0.5" />
          <div className="leading-relaxed">
            <strong className="font-bold">Portfolio Demonstration Environment:</strong>{' '}
            This editorial CMS dashboard utilizes <code>localStorage</code> for state persistence without backend authentication. All editorial updates, creations, publications, and deletions reflect instantly across the live public news website.
          </div>
        </div>

        {/* Header Title */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="font-serif text-3xl font-bold text-[#1F1F1F] dark:text-[#F5F5F5] tracking-tight">
              Editorial Operations & Publishing Desk
            </h1>
            <p className="text-xs text-[#666666] dark:text-[#999999] mt-1">
              Oversee editorial workflows, monitor story distribution, and publish breaking dispatches.
            </p>
          </div>
        </div>

        {/* Stats Row */}
        <DashboardStats
          totalArticles={totalArticles}
          publishedCount={publishedCount}
          draftCount={draftCount}
          categoriesCount={categoriesCount}
        />

        {/* Chart Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8">
            <CategoryChart articles={articles} />
          </div>
          <div className="lg:col-span-4 bg-white dark:bg-[#1C1C1C] border border-[#E5E2DA] dark:border-[#2D2D2D] rounded-lg p-5 shadow-xs flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#8B1E2D] dark:text-[#E5485E] uppercase tracking-wider mb-2">
                <Sparkles className="w-4 h-4" />
                <span>Editorial Guidelines</span>
              </div>
              <h3 className="font-serif text-lg font-bold text-[#1F1F1F] dark:text-[#F5F5F5] mb-2">
                Publishing Standards
              </h3>
              <ul className="text-xs text-[#555555] dark:text-[#A5A5A5] space-y-2.5 leading-relaxed">
                <li>&bull; Verify facts with at least two independent regional sources before filing.</li>
                <li>&bull; Provide high-resolution lead images adhering to 16:9 or 16:10 aspect ratio.</li>
                <li>&bull; Provide bilingual tags to enhance cross-language discovery in Maharashtra.</li>
                <li>&bull; Mark exceptional dispatches with the Featured or Trending attributes.</li>
              </ul>
            </div>

            <div className="mt-6 pt-4 border-t border-[#E5E2DA] dark:border-[#2D2D2D] text-xs text-[#666666] dark:text-[#999999]">
              <span className="font-semibold text-[#1F1F1F] dark:text-[#F5F5F5]">Sync status:</span> Active LocalStorage synchronization
            </div>
          </div>
        </div>

        {/* Articles Management Table */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-xl font-bold text-[#1F1F1F] dark:text-[#F5F5F5]">
              Article Repository ({filteredArticles.length})
            </h2>
          </div>

          <ArticleTable
            articles={filteredArticles}
            onEdit={handleEditClick}
            onDelete={deleteArticle}
            onTogglePublish={togglePublish}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            filterCategory={filterCategory}
            onFilterCategoryChange={setFilterCategory}
            filterStatus={filterStatus}
            onFilterStatusChange={setFilterStatus}
            filterLanguage={filterLanguage}
            onFilterLanguageChange={setFilterLanguage}
          />
        </div>
      </div>

      {/* Create / Edit Modal Form */}
      {formOpen && (
        <ArticleForm
          article={editingArticle}
          onSubmit={handleFormSubmit}
          onCancel={() => {
            setFormOpen(false);
            setEditingArticle(null);
          }}
        />
      )}
    </div>
  );
}
