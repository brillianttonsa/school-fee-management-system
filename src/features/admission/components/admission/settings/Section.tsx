interface SectionProps {
  icon: React.ElementType;
  title: string;
  description: string;
  color: string;
  children: React.ReactNode;
}

export const Section = ({ icon: Icon, title, description, color, children }: SectionProps) => {
  const colors: Record<string, string> = {
    indigo: 'bg-indigo-100 text-indigo-600',
    blue:   'bg-blue-100 text-blue-600',
    violet: 'bg-violet-100 text-violet-600',
    emerald:'bg-emerald-100 text-emerald-600',
    rose:   'bg-rose-100 text-rose-600',
    amber:  'bg-amber-100 text-amber-600',
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
      <div className="flex items-center gap-4 px-6 py-5 border-b border-slate-100">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${colors[color] || colors.indigo}`}>
          <Icon size={18} />
        </div>
        <div>
          <h3 className="text-sm font-bold text-slate-800">{title}</h3>
          <p className="text-xs text-slate-500 mt-0.5">{description}</p>
        </div>
      </div>
      <div className="p-6">{children}</div>
    </div>
  );
};