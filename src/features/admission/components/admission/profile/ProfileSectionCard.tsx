import type { ElementType, ReactNode } from 'react';

interface SectionCardProps {
  icon: ElementType;
  title: string;
  accent?: 'indigo' | 'emerald' | 'blue' | 'violet';
  children: ReactNode;
}

export const InfoPair = ({ label, value }: { label: string; value?: string }) =>
  value ? (
    <div>
      <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1">{label}</p>
      <p className="text-sm font-semibold text-slate-800 capitalize">{value}</p>
    </div>
  ) : null;

export const ProfileSectionCard = ({ icon: Icon, title, accent = 'indigo', children }: SectionCardProps) => {
  const accents = {
    indigo: 'bg-indigo-100 text-indigo-600',
    emerald: 'bg-emerald-100 text-emerald-600',
    blue: 'bg-blue-100 text-blue-600',
    violet: 'bg-violet-100 text-violet-600',
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-xs overflow-hidden">
      <div className="flex items-center gap-3 px-6 py-4 border-b border-slate-100">
        <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${accents[accent]}`}>
          <Icon size={16} />
        </div>
        <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wider">{title}</h3>
      </div>
      <div className="p-6">{children}</div>
    </div>
  );
};