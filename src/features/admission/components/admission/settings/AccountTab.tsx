import { User } from 'lucide-react';
import { Section } from './Section';
import { Field, inputCls } from './Field';

interface AccountTabProps {
  data: any;
  onChange: React.Dispatch<React.SetStateAction<any>>;
}

export const AccountTab = ({ data, onChange }: AccountTabProps) => (
  <Section icon={User} title="My Account" description="Your personal account information" color="blue">
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
      <Field label="First Name">
        <input className={inputCls} value={data.firstName}
          onChange={(e) => onChange((p: any) => ({ ...p, firstName: e.target.value }))} />
      </Field>
      <Field label="Last Name">
        <input className={inputCls} value={data.lastName}
          onChange={(e) => onChange((p: any) => ({ ...p, lastName: e.target.value }))} />
      </Field>
      <Field label="Email Address">
        <input className={inputCls} type="email" value={data.email}
          onChange={(e) => onChange((p: any) => ({ ...p, email: e.target.value }))} />
      </Field>
      <Field label="Phone Number">
        <input className={inputCls} type="tel" value={data.phone}
          onChange={(e) => onChange((p: any) => ({ ...p, phone: e.target.value }))} />
      </Field>
      <Field label="Role">
        <input value={data.role} disabled className={`${inputCls} opacity-60 cursor-not-allowed`} />
      </Field>
    </div>
  </Section>
);