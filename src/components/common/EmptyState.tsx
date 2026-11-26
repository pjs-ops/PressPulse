import { FileText } from 'lucide-react';
import type { ReactNode } from 'react';

interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function EmptyState({
  icon,
  title,
  description,
  actionLabel,
  onAction,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      {/* Icon */}
      <div className="mb-5 text-[#888888] dark:text-[#A0A0A0]">
        {icon ?? <FileText className="w-12 h-12 stroke-[1.5]" />}
      </div>

      {/* Title */}
      <h3 className="font-serif text-xl font-bold text-[#1F1F1F] dark:text-[#F5F5F5] mb-2">
        {title}
      </h3>

      {/* Description */}
      <p className="text-sm text-[#666666] dark:text-[#AAAAAA] max-w-sm leading-relaxed">
        {description}
      </p>

      {/* Action Button */}
      {actionLabel && onAction && (
        <button
          onClick={onAction}
          className="mt-6 px-5 py-2.5 text-sm font-medium text-white bg-[#8B1E2D] rounded hover:bg-[#A0283D] transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#8B1E2D] focus:ring-offset-2 dark:focus:ring-offset-[#121212]"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
