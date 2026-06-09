import { User, Mail, MapPin, Phone } from 'lucide-react';

export const GuardianCard = ({ guardian, isPrimary }: { guardian: any; isPrimary?: boolean }) => (
  <div className={`rounded-xl border p-4 ${isPrimary ? 'border-indigo-200 bg-indigo-50/40' : 'border-slate-200'}`}>
    <div className="flex items-center justify-between mb-3">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center">
          <User size={14} className="text-indigo-600" />
        </div>
        <div>
          <p className="text-sm font-bold text-slate-800">{guardian.name}</p>
          <p className="text-xs text-slate-500 capitalize">{guardian.relationship}</p>
        </div>
      </div>
      {isPrimary && (
        <span className="text-[10px] font-bold uppercase tracking-widest bg-indigo-100 text-indigo-600 px-2 py-1 rounded-full">
          Primary
        </span>
      )}
    </div>
    <div className="space-y-1.5">
      <div className="flex items-center gap-2 text-xs text-slate-600">
        <Phone size={12} className="text-slate-400" />
        {guardian.primaryPhone}
        {guardian.secondaryPhone && <span className="text-slate-400">/ {guardian.secondaryPhone}</span>}
      </div>
      <div className="flex items-center gap-2 text-xs text-slate-600">
        <Mail size={12} className="text-slate-400" />
        {guardian.email}
      </div>
      {guardian.address && (
        <div className="flex items-center gap-2 text-xs text-slate-600">
          <MapPin size={12} className="text-slate-400" />
          {guardian.address}
        </div>
      )}
    </div>
  </div>
);