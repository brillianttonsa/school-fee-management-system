import { ChevronRight } from 'lucide-react';

interface TabButtonProps {
  label: string;
  icon: React.ElementType;
  active: boolean;
  onClick: () => void;
}

export const TabButton = ({ label, icon: Icon, active, onClick }: TabButtonProps) => (
  <button
    type="button"
    onClick={onClick}
    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all text-left cursor-pointer ${
      active
        ? 'bg-indigo-600 text-white shadow-sm'
        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-800'
    }`}
  >
    <Icon size={16} className="flex-shrink-0" />
    {label}
    {!active && <ChevronRight size={14} className="ml-auto text-slate-400" />}
  </button>
);