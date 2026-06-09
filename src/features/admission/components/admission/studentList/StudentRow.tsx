import { Eye } from 'lucide-react';

interface StudentRowProps {
  student: any;
  avatarColor: string;
  onViewProfile: (student: any) => void;
}

export const StudentRow = ({ student, avatarColor, onViewProfile }: StudentRowProps) => {
  return (
    <tr 
      onClick={() => onViewProfile(student)}
      className="hover:bg-indigo-50/20 transition-colors cursor-pointer group border-b border-slate-100/60"
    >
      <td className="px-6 py-3.5">
        <div className="flex items-center gap-3">
          <div className={`w-8 h-8 rounded-lg ${avatarColor} flex items-center justify-center flex-shrink-0 shadow-xs`}>
            <span className="text-white text-xs font-bold">{student.firstName[0]}{student.lastName[0]}</span>
          </div>
          <div>
            <p className="font-semibold text-slate-800 group-hover:text-indigo-600 transition-colors">
              {student.firstName} {student.lastName}
            </p>
            <p className="text-[11px] text-slate-400 font-mono mt-0.5">{student.admissionNumber}</p>
          </div>
        </div>
      </td>
      
      <td className="px-6 py-3.5">
        <span className="text-xs font-semibold text-slate-600 capitalize">{student.classLevel.replace('-',' ')}</span>
      </td>
      
      <td className="px-6 py-3.5">
        <span className={`text-[10px] font-bold px-2 py-1 rounded-md ${
          student.studentType === 'day' ? 'bg-blue-50 text-blue-700' : 'bg-violet-50 text-violet-700'
        }`}>
          {student.studentType === 'day' ? '🏠 Day' : '🏢 Boarding'}
        </span>
      </td>
      
      <td className="px-6 py-3.5">
        <span className={`text-[10px] font-bold px-2 py-1 rounded-md capitalize ${
          student.status === 'active' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
        }`}>
          {student.status}
        </span>
      </td>
      
      <td className="px-6 py-3.5 text-right">
        <button 
          onClick={(e) => {
            e.stopPropagation(); // Stops double execution with row onClick
            onViewProfile(student);
          }}
          className="p-1.5 rounded-lg border border-slate-100 bg-slate-50 text-slate-400 group-hover:text-indigo-600 group-hover:border-indigo-100 group-hover:bg-indigo-50/50 transition-all inline-flex items-center justify-center shadow-xs active:scale-95"
          title="View full configuration file"
        >
          <Eye size={15} />
        </button>
      </td>
    </tr>
  );
};