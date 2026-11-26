import { useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { Newspaper, Globe, Mail, Share2, Rss, Radio, Send } from 'lucide-react';

const QUICK_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Reading Library', href: '/bookmarks' },
  { label: 'Admin CMS Desk', href: '/dashboard' },
  { label: 'About Editorial', href: '#' },
  { label: 'Privacy Policy', href: '#' },
] as const;

const CATEGORY_LINKS = [
  { slug: 'politics', label: 'Politics' },
  { slug: 'technology', label: 'Technology' },
  { slug: 'business', label: 'Business' },
  { slug: 'entertainment', label: 'Entertainment' },
  { slug: 'sports', label: 'Sports' },
  { slug: 'maharashtra', label: 'Maharashtra' },
] as const;

const SOCIAL_LINKS = [
  { icon: Globe, label: 'Global Network', href: '#' },
  { icon: Share2, label: 'Social Channels', href: '#' },
  { icon: Rss, label: 'RSS News Feed', href: '#' },
  { icon: Radio, label: 'Podcast Broadcast', href: '#' },
  { icon: Mail, label: 'Editorial Desk', href: '#' },
] as const;

export function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletterSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      if (email.trim()) {
        setSubscribed(true);
        setEmail('');
        setTimeout(() => setSubscribed(false), 3000);
      }
    },
    [email],
  );

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#F0EDE4] dark:bg-[#0E0E0E] text-[#1F1F1F] dark:text-[#D5D5D5] border-t border-[#E5E2DA] dark:border-[#2D2D2D] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand column */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4 group">
              <Newspaper className="w-6 h-6 text-[#8B1E2D] transition-transform duration-300 group-hover:scale-110" />
              <span className="font-serif text-xl font-bold text-[#1F1F1F] dark:text-[#F5F5F5] tracking-tight">
                Press<span className="text-[#8B1E2D]">Pulse</span>
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#8B1E2D] ml-0.5 mb-1 animate-pulse" />
              </span>
            </Link>
            <p className="text-sm text-[#555555] dark:text-[#A0A0A0] leading-relaxed mb-5 max-w-xs">
              Your authoritative daily dispatch for investigative reporting, breaking news, policy insights, and regional culture.
            </p>
            {/* Social / Channel icons */}
            <div className="flex items-center gap-3">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  title={social.label}
                  className="p-2 rounded bg-[#E2DFD6] dark:bg-[#1E1E1E] text-[#1F1F1F] dark:text-[#E0E0E0] hover:bg-[#8B1E2D] hover:text-white dark:hover:bg-[#8B1E2D] transition-colors duration-200"
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-serif text-base font-semibold text-[#1F1F1F] dark:text-[#F5F5F5] mb-4">Quick Links</h4>
            <ul className="space-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="text-sm text-[#555555] dark:text-[#A0A0A0] hover:text-[#8B1E2D] dark:hover:text-[#E5485E] transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-serif text-base font-semibold text-[#1F1F1F] dark:text-[#F5F5F5] mb-4">News Desks</h4>
            <ul className="space-y-2.5">
              {CATEGORY_LINKS.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    to={`/category/${cat.slug}`}
                    className="text-sm text-[#555555] dark:text-[#A0A0A0] hover:text-[#8B1E2D] dark:hover:text-[#E5485E] transition-colors duration-200"
                  >
                    {cat.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-serif text-base font-semibold text-[#1F1F1F] dark:text-[#F5F5F5] mb-4">Morning Briefing</h4>
            <p className="text-sm text-[#555555] dark:text-[#A0A0A0] mb-4 leading-relaxed">
              Stay ahead with curated headlines, breaking news alerts, and deep-dive investigations.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="editor@presspulse.in"
                required
                className="flex-1 min-w-0 px-3 py-2 text-sm bg-white dark:bg-[#1A1A1A] border border-[#E5E2DA] dark:border-[#2D2D2D] rounded text-[#1F1F1F] dark:text-[#F5F5F5] placeholder-[#888888] outline-none focus:border-[#8B1E2D] transition-colors duration-200"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="px-3 py-2 bg-[#8B1E2D] text-white rounded hover:bg-[#A0283D] transition-colors duration-200 flex-shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
            {subscribed && (
              <p className="mt-2 text-xs text-emerald-600 dark:text-emerald-400 font-medium">
                Thanks for subscribing to the Morning Briefing!
              </p>
            )}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-[#E5E2DA] dark:border-[#2D2D2D] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#777777] dark:text-[#888888]">
            &copy; {currentYear} PressPulse &mdash; Digital Media &amp; News Publishing Platform. All rights reserved.
          </p>
          <p className="text-xs text-[#777777] dark:text-[#888888] italic">
            Portfolio Demonstration &mdash; Built for Digital Media Internship
          </p>
        </div>
      </div>
    </footer>
  );
}
