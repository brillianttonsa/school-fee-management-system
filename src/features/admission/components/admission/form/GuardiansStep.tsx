import { Users, Plus, X } from 'lucide-react';

interface GuardiansStepProps {
  form: any;
  setForm: React.Dispatch<React.SetStateAction<any>>;
  setGuardian: (id: string, field: string, value: any) => void;
  addGuardian: () => void;
  removeGuardian: (id: string) => void;
  inputCls: string;
  Field: React.ComponentType<any>;
  SectionTitle: React.ComponentType<any>;
}

export const GuardiansStep = ({ form, setForm, setGuardian, addGuardian, removeGuardian, inputCls, Field, SectionTitle }: GuardiansStepProps) => (
  <div className="space-y-5">
    <div className="flex items-center justify-between">
      <SectionTitle icon={Users} title="Guardians / Next of Kin" />
      {form.guardians.length < 4 && (
        <button 
          type="button" 
          onClick={addGuardian}
          className="flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:text-indigo-700 bg-indigo-50 hover:bg-indigo-100 px-3 py-2 rounded-lg transition-all -mt-4 cursor-pointer"
        >
          <Plus size={14} /> Add Guardian
        </button>
      )}
    </div>
    {form.guardians.map((g: any, idx: number) => (
      <div key={g.id} className="border border-slate-200 rounded-xl overflow-hidden">
        <div className={`flex items-center justify-between px-4 py-3 ${g.isPrimary ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600'}`}>
          <div className="flex items-center gap-2">
            <Users size={13} />
            <span className="text-xs font-bold uppercase tracking-widest">
              {g.isPrimary ? 'Primary Guardian' : `Guardian ${idx + 1}`}
            </span>
          </div>
          <div className="flex items-center gap-2">
            {!g.isPrimary && (
              <button 
                type="button"
                onClick={() => setForm((p: any) => ({ ...p, guardians: p.guardians.map((gg: any) => ({ ...gg, isPrimary: gg.id === g.id })) }))}
                className="text-xs bg-white/20 hover:bg-white/30 px-2 py-1 rounded-lg cursor-pointer"
              >
                Set Primary
              </button>
            )}
            {form.guardians.length > 1 && (
              <button type="button" onClick={() => removeGuardian(g.id)} className="hover:text-rose-400 transition-colors cursor-pointer">
                <X size={14} />
              </button>
            )}
          </div>
        </div>
        <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Full Name" required>
            <input className={inputCls} value={g.name} onChange={(e) => setGuardian(g.id, 'name', e.target.value)} placeholder="Guardian's full name" />
          </Field>
          <Field label="Relationship" required>
            <select className={inputCls} value={g.relationship} onChange={(e) => setGuardian(g.id, 'relationship', e.target.value)}>
              <option value="">Select</option>
              {['father','mother','uncle','aunt','other'].map((r) => (
                <option key={r} value={r}>{r.charAt(0).toUpperCase() + r.slice(1)}</option>
              ))}
            </select>
          </Field>
          <Field label="Primary Phone" required>
            <input className={inputCls} type="tel" value={g.primaryPhone} onChange={(e) => setGuardian(g.id, 'primaryPhone', e.target.value)} placeholder="+255..." />
          </Field>
          <Field label="Secondary Phone" optional>
            <input className={inputCls} type="tel" value={g.secondaryPhone || ''} onChange={(e) => setGuardian(g.id, 'secondaryPhone', e.target.value)} placeholder="+255..." />
          </Field>
          <Field label="Email Address" required>
            <input className={inputCls} type="email" value={g.email} onChange={(e) => setGuardian(g.id, 'email', e.target.value)} placeholder="guardian@example.com" />
          </Field>
          <Field label="Physical Address" optional>
            <input className={inputCls} value={g.address || ''} onChange={(e) => setGuardian(g.id, 'address', e.target.value)} placeholder="Guardian's residential address" />
          </Field>
        </div>
      </div>
    ))}
  </div>
);