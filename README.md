# PressPulse — Digital Media & News Publishing Platform

> A premium editorial-style digital news and media publishing web application engineered for modern digital journalism, investigative reporting, and regional coverage. Built for portfolio presentation for technology and frontend engineering roles at digital media companies.

[![React](https://img.shields.io/badge/React-19.3-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-7.0-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8.3-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![React Router](https://img.shields.io/badge/React_Router-v7-CA4245?logo=react-router&logoColor=white)](https://reactrouter.com/)

---

## 🌟 Project Overview

**PressPulse** is an editorial-first digital news portal and content management ecosystem inspired by renowned international publications (*The New York Times*, *The Guardian*, *The Indian Express*). Designed specifically to demonstrate high-level frontend architecture, UX design precision, client-side data persistence, and media platform engineering.

---

## 🎯 Key Features

### 📰 Public News Website
- **Editorial Design System**: Built with warm ivory backgrounds (`#FAF8F3`), white article cards (`#FFFFFF`), deep charcoal typography (`#1F1F1F` in light / `#F5F5F5` in dark), rich burgundy red accents (`#8B1E2D`), and dark charcoal theme (`#121212` / `#1C1C1C`). Headline typography set in classical editorial serif (*Playfair Display* / Georgia).
- **Breaking News Ticker**: Smooth animated ticker broadcasting urgent breaking news bulletins across desktop and mobile.
- **Featured Hero Dispatch**: Immersive editorial hero section with high-resolution lead images, author bylines, and reading time estimates.
- **Latest News & Trending Grids**: 3-column responsive layout with numerical trending rankings and desk spotlights.
- **Bilingual Edition Toggle (English & Marathi / मराठी)**: Functional regional edition switcher with authentic sample articles in both English and Marathi.
- **Category Desks**: Dedicated sections for **Politics**, **Technology**, **Business**, **Entertainment**, **Sports**, and **Maharashtra Regional Coverage**.
- **Article Detail Reading Experience**: Complete article views featuring drop caps, author avatars, formatted paragraphs, related stories, and social sharing links.
- **Personal Reading Library (Bookmarks)**: Persistent bookmarking system using `localStorage` to save and read stories offline.
- **Real-Time Search & Desk Filtering**: Fast multi-attribute search filtering by headline, body content, author, and tags.
- **Theme Switcher**: Seamless Dark Mode and Light Mode with custom color tokens and persistent theme preferences.
- **Mobile Responsive Drawer**: Touch-friendly slide-out drawer navigation with complete category exploration.

### ⚙️ Editorial Operations & CMS Dashboard
- **Separate Admin Desk (`/dashboard`)**: Dedicated editorial operations console clearly marked for portfolio demonstration.
- **Live Publication Metrics**: Real-time KPI cards displaying Total Articles, Published Stories, Draft Revisions, and Active Desks.
- **Interactive Recharts Visualization**: Bar chart visualizing article volume distribution across news desks.
- **Full Article CRUD Operations**:
  - **Create**: Compose new articles with form validation (headline, deck, body, category, author, Unsplash photo URL, tags).
  - **Edit**: Update existing articles and metadata.
  - **Delete**: Remove stories with confirmation safeguards.
  - **Publish / Unpublish Toggle**: Toggle visibility between Published and Draft statuses with instant public site reflection.
  - **Live Preview Tab**: Instant split preview simulating how copy renders on the public site prior to publishing.
  - **Data Reset Tool**: One-click restore button to revert back to original 18 curated demonstration articles.

---

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| **React 19** | Modern declarative UI component library |
| **TypeScript** | Strict compile-time type safety across data contracts and component props |
| **Vite 8** | Next-generation build tool with lightning-fast HMR and optimized production bundles |
| **Tailwind CSS v4** | Modern utility-first CSS framework with native `@import "tailwindcss"` engine |
| **React Router v7** | Client-side routing with clean URL parameters and scroll restoration |
| **Lucide React** | Lightweight, accessible SVG iconography |
| **Recharts** | Declarative charting library for editorial metric visualizations |
| **Web Storage API (`localStorage`)** | Zero-latency, persistent client-side database |

---

## 📁 Project Architecture

```
PressPulse/
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── common/
│   │   │   ├── ArticleCard.tsx       # Reusable responsive article card
│   │   │   └── EmptyState.tsx        # Fallback state component
│   │   ├── dashboard/
│   │   │   ├── ArticleForm.tsx       # Compose/Edit article modal & live preview
│   │   │   ├── ArticleTable.tsx      # Comprehensive data table with filters
│   │   │   ├── CategoryChart.tsx     # Recharts desk distribution visualization
│   │   │   └── DashboardStats.tsx    # Key metric analytics cards
│   │   ├── home/
│   │   │   ├── CategorySection.tsx   # Horizontal category spotlight strip
│   │   │   ├── HeroSection.tsx       # Large featured hero banner
│   │   │   ├── LatestNewsGrid.tsx    # 3-column latest news grid
│   │   │   └── TrendingArticles.tsx  # Numbered trending sidebar
│   │   ├── layout/
│   │   │   ├── BreakingNewsTicker.tsx# Animated breaking headlines ticker
│   │   │   ├── Footer.tsx            # Full editorial footer with newsletter
│   │   │   ├── MobileNav.tsx         # Slide-out drawer navigation
│   │   │   └── Navbar.tsx            # Top masthead with search & edition toggles
│   │   └── article/
│   │       └── RelatedArticles.tsx   # Contextual related stories module
│   ├── data/
│   │   └── articles.ts               # 18 realistic demonstration news articles
│   ├── hooks/
│   │   ├── useArticles.ts            # Article management, search & CRUD hook
│   │   ├── useBookmarks.ts           # Bookmark state & persistence hook
│   │   ├── useDarkMode.ts            # Theme management & persistence hook
│   │   └── useLanguage.ts            # Bilingual edition state hook
│   ├── pages/
│   │   ├── ArticlePage.tsx           # Full article reading view
│   │   ├── BookmarksPage.tsx         # User's saved library
│   │   ├── CategoryPage.tsx          # Desk category archive
│   │   ├── DashboardPage.tsx         # Editorial CMS console
│   │   ├── HomePage.tsx              # Public front page
│   │   ├── NotFoundPage.tsx          # 404 error page
│   │   └── SearchPage.tsx            # Multi-parameter search results
│   ├── types/
│   │   └── index.ts                  # TypeScript interfaces and domain types
│   ├── utils/
│   │   ├── helpers.ts                # Date formatting, slugifier, reading time
│   │   └── storage.ts                # LocalStorage abstraction layer
│   ├── App.tsx                       # Main router layout & theme provider
│   ├── index.css                     # Tailwind CSS & editorial typography
│   └── main.tsx                      # Application DOM entrypoint
├── index.html                        # HTML5 document with Google Fonts
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js (version 18 or higher recommended)
- npm or pnpm

### 1. Installation
Clone or navigate to the project directory and install dependencies:
```bash
cd PressPulse
npm install
```

### 2. Development Server
Start the local Vite development server:
```bash
npm run dev
```
Open your browser and navigate to `http://localhost:5173`.

### 3. Production Build
Validate TypeScript typings and build optimized assets for production:
```bash
npm run build
```

Preview the production build locally:
```bash
npm run preview
```

---

## 🌐 Deployment Instructions (Vercel)

Deploying PressPulse to **Vercel** takes under 2 minutes:

1. Push your repository to **GitHub**:
   ```bash
   git init
   git add .
   git commit -m "feat: complete PressPulse digital publishing platform"
   git branch -M main
   git remote add origin https://github.com/<your-username>/PressPulse.git
   git push -u origin main
   ```
2. Navigate to [vercel.com](https://vercel.com) and log in with GitHub.
3. Click **Add New Project** and select your `PressPulse` repository.
4. Vercel automatically detects Vite:
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
5. Click **Deploy**.
6. *(Optional)* For client-side React Router rewrites on Vercel, ensure a `vercel.json` file is present (already configured below).

```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

---

## 📝 Demonstration Notice
All news headlines, journalistic reporting, author bylines, and images featured within **PressPulse** represent simulated demonstration media curated specifically to showcase frontend engineering, digital layout design, and publishing workflows for portfolio evaluation.

---

## 👨‍💻 Author
Developed as a showcase portfolio application for digital media engineering and frontend development internships.
