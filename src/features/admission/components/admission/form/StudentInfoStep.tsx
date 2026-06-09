import { User } from 'lucide-react';

interface StudentInfoStepProps {
  form: any;
  set: (field: string, value: any) => void;
  inputCls: string;
  Field: React.ComponentType<any>;
  SectionTitle: React.ComponentType<any>;
}

export const StudentInfoStep = ({ form, set, inputCls, Field, SectionTitle }: StudentInfoStepProps) => (
  <div className="space-y-5">
    <SectionTitle icon={User} title="Student Information" />
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
      <Field label="First Name" required>
        <input 
          className={inputCls} 
          value={form.firstName}
          onChange={(e) => set('firstName', e.target.value)} 
          placeholder="e.g. Amara" 
        />
      </Field>
      <Field label="Last Name" required>
        <input 
          className={inputCls} 
          value={form.lastName}
          onChange={(e) => set('lastName', e.target.value)} 
          placeholder="e.g. Okonkwo" 
        />
      </Field>
      <Field label="Gender" required>
        <select className={inputCls} value={form.gender} onChange={(e) => set('gender', e.target.value)}>
          <option value="">Select gender</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
          <option value="other">Other</option>
        </select>
      </Field>
      <Field label="Date of Birth" required>
        <input className={inputCls} type="date" value={form.dateOfBirth} onChange={(e) => set('dateOfBirth', e.target.value)} />
      </Field>
    </div>
  </div>
);