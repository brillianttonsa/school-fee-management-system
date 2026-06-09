import { BookOpen } from 'lucide-react';

interface AcademicStepProps {
  form: any;
  set: (field: string, value: any) => void;
  inputCls: string;
  CLASS_LEVELS: string[];
  Field: React.ComponentType<any>;
  SectionTitle: React.ComponentType<any>;
}

export const AcademicStep = ({ form, set, inputCls, CLASS_LEVELS, Field, SectionTitle }: AcademicStepProps) => (
  <div className="space-y-5">
    <SectionTitle icon={BookOpen} title="Academic Placement" />
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
      <Field label="Class Level" required>
        <select className={inputCls} value={form.classLevel} onChange={(e) => set('classLevel', e.target.value)}>
          <option value="">Select class</option>
          {CLASS_LEVELS.map((c) => (
            <option key={c} value={c.toLowerCase().replace(' ', '-')}>{c}</option>
          ))}
        </select>
      </Field>
      <Field label="Student Type" required>
        <div className="grid grid-cols-2 gap-3 mt-1">
          {(['day', 'boarding'] as const).map((t) => (
            <button 
              key={t} 
              type="button" 
              onClick={() => set('studentType', t)}
              className={`py-2.5 rounded-xl border-2 text-sm font-semibold transition-all cursor-pointer ${
                form.studentType === t
                  ? 'border-indigo-500 bg-indigo-50 text-indigo-700'
                  : 'border-slate-200 text-slate-600 hover:border-slate-300'
              }`}
            >
              {t === 'day' ? '🏠 Day Scholar' : '🏢 Boarding'}
            </button>
          ))}
        </div>
      </Field>
    </div>
    <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 text-amber-700 text-sm">
      Ensure the class level matches the student's academic background and age.
    </div>
  </div>
);