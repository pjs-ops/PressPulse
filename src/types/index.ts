export type Category =
  | 'politics'
  | 'technology'
  | 'business'
  | 'entertainment'
  | 'sports'
  | 'maharashtra';

export type Language = 'en' | 'mr';

export type ArticleStatus = 'published' | 'draft';

export interface Article {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: Category;
  author: string;
  authorAvatar: string;
  publishedAt: string;
  readingTime: number;
  imageUrl: string;
  tags: string[];
  language: Language;
  status: ArticleStatus;
  featured: boolean;
  trending: boolean;
}

export const CATEGORIES_MAP: Record<Category, string> = {
  politics: 'Politics',
  technology: 'Technology',
  business: 'Business',
  entertainment: 'Entertainment',
  sports: 'Sports',
  maharashtra: 'Maharashtra',
} as const;
