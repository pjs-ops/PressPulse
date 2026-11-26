import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell } from 'recharts';
import type { Article } from '../../types';

interface CategoryChartProps {
  articles: Article[];
}

const CATEGORY_COLORS: Record<string, string> = {
  Politics: '#2563EB',
  Technology: '#059669',
  Business: '#D97706',
  Entertainment: '#9333EA',
  Sports: '#E11D48',
  Maharashtra: '#EA580C',
};

export function CategoryChart({ articles }: CategoryChartProps) {
  const categoryCounts: Record<string, number> = {
    Politics: 0,
    Technology: 0,
    Business: 0,
    Entertainment: 0,
    Sports: 0,
    Maharashtra: 0,
  };

  articles.forEach((a) => {
    const key = a.category.charAt(0).toUpperCase() + a.category.slice(1);
    if (categoryCounts[key] !== undefined) {
      categoryCounts[key] += 1;
    }
  });

  const chartData = Object.entries(categoryCounts).map(([name, count]) => ({
    name,
    count,
  }));

  return (
    <div className="bg-white dark:bg-[#1C1C1C] border border-[#E5E2DA] dark:border-[#2D2D2D] rounded-lg p-5 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-serif text-lg font-bold text-[#1F1F1F] dark:text-[#F5F5F5]">
            Editorial Distribution by Desk
          </h3>
          <p className="text-xs text-[#666666] dark:text-[#999999]">
            Volume of articles across news desks and editorial categories
          </p>
        </div>
      </div>

      <div className="w-full h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 20 }}>
            <XAxis
              dataKey="name"
              stroke="#888888"
              fontSize={12}
              tickLine={false}
              axisLine={{ stroke: '#E5E2DA' }}
            />
            <YAxis
              stroke="#888888"
              fontSize={12}
              tickLine={false}
              axisLine={{ stroke: '#E5E2DA' }}
              allowDecimals={false}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1C1C1C',
                border: '1px solid #2D2D2D',
                borderRadius: '6px',
                color: '#FFFFFF',
                fontSize: '12px',
              }}
              cursor={{ fill: 'rgba(139, 30, 45, 0.08)' }}
            />
            <Bar dataKey="count" radius={[4, 4, 0, 0]}>
              {chartData.map((entry) => (
                <Cell key={`cell-${entry.name}`} fill={CATEGORY_COLORS[entry.name] || '#8B1E2D'} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
