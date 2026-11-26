import { useState } from 'react';
import { X, Sparkles, Image, Check, AlertCircle } from 'lucide-react';
import type { Article, Category, Language, ArticleStatus } from '../../types';
import { generateSlug, generateId, getReadingTime } from '../../utils/helpers';

interface ArticleFormProps {
  article?: Article | null;
  onSubmit: (article: Article) => void;
  onCancel: () => void;
}

const CATEGORIES: { value: Category; label: string }[] = [
  { value: 'politics', label: 'Politics' },
  { value: 'technology', label: 'Technology' },
  { value: 'business', label: 'Business' },
  { value: 'entertainment', label: 'Entertainment' },
  { value: 'sports', label: 'Sports' },
  { value: 'maharashtra', label: 'Maharashtra' },
];

export function ArticleForm({ article, onSubmit, onCancel }: ArticleFormProps) {
  const [title, setTitle] = useState(article?.title ?? '');
  const [slug, setSlug] = useState(article?.slug ?? '');
  const [excerpt, setExcerpt] = useState(article?.excerpt ?? '');
  const [content, setContent] = useState(article?.content ?? '');
  const [category, setCategory] = useState<Category>(article?.category ?? 'technology');
  const [author, setAuthor] = useState(article?.author ?? 'Editorial Staff');
  const [imageUrl, setImageUrl] = useState(
    article?.imageUrl ??
      'https://images.unsplash.com/photo-1585829365295-ab7cd400c167?w=1200&auto=format&fit=crop&q=80',
  );
  const [tagsInput, setTagsInput] = useState(article?.tags.join(', ') ?? 'News, Analysis');
  const [language, setLanguage] = useState<Language>(article?.language ?? 'en');
  const [status, setStatus] = useState<ArticleStatus>(article?.status ?? 'published');
  const [featured, setFeatured] = useState<boolean>(article?.featured ?? false);
  const [trending, setTrending] = useState<boolean>(article?.trending ?? false);

  const [activeTab, setActiveTab] = useState<'editor' | 'preview'>('editor');
  const [errors, setErrors] = useState<Record<string, string>>({});

  function handleTitleChange(val: string) {
    setTitle(val);
    if (!article) {
      setSlug(generateSlug(val));
    }
  }

  function validate() {
    const errs: Record<string, string> = {};
    if (!title.trim()) errs.title = 'Headline is required.';
    if (!excerpt.trim()) errs.excerpt = 'A short excerpt is required.';
    if (!content.trim()) errs.content = 'Article body content cannot be empty.';
    if (!author.trim()) errs.author = 'Author byline is required.';
    if (!imageUrl.trim()) errs.imageUrl = 'Lead photo image URL is required.';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    const tags = tagsInput
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    const readingTime = getReadingTime(content);

    const newArticle: Article = {
      id: article?.id ?? generateId(),
      title: title.trim(),
      slug: slug.trim() || generateSlug(title),
      excerpt: excerpt.trim(),
      content: content.trim(),
      category,
      author: author.trim(),
      authorAvatar:
        article?.authorAvatar ??
        `https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80`,
      publishedAt: article?.publishedAt ?? new Date().toISOString(),
      readingTime,
      imageUrl: imageUrl.trim(),
      tags: tags.length > 0 ? tags : ['News'],
      language,
      status,
      featured,
      trending,
    };

    onSubmit(newArticle);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-xs p-4 overflow-y-auto">
      <div className="bg-white dark:bg-[#1C1C1C] border border-[#E5E2DA] dark:border-[#2D2D2D] rounded-xl shadow-2xl w-full max-w-4xl max-h-[92vh] flex flex-col overflow-hidden my-auto">
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#E5E2DA] dark:border-[#2D2D2D] flex items-center justify-between bg-[#FAF8F3] dark:bg-[#161616]">
          <div>
            <h3 className="font-serif text-xl font-bold text-[#1F1F1F] dark:text-[#F5F5F5]">
              {article ? 'Edit Story' : 'Compose New Article'}
            </h3>
            <p className="text-xs text-[#777777] dark:text-[#AAAAAA]">
              {article ? 'Update published copy and metadata' : 'Draft a new investigative piece'}
            </p>
          </div>

          <div className="flex items-center gap-2">
            {/* Tab switch */}
            <div className="flex items-center bg-black/5 dark:bg-white/5 rounded p-0.5 text-xs font-medium">
              <button
                type="button"
                onClick={() => setActiveTab('editor')}
                className={`px-3 py-1 rounded transition-colors ${
                  activeTab === 'editor'
                    ? 'bg-white dark:bg-[#252525] text-[#8B1E2D] dark:text-[#E5485E] shadow-xs'
                    : 'text-[#777777] dark:text-[#AAAAAA]'
                }`}
              >
                Editor
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('preview')}
                className={`px-3 py-1 rounded transition-colors ${
                  activeTab === 'preview'
                    ? 'bg-white dark:bg-[#252525] text-[#8B1E2D] dark:text-[#E5485E] shadow-xs'
                    : 'text-[#777777] dark:text-[#AAAAAA]'
                }`}
              >
                Preview
              </button>
            </div>

            <button
              onClick={onCancel}
              className="p-1.5 text-[#777777] dark:text-[#AAAAAA] hover:text-[#1F1F1F] dark:hover:text-[#F5F5F5] rounded-full hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Body */}
        {activeTab === 'editor' ? (
          <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-5">
            {/* Title */}
            <div>
              <label className="block text-xs font-semibold text-[#1F1F1F] dark:text-[#F5F5F5] uppercase tracking-wider mb-1.5">
                Headline *
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => handleTitleChange(e.target.value)}
                placeholder="Enter an authoritative, descriptive headline..."
                className="w-full px-3.5 py-2.5 text-base font-serif font-bold bg-[#FAF8F3] dark:bg-[#121212] border border-[#E5E2DA] dark:border-[#2D2D2D] rounded text-[#1F1F1F] dark:text-[#F5F5F5] focus:outline-none focus:border-[#8B1E2D]"
              />
              {errors.title && (
                <p className="mt-1 flex items-center gap-1 text-xs text-red-600 dark:text-red-400">
                  <AlertCircle className="w-3.5 h-3.5" />
                  {errors.title}
                </p>
              )}
            </div>

            {/* Slug & Category & Language */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#1F1F1F] dark:text-[#F5F5F5] uppercase tracking-wider mb-1.5">
                  URL Slug
                </label>
                <input
                  type="text"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  placeholder="article-slug"
                  className="w-full px-3 py-2 text-xs bg-[#FAF8F3] dark:bg-[#121212] border border-[#E5E2DA] dark:border-[#2D2D2D] rounded text-[#1F1F1F] dark:text-[#F5F5F5] focus:outline-none focus:border-[#8B1E2D]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1F1F1F] dark:text-[#F5F5F5] uppercase tracking-wider mb-1.5">
                  News Desk *
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as Category)}
                  className="w-full px-3 py-2 text-xs bg-[#FAF8F3] dark:bg-[#121212] border border-[#E5E2DA] dark:border-[#2D2D2D] rounded text-[#1F1F1F] dark:text-[#F5F5F5] focus:outline-none focus:border-[#8B1E2D]"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c.value} value={c.value}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1F1F1F] dark:text-[#F5F5F5] uppercase tracking-wider mb-1.5">
                  Language *
                </label>
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value as Language)}
                  className="w-full px-3 py-2 text-xs bg-[#FAF8F3] dark:bg-[#121212] border border-[#E5E2DA] dark:border-[#2D2D2D] rounded text-[#1F1F1F] dark:text-[#F5F5F5] focus:outline-none focus:border-[#8B1E2D]"
                >
                  <option value="en">English (EN)</option>
                  <option value="mr">Marathi (मराठी)</option>
                </select>
              </div>
            </div>

            {/* Excerpt */}
            <div>
              <label className="block text-xs font-semibold text-[#1F1F1F] dark:text-[#F5F5F5] uppercase tracking-wider mb-1.5">
                Editorial Deck / Excerpt *
              </label>
              <textarea
                value={excerpt}
                onChange={(e) => setExcerpt(e.target.value)}
                rows={2}
                placeholder="A compelling 2-3 sentence synopsis of the story..."
                className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F3] dark:bg-[#121212] border border-[#E5E2DA] dark:border-[#2D2D2D] rounded text-[#1F1F1F] dark:text-[#F5F5F5] focus:outline-none focus:border-[#8B1E2D]"
              />
              {errors.excerpt && (
                <p className="mt-1 flex items-center gap-1 text-xs text-red-600 dark:text-red-400">
                  <AlertCircle className="w-3.5 h-3.5" />
                  {errors.excerpt}
                </p>
              )}
            </div>

            {/* Content */}
            <div>
              <label className="block text-xs font-semibold text-[#1F1F1F] dark:text-[#F5F5F5] uppercase tracking-wider mb-1.5">
                Article Body (Paragraphs separated by blank lines) *
              </label>
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                rows={8}
                placeholder="Full article reporting text..."
                className="w-full px-3.5 py-2.5 text-sm font-sans leading-relaxed bg-[#FAF8F3] dark:bg-[#121212] border border-[#E5E2DA] dark:border-[#2D2D2D] rounded text-[#1F1F1F] dark:text-[#F5F5F5] focus:outline-none focus:border-[#8B1E2D]"
              />
              {errors.content && (
                <p className="mt-1 flex items-center gap-1 text-xs text-red-600 dark:text-red-400">
                  <AlertCircle className="w-3.5 h-3.5" />
                  {errors.content}
                </p>
              )}
            </div>

            {/* Author, Image URL, Tags */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#1F1F1F] dark:text-[#F5F5F5] uppercase tracking-wider mb-1.5">
                  Author Byline *
                </label>
                <input
                  type="text"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder="Author Name"
                  className="w-full px-3 py-2 text-xs bg-[#FAF8F3] dark:bg-[#121212] border border-[#E5E2DA] dark:border-[#2D2D2D] rounded text-[#1F1F1F] dark:text-[#F5F5F5] focus:outline-none focus:border-[#8B1E2D]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1F1F1F] dark:text-[#F5F5F5] uppercase tracking-wider mb-1.5">
                  Image URL (Unsplash) *
                </label>
                <div className="relative">
                  <Image className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#777777] dark:text-[#999999]" />
                  <input
                    type="text"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    placeholder="https://images.unsplash.com/..."
                    className="w-full pl-8 pr-3 py-2 text-xs bg-[#FAF8F3] dark:bg-[#121212] border border-[#E5E2DA] dark:border-[#2D2D2D] rounded text-[#1F1F1F] dark:text-[#F5F5F5] focus:outline-none focus:border-[#8B1E2D]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1F1F1F] dark:text-[#F5F5F5] uppercase tracking-wider mb-1.5">
                  Tags (comma-separated)
                </label>
                <input
                  type="text"
                  value={tagsInput}
                  onChange={(e) => setTagsInput(e.target.value)}
                  placeholder="Economy, Trade, Reform"
                  className="w-full px-3 py-2 text-xs bg-[#FAF8F3] dark:bg-[#121212] border border-[#E5E2DA] dark:border-[#2D2D2D] rounded text-[#1F1F1F] dark:text-[#F5F5F5] focus:outline-none focus:border-[#8B1E2D]"
                />
              </div>
            </div>

            {/* Checkboxes: Status, Featured, Trending */}
            <div className="flex flex-wrap items-center gap-6 p-4 rounded bg-[#FAF8F3] dark:bg-[#161616] border border-[#E5E2DA] dark:border-[#2D2D2D]">
              <label className="flex items-center gap-2 cursor-pointer text-xs font-medium text-[#1F1F1F] dark:text-[#F5F5F5]">
                <input
                  type="checkbox"
                  checked={status === 'published'}
                  onChange={(e) => setStatus(e.target.checked ? 'published' : 'draft')}
                  className="rounded text-[#8B1E2D] focus:ring-[#8B1E2D]"
                />
                <span>Publish Immediately</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer text-xs font-medium text-[#1F1F1F] dark:text-[#F5F5F5]">
                <input
                  type="checkbox"
                  checked={featured}
                  onChange={(e) => setFeatured(e.target.checked)}
                  className="rounded text-[#8B1E2D] focus:ring-[#8B1E2D]"
                />
                <span className="flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-[#8B1E2D] dark:text-[#E5485E]" />
                  Featured Story (Hero Section)
                </span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer text-xs font-medium text-[#1F1F1F] dark:text-[#F5F5F5]">
                <input
                  type="checkbox"
                  checked={trending}
                  onChange={(e) => setTrending(e.target.checked)}
                  className="rounded text-[#8B1E2D] focus:ring-[#8B1E2D]"
                />
                <span>Trending Badge</span>
              </label>
            </div>

            {/* Footer Buttons */}
            <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#E5E2DA] dark:border-[#2D2D2D]">
              <button
                type="button"
                onClick={onCancel}
                className="px-4 py-2 text-xs font-semibold text-[#777777] hover:text-[#1F1F1F] dark:text-[#AAAAAA] dark:hover:text-[#F5F5F5] rounded transition-colors"
              >
                Discard
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-5 py-2 bg-[#8B1E2D] text-white text-xs font-semibold rounded hover:bg-[#A0283D] transition-colors shadow-sm"
              >
                <Check className="w-4 h-4" />
                {article ? 'Save Changes' : 'Publish Story'}
              </button>
            </div>
          </form>
        ) : (
          /* Live Article Preview */
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            <div className="max-w-2xl mx-auto space-y-4">
              <span className="inline-block px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white bg-[#8B1E2D] rounded">
                {category}
              </span>
              <h2 className="font-serif text-3xl font-bold text-[#1F1F1F] dark:text-[#F5F5F5] leading-tight">
                {title || 'Untitled Headline'}
              </h2>
              <p className="text-base text-[#666666] dark:text-[#AAAAAA] italic leading-relaxed">
                {excerpt || 'Story excerpt will appear here.'}
              </p>
              <div className="flex items-center gap-3 text-xs text-[#777777] dark:text-[#999999] pt-2 border-t border-[#E5E2DA] dark:border-[#2D2D2D]">
                <span>By {author}</span>
                <span>&bull;</span>
                <span>{getReadingTime(content)} min read</span>
                <span>&bull;</span>
                <span className="capitalize">{status}</span>
              </div>
              <div className="aspect-[16/9] rounded overflow-hidden">
                <img
                  src={imageUrl}
                  alt=""
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src =
                      'https://images.unsplash.com/photo-1585829365295-ab7cd400c167?w=1200&auto=format&fit=crop&q=80';
                  }}
                />
              </div>
              <div className="prose dark:prose-invert max-w-none text-sm text-[#2D2D2D] dark:text-[#D5D5D5] space-y-3 font-sans leading-relaxed">
                {content
                  .split('\n\n')
                  .filter(Boolean)
                  .map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
