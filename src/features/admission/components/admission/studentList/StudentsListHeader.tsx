import { Download, Plus } from 'lucide-react';

interface StudentsListHeaderProps {
  onExportCSV: () => void;
}

export const StudentsListHeader = ({ onExportCSV }: { onExportCSV: () => void }) => {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
      <div>
        <h1 className="text-xl font-bold text-slate-800">Student Admissions</h1>
        <p className="text-sm text-slate-500 mt-0.5">Filter, configure, and manage system enrollment records</p>
      </div>
      
      <div className="flex items-center justify-between gap-2.5">
        {/* CSV Downloader */}
        <button
          onClick={onExportCSV}
          className="flex items-center gap-2 px-4 py-2.5 border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 rounded-xl text-xs font-bold transition-all active:scale-95 shadow-xs cursor-pointer"
        >
          <Download size={14} /> Export CSV
        </button>
        
        {/* Registration Trigger Route Link */}
        <button
          onClick={() => window.location.href = '/admission/form'}
          className="flex items-center gap-1.5 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold transition-all active:scale-95 shadow-md shadow-indigo-100 cursor-pointer"
        >
          <Plus size={14} /> Register Student
        </button>
      </div>
    </div>
  );
};