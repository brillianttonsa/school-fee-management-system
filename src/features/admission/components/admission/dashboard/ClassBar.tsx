interface ClassBarProps {
  label: string;
  count: number;
  total: number;
  color: string;
}

export const ClassBar = ({ label, count, total, color }: ClassBarProps) => (
  <div>
    <div className="flex items-center justify-between mb-1">
      <span className="text-xs font-semibold text-slate-600 capitalize">{label.replace('-', ' ')}</span>
      <span className="text-xs font-bold text-slate-800">{count}</span>
    </div>
    <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
      <div
        className={`h-2 rounded-full ${color} transition-all duration-700`}
        style={{ width: `${total > 0 ? (count / total) * 100 : 0}%` }}
      />
    </div>
  </div>
);