import { useState, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Newspaper,
  Search,
  Sun,
  Moon,
  Menu,
  X,
  Bookmark,
  LayoutDashboard,
} from 'lucide-react';
import { MobileNav } from './MobileNav';

interface NavbarProps {
  language: 'en' | 'mr';
  toggleLanguage: () => void;
  isDark: boolean;
  toggleDark: () => void;
}

const CATEGORIES = [
  { slug: 'politics', label: 'Politics' },
  { slug: 'technology', label: 'Technology' },
  { slug: 'business', label: 'Business' },
  { slug: 'entertainment', label: 'Entertainment' },
  { slug: 'sports', label: 'Sports' },
  { slug: 'maharashtra', label: 'Maharashtra' },
] as const;

export function Navbar({ language, toggleLanguage, isDark, toggleDark }: NavbarProps) {
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearchSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      const trimmed = searchQuery.trim();
      if (trimmed) {
        navigate(`/search?q=${encodeURIComponent(trimmed)}`);
        setSearchOpen(false);
        setSearchQuery('');
      }
    },
    [searchQuery, navigate],
  );

  return (
    <>
      <header className="sticky top-0 z-50 bg-[#FAF8F3] dark:bg-[#121212] border-b border-[#E5E2DA] dark:border-[#2D2D2D] transition-colors duration-300">
        {/* Top bar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <Newspaper className="w-6 h-6 text-[#8B1E2D] transition-transform duration-300 group-hover:scale-110" />
              <span className="font-serif text-2xl font-bold text-[#1F1F1F] dark:text-[#F5F5F5] tracking-tight">
                Press
                <span className="text-[#8B1E2D]">Pulse</span>
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#8B1E2D] ml-0.5 mb-1 animate-pulse" />
              </span>
            </Link>

            {/* Desktop category nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {CATEGORIES.map((cat) => (
                <Link
                  key={cat.slug}
                  to={`/category/${cat.slug}`}
                  className="px-3 py-2 text-sm font-medium text-[#1F1F1F] dark:text-[#D5D5D5] hover:text-[#8B1E2D] dark:hover:text-[#E5485E] transition-colors duration-200 rounded"
                >
                  {cat.label}
                </Link>
              ))}
            </nav>

            {/* Right actions */}
            <div className="flex items-center gap-1 sm:gap-2">
              {/* Search toggle */}
              <button
                onClick={() => setSearchOpen((prev) => !prev)}
                aria-label="Toggle search bar"
                title="Search stories"
                className="p-2 rounded text-[#1F1F1F] dark:text-[#F5F5F5] hover:text-[#8B1E2D] dark:hover:text-[#E5485E] hover:bg-black/5 dark:hover:bg-white/5 transition-colors duration-200"
              >
                {searchOpen ? <X className="w-5 h-5" /> : <Search className="w-5 h-5" />}
              </button>

              {/* Bookmarks Link */}
              <Link
                to="/bookmarks"
                aria-label="View bookmarks"
                title="Reading Library"
                className="p-2 rounded text-[#1F1F1F] dark:text-[#F5F5F5] hover:text-[#8B1E2D] dark:hover:text-[#E5485E] hover:bg-black/5 dark:hover:bg-white/5 transition-colors duration-200"
              >
                <Bookmark className="w-5 h-5" />
              </Link>

              {/* Admin Dashboard Link */}
              <Link
                to="/dashboard"
                className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded bg-[#8B1E2D]/10 hover:bg-[#8B1E2D] text-[#8B1E2D] hover:text-white border border-[#8B1E2D]/20 transition-all duration-200"
                title="Open CMS Admin Dashboard"
              >
                <LayoutDashboard className="w-3.5 h-3.5" />
                <span>Admin CMS</span>
              </Link>

              {/* Language toggle */}
              <button
                onClick={toggleLanguage}
                aria-label="Toggle language edition"
                title={language === 'en' ? 'मराठी आवृत्ती पहा' : 'Switch to English Edition'}
                className="inline-flex items-center px-2.5 py-1.5 text-xs font-semibold rounded border border-[#E5E2DA] dark:border-[#2D2D2D] text-[#1F1F1F] dark:text-[#F5F5F5] hover:border-[#8B1E2D] hover:text-[#8B1E2D] transition-colors duration-200"
              >
                {language === 'en' ? 'मराठी' : 'English'}
              </button>

              {/* Dark / Light mode toggle */}
              <button
                onClick={toggleDark}
                aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                className="inline-flex p-2 rounded text-[#1F1F1F] dark:text-[#F5F5F5] hover:text-[#8B1E2D] dark:hover:text-[#E5485E] hover:bg-black/5 dark:hover:bg-white/5 transition-colors duration-200"
              >
                {isDark ? (
                  <Sun className="w-5 h-5 text-amber-400 hover:rotate-45 transition-transform" />
                ) : (
                  <Moon className="w-5 h-5 text-[#1F1F1F] hover:-rotate-12 transition-transform" />
                )}
              </button>

              {/* Mobile hamburger */}
              <button
                onClick={() => setMobileOpen(true)}
                aria-label="Open navigation menu"
                className="lg:hidden p-2 rounded text-[#1F1F1F] dark:text-[#F5F5F5] hover:text-[#8B1E2D] dark:hover:text-[#E5485E] hover:bg-black/5 dark:hover:bg-white/5 transition-colors duration-200"
              >
                <Menu className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Search bar (expandable) */}
        {searchOpen && (
          <div className="border-t border-[#E5E2DA] dark:border-[#2D2D2D] bg-[#FAF8F3] dark:bg-[#1C1C1C] transition-colors duration-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
              <form onSubmit={handleSearchSubmit} className="flex items-center gap-3">
                <Search className="w-5 h-5 text-[#6B7280] flex-shrink-0" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search articles, topics, authors..."
                  autoFocus
                  className="flex-1 bg-transparent text-[#1F1F1F] dark:text-[#F5F5F5] placeholder-[#888888] outline-none text-sm font-sans"
                />
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-[#8B1E2D] text-white text-sm font-medium rounded hover:bg-[#A0283D] transition-colors duration-200"
                >
                  Search
                </button>
              </form>
            </div>
          </div>
        )}
      </header>

      {/* Mobile navigation */}
      <MobileNav
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        language={language}
        toggleLanguage={toggleLanguage}
        isDark={isDark}
        toggleDark={toggleDark}
      />
    </>
  );
}
