import { School } from 'lucide-react';
import { Section } from './Section';
import { Field, inputCls } from './Field';

interface SchoolTabProps {
  data: any;
  onChange: React.Dispatch<React.SetStateAction<any>>;
}

export const SchoolTab = ({ data, onChange }: SchoolTabProps) => (
  <Section icon={School} title="School Profile" description="Basic details about your institution" color="indigo">
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
      <Field label="School Name">
        <input className={inputCls} value={data.name}
          onChange={(e) => onChange((p: any) => ({ ...p, name: e.target.value }))} />
      </Field>
      <Field label="Email Address">
        <input className={inputCls} type="email" value={data.email}
          onChange={(e) => onChange((p: any) => ({ ...p, email: e.target.value }))} />
      </Field>
      <Field label="Phone Number">
        <input className={inputCls} type="tel" value={data.phone}
          onChange={(e) => onChange((p: any) => ({ ...p, phone: e.target.value }))} />
      </Field>
      <Field label="Website">
        <input className={inputCls} value={data.website}
          onChange={(e) => onChange((p: any) => ({ ...p, website: e.target.value }))} />
      </Field>
      <div className="sm:col-span-2">
        <Field label="Address">
          <input className={inputCls} value={data.address}
            onChange={(e) => onChange((p: any) => ({ ...p, address: e.target.value }))} />
        </Field>
      </div>
      <Field label="School Motto">
        <input className={inputCls} value={data.motto}
          onChange={(e) => onChange((p: any) => ({ ...p, motto: e.target.value }))} />
      </Field>
    </div>

    <div className="mt-6 pt-5 border-t border-slate-100">
      <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4">Admission Settings</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Field label="Admission Number Prefix" hint="e.g. ADM → ADM-2024-001">
          <input className={inputCls} value={data.admissionPrefix}
            onChange={(e) => onChange((p: any) => ({ ...p, admissionPrefix: e.target.value }))} />
        </Field>
        <Field label="Current Academic Year">
          <select className={inputCls} value={data.currentYear}
            onChange={(e) => onChange((p: any) => ({ ...p, currentYear: e.target.value }))}>
            {['2023','2024','2025','2026'].map((y) => (
              <option key={y} value={y}>{y}</option>
            ))}
          </select>
        </Field>
      </div>
    </div>
  </Section>
);