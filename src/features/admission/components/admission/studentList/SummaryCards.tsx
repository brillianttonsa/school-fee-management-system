import { Users, CheckCircle, AlertCircle, Home, Building2, BookOpen } from 'lucide-react';

interface SummaryCardsProps {
  filteredStudents: any[];
  rawStudentsCount: number;
}

/* ─── Micro Summary Card Wrapper ─── */
const Card = ({ label, value, icon: Icon, color }: { label: string; value: number | string; icon: React.ElementType; color: string }) => {
  const colorMap: Record<string, string> = {
    indigo: 'bg-indigo-50 text-indigo-600 border-indigo-100',
    emerald:'bg-emerald-50 text-emerald-600 border-emerald-100',
    blue:   'bg-blue-50 text-blue-600 border-blue-100',
    violet: 'bg-violet-50 text-violet-700 border-violet-100',
    rose:   'bg-rose-50 text-rose-600 border-rose-100',
    amber:  'bg-amber-50 text-amber-600 border-amber-100',
  };

  return (
    <div className={`rounded-xl border p-4 flex items-center gap-3 ${colorMap[color] || 'bg-slate-50'}`}>
      <div className="w-9 h-9 rounded-lg bg-white/90 flex items-center justify-center flex-shrink-0 shadow-xs">
        <Icon size={16} />
      </div>
      <div>
        <p className="text-lg font-bold leading-tight text-slate-800">{value}</p>
        <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500 opacity-80">{label}</p>
      </div>
    </div>
  );
};

/* ─── Master Row Orchestrator ─── */
export const SummaryCards = ({ filteredStudents, rawStudentsCount }: SummaryCardsProps) => {
  const total    = filteredStudents.length;
  const active   = filteredStudents.filter((s) => s.status === 'active').length;
  const inactive = filteredStudents.filter((s) => s.status === 'inactive').length;
  const day      = filteredStudents.filter((s) => s.studentType === 'day').length;
  const boarding = filteredStudents.filter((s) => s.studentType === 'boarding').length;
  const classes  = new Set(filteredStudents.map((s) => s.classLevel)).size;

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-6">
      <Card label="Showing"    value={`${total}/${rawStudentsCount}`} icon={Users}       color="indigo" />
      <Card label="Active"     value={active}                         icon={CheckCircle} color="emerald" />
      <Card label="Inactive"   value={inactive}                       icon={AlertCircle} color="rose" />
      <Card label="Day"        value={day}                            icon={Home}        color="blue" />
      <Card label="Boarding"   value={boarding}                       icon={Building2}   color="violet" />
      <Card label="Classes"    value={classes}                        icon={BookOpen}    color="amber" />
    </div>
  );
};