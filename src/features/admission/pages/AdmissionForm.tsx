import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStudents } from '../hooks/useStudents';
import { User, BookOpen, MapPin, Users, Eye, ChevronRight, ChevronLeft, CheckCircle, AlertCircle } from 'lucide-react';

// Isolated Step View Core Imports
import { StudentInfoStep } from '../components/admission/form/StudentInfoStep';
import { AcademicStep } from '../components/admission/form/AcademicStep';
import { AddressStep } from '../components/admission/form/AddressStep';
import { GuardiansStep } from '../components/admission/form/GuardiansStep';
import { PreviewStep } from '../components/admission/form/PreviewStep';

interface GuardianData {
  id: string;
  name: string;
  relationship: 'father' | 'mother' | 'uncle' | 'aunt' | 'other' | '';
  primaryPhone: string;
  secondaryPhone?: string;
  email: string;
  address?: string;
  isPrimary: boolean;
}

interface StudentFormData {
  firstName: string;
  lastName: string;
  gender: 'male' | 'female' | 'other' | '';
  dateOfBirth: string;
  classLevel: string;
  studentType: 'day' | 'boarding' | '';
  city: string;
  streetAddress: string;
  postalCode?: string;
  guardians: GuardianData[];
}

const CLASS_LEVELS = [
  'Nursery','Pre-Primary','Class 1','Class 2','Class 3','Class 4',
  'Class 5','Class 6','Class 7','Class 8','Class 9','Class 10',
  'Class 11','Class 12',
];

const emptyGuardian = (): GuardianData => ({
  id: crypto.randomUUID(),
  name: '', relationship: '', primaryPhone: '',
  secondaryPhone: '', email: '', address: '', isPrimary: false,
});

const STEPS = [
  { label: 'Student Info', icon: User },
  { label: 'Academic',     icon: BookOpen },
  { label: 'Address',      icon: MapPin },
  { label: 'Guardians',    icon: Users },
  { label: 'Preview',      icon: Eye },
];

/* ─── Atomic UI Form Components ─── */
const Field = ({ label, required, optional, children }: any) => (
  <div>
    <label className="block text-xs font-semibold uppercase tracking-widest text-slate-500 mb-2">
      {label}
      {required && <span className="text-rose-500 ml-1">*</span>}
      {optional && <span className="text-slate-400 ml-1 normal-case tracking-normal font-normal">(optional)</span>}
    </label>
    {children}
  </div>
);

const SectionTitle = ({ icon: Icon, title }: any) => (
  <div className="flex items-center gap-3 mb-6">
    <div className="w-8 h-8 rounded-lg bg-indigo-100 flex items-center justify-center">
      <Icon size={16} className="text-indigo-600" />
    </div>
    <h2 className="text-base font-bold text-slate-800">{title}</h2>
  </div>
);

const PreviewRow = ({ label, value }: any) => value ? (
  <div className="flex justify-between py-2 border-b border-slate-100 last:border-0">
    <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">{label}</span>
    <span className="text-sm text-slate-800 font-medium text-right max-w-[60%]">{value}</span>
  </div>
) : null;

const PreviewSection = ({ title, color, children }: any) => {
  const colorMap: Record<string, string> = {
    indigo: 'border-indigo-200 bg-indigo-50/40',
    violet: 'border-violet-200 bg-violet-50/40',
    blue:   'border-blue-200 bg-blue-50/40',
    emerald:'border-emerald-200 bg-emerald-50/40',
  };
  return (
    <div className={`rounded-xl border p-4 ${colorMap[color] ?? ''}`}>
      <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-3">{title}</p>
      {children}
    </div>
  );
};

export const AdmissionForm = () => {
  const [step, setStep] = useState(0);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();
  const { createStudent, loading } = useStudents();

  const [form, setForm] = useState<StudentFormData>({
    firstName: '', lastName: '', gender: '', dateOfBirth: '',
    classLevel: '', studentType: '',
    city: '', streetAddress: '', postalCode: '',
    guardians: [{ ...emptyGuardian(), isPrimary: true }],
  });

  const set = (field: keyof StudentFormData, value: unknown) =>
    setForm((p) => ({ ...p, [field]: value }));

  const setGuardian = (id: string, field: keyof GuardianData, value: unknown) =>
    setForm((p) => ({
      ...p,
      guardians: p.guardians.map((g) => (g.id === id ? { ...g, [field]: value } : g)),
    }));

  const addGuardian = () => {
    if (form.guardians.length >= 4) return;
    setForm((p) => ({ ...p, guardians: [...p.guardians, emptyGuardian()] }));
  };

  const removeGuardian = (id: string) => {
    if (form.guardians.length <= 1) return;
    setForm((p) => ({
      ...p,
      guardians: p.guardians.filter((g) => g.id !== id).map((g, i) => ({ ...g, isPrimary: i === 0 })),
    }));
  };

  const validate = (s: number): boolean => {
    switch (s) {
      case 0: return !!(form.firstName && form.lastName && form.gender && form.dateOfBirth);
      case 1: return !!(form.classLevel && form.studentType);
      case 2: return !!(form.city && form.streetAddress);
      case 3: return form.guardians.every((g) => g.name && g.relationship && g.primaryPhone && g.email);
      default: return true;
    }
  };

  const next = () => {
    if (validate(step)) { setError(''); setStep((s) => s + 1); }
    else setError('Please fill all required fields before continuing.');
  };
  const prev = () => { setError(''); setStep((s) => s - 1); };

  const handleSubmit = async () => {
    setError('');
    const primary = form.guardians.find((g) => g.isPrimary) || form.guardians;
    const payload = {
      ...form,
      guardianName: primary.name, relationship: primary.relationship,
      primaryPhone: primary.primaryPhone, secondaryPhone: primary.secondaryPhone,
      guardianEmail: primary.email, guardianAddress: primary.address,
      additionalGuardians: form.guardians.slice(1),
    };
    const res = await createStudent(payload as any);
    if (res.success) {
      setSuccess('Student admitted successfully!');
      setTimeout(() => navigate('/admission/students'), 2000);
    } else {
      setError(res.message || 'Failed to admit student');
    }
  };

  const progress = (step / (STEPS.length - 1)) * 100;
  const inputCls = 'w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 text-sm placeholder:text-slate-400 focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 transition-all';

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="mb-6">
        <h1 className="text-xl font-bold text-slate-800">New Student Admission</h1>
        <p className="text-sm text-slate-500 mt-0.5">Complete all sections to register a new student</p>
      </div>

      <div className="max-w-3xl">
        <div className="h-1 bg-slate-200 rounded-full mb-6 overflow-hidden">
          <div className="h-1 bg-indigo-500 rounded-full transition-all duration-500" style={{ width: `${progress}%` }} />
        </div>

        <div className="bg-white rounded-2xl border border-slate-100 shadow-xs overflow-hidden mb-5">
          <div className="flex border-b border-slate-100 overflow-x-auto scrollbar-none">
            {STEPS.map((s, i) => {
              const Icon = s.icon;
              const done = i < step;
              const active = i === step;
              return (
                <button
                  key={i}
                  onClick={() => { if (i < step) { setError(''); setStep(i); } }}
                  className={`flex items-center gap-2 px-4 py-3.5 text-xs font-semibold whitespace-nowrap border-b-2 transition-all flex-1 justify-center ${
                    active ? 'border-indigo-500 text-indigo-600 bg-indigo-50/50' : done ? 'border-emerald-400 text-emerald-600 cursor-pointer hover:bg-slate-50' : 'border-transparent text-slate-400 cursor-default'
                  }`}
                >
                  {done ? <CheckCircle size={14} className="text-emerald-500" /> : <Icon size={14} />}
                  <span className="hidden sm:inline">{s.label}</span>
                  <span className="sm:hidden">{i + 1}</span>
                </button>
              );
            })}
          </div>

          <div className="p-6 sm:p-8">
            {step === 0 && <StudentInfoStep form={form} set={set} inputCls={inputCls} Field={Field} SectionTitle={SectionTitle} />}
            {step === 1 && <AcademicStep form={form} set={set} inputCls={inputCls} CLASS_LEVELS={CLASS_LEVELS} Field={Field} SectionTitle={SectionTitle} />}
            {step === 2 && <AddressStep form={form} set={set} inputCls={inputCls} Field={Field} SectionTitle={SectionTitle} />}
            {step === 3 && <GuardiansStep form={form} setForm={setForm} setGuardian={setGuardian} addGuardian={addGuardian} removeGuardian={removeGuardian} inputCls={inputCls} Field={Field} SectionTitle={SectionTitle} />}
            {step === 4 && <PreviewStep form={form} SectionTitle={SectionTitle} PreviewSection={PreviewSection} PreviewRow={PreviewRow} />}

            {error && (
              <div className="mt-5 flex items-start gap-3 bg-rose-50 border border-rose-200 rounded-xl p-4">
                <AlertCircle size={16} className="text-rose-500 flex-shrink-0 mt-0.5" />
                <p className="text-rose-700 text-sm font-medium">{error}</p>
              </div>
            )}
            {success && (
              <div className="mt-5 flex items-center gap-3 bg-emerald-50 border border-emerald-200 rounded-xl p-4">
                <CheckCircle size={16} className="text-emerald-500 flex-shrink-0" />
                <p className="text-emerald-700 text-sm font-semibold">{success}</p>
              </div>
            )}
          </div>

          <div className="px-6 sm:px-8 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
            <button type="button" onClick={prev} disabled={step === 0} className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-600 text-sm font-semibold hover:bg-slate-100 transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer">
              <ChevronLeft size={15} /> Back
            </button>
            {step < STEPS.length - 1 ? (
              <button type="button" onClick={next} className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 active:scale-95 transition-all shadow-xs cursor-pointer">
                Continue <ChevronRight size={15} />
              </button>
            ) : (
              <button type="button" onClick={handleSubmit} disabled={loading} className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-700 active:scale-95 transition-all shadow-xs disabled:opacity-70 cursor-pointer">
                {loading ? <><span className="animate-spin inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full" /> Submitting…</> : <><CheckCircle size={15} /> Submit Admission</>}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};