import { ArrowRight } from 'lucide-react';

interface StudentRowProps {
  student: any;
  onClick: () => void;
}

export const StudentRow = ({ student, onClick }: StudentRowProps) => {
  const colors = ['bg-indigo-500', 'bg-violet-500', 'bg-emerald-500', 'bg-rose-500', 'bg-amber-500', 'bg-sky-500'];
  const color = colors[(student.firstName?.charCodeAt(0) ?? 0) % colors.length];

  return (
    <div
      onClick={onClick}
      className="flex items-center gap-4 py-3 px-4 rounded-xl hover:bg-slate-50 cursor-pointer transition-all group"
    >
      <div className={`w-9 h-9 rounded-xl ${color} flex items-center justify-center flex-shrink-0`}>
        <span className="text-white text-xs font-bold">
          {student.firstName?.charAt(0)}{student.lastName?.charAt(0)}
        </span>
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-slate-800 truncate">
          {student.firstName} {student.lastName}
        </p>
        <p className="text-xs text-slate-400">
          {student.admissionNumber} · {student.classLevel?.replace('-', ' ')}
        </p>
      </div>
      <div className="flex items-center gap-2">
        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
          student.status === 'active' ? 'bg-emerald-100 text-emerald-700' : 'bg-yellow-100 text-yellow-700'
        }`}>
          {student.status}
        </span>
        <ArrowRight size={14} className="text-slate-300 group-hover:text-indigo-500 transition-colors" />
      </div>
    </div>
  );
};