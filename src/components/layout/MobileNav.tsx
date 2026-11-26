import { useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
  X,
  Sun,
  Moon,
  Search,
  Landmark,
  Cpu,
  Briefcase,
  Clapperboard,
  Trophy,
  MapPin,
  Newspaper,
  Bookmark,
  LayoutDashboard,
} from 'lucide-react';

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
  language: 'en' | 'mr';
  toggleLanguage: () => void;
  isDark: boolean;
  toggleDark: () => void;
}

const CATEGORIES = [
  { slug: 'politics', label: 'Politics', icon: Landmark },
  { slug: 'technology', label: 'Technology', icon: Cpu },
  { slug: 'business', label: 'Business', icon: Briefcase },
  { slug: 'entertainment', label: 'Entertainment', icon: Clapperboard },
  { slug: 'sports', label: 'Sports', icon: Trophy },
  { slug: 'maharashtra', label: 'Maharashtra', icon: MapPin },
] as const;

export function MobileNav({
  isOpen,
  onClose,
  language,
  toggleLanguage,
  isDark,
  toggleDark,
}: MobileNavProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    },
    [onClose],
  );

  useEffect(() => {
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, handleKeyDown]);

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-50 bg-black/50 backdrop-blur-xs transition-opacity duration-300 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Slide-out panel */}
      <aside
        className={`fixed top-0 right-0 z-50 h-full w-72 max-w-[85vw] bg-[#FAF8F3] dark:bg-[#121212] shadow-2xl transition-transform duration-300 ease-in-out border-l border-[#E5E2DA] dark:border-[#2D2D2D] ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        aria-label="Mobile navigation"
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-[#E5E2DA] dark:border-[#2D2D2D]">
            <Link to="/" onClick={onClose} className="flex items-center gap-2">
              <Newspaper className="w-5 h-5 text-[#8B1E2D]" />
              <span className="font-serif text-lg font-bold text-[#1F1F1F] dark:text-[#F5F5F5]">
                Press<span className="text-[#8B1E2D]">Pulse</span>
              </span>
            </Link>
            <button
              onClick={onClose}
              aria-label="Close menu"
              className="p-2 rounded text-[#1F1F1F] dark:text-[#D5D5D5] hover:text-[#8B1E2D] dark:hover:text-[#E5485E] hover:bg-black/5 dark:hover:bg-white/5 transition-colors duration-200"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Quick links: Search, Bookmarks, CMS */}
          <div className="px-4 mt-4 space-y-2">
            <Link
              to="/search"
              onClick={onClose}
              className="flex items-center gap-3 px-4 py-2.5 rounded bg-[#EFECE4] dark:bg-[#1C1C1C] text-sm text-[#555555] dark:text-[#AAAAAA] hover:text-[#8B1E2D] dark:hover:text-[#E5485E] transition-colors duration-200"
            >
              <Search className="w-4 h-4" />
              <span>Search articles...</span>
            </Link>

            <Link
              to="/bookmarks"
              onClick={onClose}
              className="flex items-center gap-3 px-4 py-2.5 rounded bg-[#EFECE4] dark:bg-[#1C1C1C] text-sm font-medium text-[#1F1F1F] dark:text-[#F5F5F5] hover:text-[#8B1E2D] dark:hover:text-[#E5485E] transition-colors duration-200"
            >
              <Bookmark className="w-4 h-4 text-[#8B1E2D]" />
              <span>Reading Library</span>
            </Link>

            <Link
              to="/dashboard"
              onClick={onClose}
              className="flex items-center gap-3 px-4 py-2.5 rounded bg-[#8B1E2D]/10 text-sm font-semibold text-[#8B1E2D] hover:bg-[#8B1E2D]/20 transition-colors duration-200"
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Admin CMS Desk</span>
            </Link>
          </div>

          {/* Category links */}
          <nav className="flex-1 px-4 mt-5 overflow-y-auto">
            <p className="text-[10px] font-semibold uppercase tracking-widest text-[#777777] dark:text-[#999999] mb-3 px-4">
              News Desks
            </p>
            <ul className="space-y-1">
              {CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    to={`/category/${cat.slug}`}
                    onClick={onClose}
                    className="flex items-center gap-3 px-4 py-2.5 rounded text-sm font-medium text-[#1F1F1F] dark:text-[#D5D5D5] hover:bg-[#8B1E2D]/10 hover:text-[#8B1E2D] dark:hover:text-[#E5485E] transition-colors duration-200"
                  >
                    <cat.icon className="w-4 h-4 flex-shrink-0" />
                    {cat.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Bottom actions */}
          <div className="px-5 py-5 border-t border-[#E5E2DA] dark:border-[#2D2D2D] space-y-3">
            {/* Language toggle */}
            <button
              onClick={toggleLanguage}
              className="w-full flex items-center justify-between px-4 py-2 rounded border border-[#E5E2DA] dark:border-[#2D2D2D] text-xs text-[#1F1F1F] dark:text-[#D5D5D5] hover:border-[#8B1E2D] hover:text-[#8B1E2D] transition-colors duration-200"
            >
              <span>Edition Language</span>
              <span className="font-semibold text-[#8B1E2D]">
                {language === 'en' ? 'मराठी' : 'English'}
              </span>
            </button>

            {/* Dark mode toggle */}
            <button
              onClick={toggleDark}
              className="w-full flex items-center justify-between px-4 py-2 rounded border border-[#E5E2DA] dark:border-[#2D2D2D] text-xs text-[#1F1F1F] dark:text-[#D5D5D5] hover:border-[#8B1E2D] hover:text-[#8B1E2D] transition-colors duration-200"
            >
              <span>{isDark ? 'Light Theme' : 'Dark Theme'}</span>
              {isDark ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-[#1F1F1F]" />
              )}
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
