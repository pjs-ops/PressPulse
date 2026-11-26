import { FileText, CheckCircle2, Clock, Layers } from 'lucide-react';

interface DashboardStatsProps {
  totalArticles: number;
  publishedCount: number;
  draftCount: number;
  categoriesCount: number;
}

export function DashboardStats({
  totalArticles,
  publishedCount,
  draftCount,
  categoriesCount,
}: DashboardStatsProps) {
  const stats = [
    {
      label: 'Total Articles',
      value: totalArticles,
      icon: FileText,
      color: 'text-blue-600 dark:text-blue-400',
      bg: 'bg-white dark:bg-[#1C1C1C] border-[#E5E2DA] dark:border-[#2D2D2D]',
      accentBg: 'bg-blue-50 dark:bg-blue-950/40',
    },
    {
      label: 'Published Stories',
      value: publishedCount,
      icon: CheckCircle2,
      color: 'text-emerald-600 dark:text-emerald-400',
      bg: 'bg-white dark:bg-[#1C1C1C] border-[#E5E2DA] dark:border-[#2D2D2D]',
      accentBg: 'bg-emerald-50 dark:bg-emerald-950/40',
    },
    {
      label: 'Draft Revisions',
      value: draftCount,
      icon: Clock,
      color: 'text-amber-600 dark:text-amber-400',
      bg: 'bg-white dark:bg-[#1C1C1C] border-[#E5E2DA] dark:border-[#2D2D2D]',
      accentBg: 'bg-amber-50 dark:bg-amber-950/40',
    },
    {
      label: 'Active Desks',
      value: categoriesCount,
      icon: Layers,
      color: 'text-[#8B1E2D] dark:text-[#E5485E]',
      bg: 'bg-white dark:bg-[#1C1C1C] border-[#E5E2DA] dark:border-[#2D2D2D]',
      accentBg: 'bg-[#8B1E2D]/10 dark:bg-[#8B1E2D]/20',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className={`p-5 rounded-lg border ${stat.bg} transition-all duration-300 hover:shadow-sm`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#666666] dark:text-[#999999]">
              {stat.label}
            </span>
            <div className={`p-2 rounded ${stat.accentBg}`}>
              <stat.icon className={`w-4 h-4 ${stat.color}`} />
            </div>
          </div>
          <p className="mt-3 font-serif text-3xl font-bold text-[#1F1F1F] dark:text-[#F5F5F5]">
            {stat.value}
          </p>
        </div>
      ))}
    </div>
  );
}
