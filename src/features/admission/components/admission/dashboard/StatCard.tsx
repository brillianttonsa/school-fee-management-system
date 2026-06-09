import { TrendingUp, TrendingDown } from 'lucide-react';

interface StatCardProps {
  label: string;
  value: string | number;
  sub?: string;
  icon: React.ElementType;
  color: string;
  trend?: string;
  trendUp?: boolean;
}

export const StatCard = ({ label, value, sub, icon: Icon, color, trend, trendUp }: StatCardProps) => {
  const colors: Record<string, { bg: string; icon: string; badge: string }> = {
    indigo: { bg: 'bg-indigo-50',  icon: 'bg-indigo-100 text-indigo-600',  badge: 'text-indigo-600' },
    emerald:{ bg: 'bg-emerald-50', icon: 'bg-emerald-100 text-emerald-600', badge: 'text-emerald-600' },
    violet: { bg: 'bg-violet-50',  icon: 'bg-violet-100 text-violet-600',  badge: 'text-violet-600' },
    amber:  { bg: 'bg-amber-50',   icon: 'bg-amber-100 text-amber-600',    badge: 'text-amber-600' },
    rose:   { bg: 'bg-rose-50',    icon: 'bg-rose-100 text-rose-600',      badge: 'text-rose-600' },
    blue:   { bg: 'bg-blue-50',    icon: 'bg-blue-100 text-blue-600',      badge: 'text-blue-600' },
  };

  const c = colors[color] || colors.indigo;

  return (
    <div className={`${c.bg} rounded-2xl p-5 border border-white shadow-xs`}>
      <div className="flex items-start justify-between mb-4">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${c.icon}`}>
          <Icon size={18} />
        </div>
        {trend && (
          <div className={`flex items-center gap-1 text-xs font-semibold ${trendUp ? 'text-emerald-600' : 'text-rose-500'}`}>
            {trendUp ? <TrendingUp size={13} /> : <TrendingDown size={13} />}
            {trend}
          </div>
        )}
      </div>
      <p className="text-2xl font-bold text-slate-800 mb-0.5">{value}</p>
      <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{label}</p>
      {sub && <p className="text-xs text-slate-400 mt-1">{sub}</p>}
    </div>
  );
};