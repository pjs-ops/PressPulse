import { useMemo } from 'react';
import type { Language } from '../types';
import { useArticles } from '../hooks/useArticles';
import { BreakingNewsTicker } from '../components/layout/BreakingNewsTicker';
import { HeroSection } from '../components/home/HeroSection';
import { LatestNewsGrid } from '../components/home/LatestNewsGrid';
import { TrendingArticles } from '../components/home/TrendingArticles';
import { CategorySection } from '../components/home/CategorySection';
import { EmptyState } from '../components/common/EmptyState';
import { Newspaper } from 'lucide-react';

interface HomePageProps {
  language: Language;
}

export function HomePage({ language }: HomePageProps) {
  const { articles } = useArticles();

  // Filter published articles matching current language preference
  const languageArticles = useMemo(() => {
    return articles.filter((a) => a.status === 'published' && a.language === language);
  }, [articles, language]);

  // Featured Hero Story
  const featuredArticle = useMemo(() => {
    return languageArticles.find((a) => a.featured) || languageArticles[0];
  }, [languageArticles]);

  // Trending Stories
  const trendingArticles = useMemo(() => {
    const list = languageArticles.filter((a) => a.trending);
    return list.length > 0 ? list : languageArticles.slice(0, 5);
  }, [languageArticles]);

  // Latest Stories (excluding hero)
  const latestArticles = useMemo(() => {
    return languageArticles.filter((a) => a.id !== featuredArticle?.id).slice(0, 6);
  }, [languageArticles, featuredArticle]);

  // Categories to display
  const techArticles = useMemo(() => {
    return languageArticles.filter((a) => a.category === 'technology');
  }, [languageArticles]);

  const politicsArticles = useMemo(() => {
    return languageArticles.filter((a) => a.category === 'politics');
  }, [languageArticles]);

  const maharashtraArticles = useMemo(() => {
    return languageArticles.filter((a) => a.category === 'maharashtra');
  }, [languageArticles]);

  const businessArticles = useMemo(() => {
    return languageArticles.filter((a) => a.category === 'business');
  }, [languageArticles]);

  // Breaking headlines for ticker
  const tickerHeadlines = useMemo(() => {
    if (language === 'mr') {
      return [
        'मुंबई-पुणे द्रुतगती महामार्गावर अत्याधुनिक हायपरलूप चाचणी प्रकल्पाला राज्य मंत्रिमंडळाची मंजुरी',
        'नाशिकच्या द्राक्ष बागायतदारांची जागतिक बाजारपेठेत विक्रमी निर्यात: युरोपमध्ये उच्चांकी मागणी',
        'छत्रपती शिवाजी महाराजांच्या १२ ऐतिहासिक गडकिल्ल्यांच्या संवर्धनाला युनेस्कोच्या सहकार्याने वेग',
      ];
    }
    return [
      'Parliament passes landmark Digital Governance and Privacy Framework Bill',
      'India unveils indigenous 64-qubit superconducting quantum processor',
      'RBI initiates wholesale digital rupee cross-border settlement corridor',
      'India defends 215 at Lord’s to clinch World Test Championship Final',
    ];
  }, [language]);

  if (languageArticles.length === 0) {
    return (
      <div>
        <BreakingNewsTicker headlines={tickerHeadlines} />
        <div className="max-w-7xl mx-auto px-4 py-16">
          <EmptyState
            icon={<Newspaper className="w-12 h-12 text-[#8B1E2D]" />}
            title="No Published Stories in This Language"
            description="There are currently no published articles available in this selected language edition. You can switch language in the navigation bar."
          />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4 md:space-y-8">
      {/* Breaking News Ticker */}
      <BreakingNewsTicker headlines={tickerHeadlines} />

      {/* Featured Hero Story */}
      {featuredArticle && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <HeroSection article={featuredArticle} />
        </div>
      )}

      {/* Main Editorial Grid & Trending Sidebar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Main Column: Latest Stories */}
          <div className="lg:col-span-8">
            <LatestNewsGrid articles={latestArticles} />
          </div>

          {/* Sidebar: Trending News & Editorial Brief */}
          <div className="lg:col-span-4 space-y-8">
            <div className="sticky top-20 bg-white dark:bg-[#1C1C1C] border border-[#E5E2DA] dark:border-[#2D2D2D] rounded p-6 shadow-xs">
              <TrendingArticles articles={trendingArticles} />

              {/* Editor's Note / Portfolio Showcase Badge */}
              <div className="mt-8 pt-6 border-t border-[#E5E2DA] dark:border-[#2D2D2D] bg-[#FAF8F3] dark:bg-[#161616] -mx-6 -mb-6 p-6 rounded-b">
                <span className="inline-block px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#8B1E2D] dark:text-[#E5485E] bg-[#8B1E2D]/10 dark:bg-[#8B1E2D]/20 rounded mb-2">
                  Portfolio Demonstration
                </span>
                <p className="font-serif text-sm font-semibold text-[#1F1F1F] dark:text-[#F5F5F5] leading-snug">
                  PressPulse Digital Media Platform
                </p>
                <p className="text-xs text-[#555555] dark:text-[#A0A0A0] mt-1.5 leading-relaxed">
                  Demonstrating editorial UI engineering, dynamic client-side CMS, and bilingual digital news publishing.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Category Spotlights */}
      <div className="space-y-4">
        {maharashtraArticles.length > 0 && (
          <CategorySection
            category="maharashtra"
            categoryLabel={language === 'mr' ? 'महाराष्ट्र विशेष' : 'Maharashtra State & Region'}
            articles={maharashtraArticles}
          />
        )}

        {techArticles.length > 0 && (
          <CategorySection
            category="technology"
            categoryLabel={language === 'mr' ? 'तंत्रज्ञान' : 'Technology & Computing'}
            articles={techArticles}
          />
        )}

        {politicsArticles.length > 0 && (
          <CategorySection
            category="politics"
            categoryLabel={language === 'mr' ? 'राजकारण आणि प्रशासन' : 'National Politics & Governance'}
            articles={politicsArticles}
          />
        )}

        {businessArticles.length > 0 && (
          <CategorySection
            category="business"
            categoryLabel={language === 'mr' ? 'उद्योग व अर्थव्यवस्था' : 'Markets & Enterprise'}
            articles={businessArticles}
          />
        )}
      </div>
    </div>
  );
}
