import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';

export function NotFoundPage() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <h1 className="font-serif text-8xl font-bold text-[#8B1E2D] dark:text-[#E5485E] mb-4">
          404
        </h1>
        <h2 className="font-serif text-2xl font-semibold text-[#1F1F1F] dark:text-[#F5F5F5] mb-3">
          Page Not Found
        </h2>
        <p className="text-[#555555] dark:text-[#A5A5A5] mb-8 leading-relaxed">
          The page you are looking for might have been removed, had its name
          changed, or is temporarily unavailable.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 bg-[#8B1E2D] text-white rounded font-medium hover:bg-[#A0283D] transition-colors duration-200"
        >
          <Home size={18} />
          Return to Headlines
        </Link>
      </div>
    </div>
  );
}
