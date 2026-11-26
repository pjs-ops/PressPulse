import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { ThemeProvider, useDarkMode } from './context/ThemeContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HomePage } from './pages/HomePage';
import { CategoryPage } from './pages/CategoryPage';
import { ArticlePage } from './pages/ArticlePage';
import { SearchPage } from './pages/SearchPage';
import { BookmarksPage } from './pages/BookmarksPage';
import { DashboardPage } from './pages/DashboardPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { useLanguage } from './hooks/useLanguage';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function AppContent() {
  const [isDark, toggleDark] = useDarkMode();
  const [language, , toggleLanguage] = useLanguage();
  const { pathname } = useLocation();
  const isDashboard = pathname.startsWith('/dashboard');

  return (
    <div className={`min-h-screen flex flex-col ${isDark ? 'dark' : ''}`}>
      <div className="min-h-screen flex flex-col bg-[#FAF8F3] text-[#1F1F1F] dark:bg-[#121212] dark:text-[#F5F5F5] transition-colors duration-300">
        <Navbar
          language={language}
          toggleLanguage={toggleLanguage}
          isDark={isDark}
          toggleDark={toggleDark}
        />

        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage language={language} />} />
            <Route path="/category/:category" element={<CategoryPage language={language} />} />
            <Route path="/article/:slug" element={<ArticlePage language={language} />} />
            <Route path="/search" element={<SearchPage language={language} />} />
            <Route path="/bookmarks" element={<BookmarksPage language={language} />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>

        {!isDashboard && <Footer />}
      </div>
    </div>
  );
}

export function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <ScrollToTop />
        <AppContent />
      </BrowserRouter>
    </ThemeProvider>
  );
}
