import { ArrowLeft, Edit2, Trash2 } from 'lucide-react';

interface ProfileHeaderProps {
  onBack: () => void;
  onEdit: () => void;
  onDeleteClick: () => void;
}

export const ProfileHeader = ({ onBack, onEdit, onDeleteClick }: ProfileHeaderProps) => {
  return (
    <div className="flex items-center justify-between mb-6">
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-slate-500 hover:text-slate-800 text-sm font-semibold transition-colors cursor-pointer"
      >
        <ArrowLeft size={16} /> Back to Students
      </button>
      <div className="flex gap-2">
        <button
          onClick={onEdit}
          className="flex items-center gap-1.5 px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-xl text-xs font-semibold hover:bg-slate-50 transition-all shadow-xs cursor-pointer"
        >
          <Edit2 size={13} /> Edit
        </button>
        <button
          onClick={onDeleteClick}
          className="flex items-center gap-1.5 px-4 py-2 bg-rose-50 border border-rose-200 text-rose-600 rounded-xl text-xs font-semibold hover:bg-rose-100 transition-all shadow-xs cursor-pointer"
        >
          <Trash2 size={13} /> Delete
        </button>
      </div>
    </div>
  );
};