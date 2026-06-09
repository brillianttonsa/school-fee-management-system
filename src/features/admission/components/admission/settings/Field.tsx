interface FieldProps {
  label: string;
  hint?: string;
  children: React.ReactNode;
}

export const Field = ({ label, hint, children }: FieldProps) => (
  <div>
    <label className="block text-xs font-semibold uppercase tracking-widest text-slate-500 mb-2">
      {label}
    </label>
    {children}
    {hint && <p className="text-xs text-slate-400 mt-1.5">{hint}</p>}
  </div>
);

export const inputCls = 'w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 text-sm placeholder:text-slate-400 focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 transition-all';