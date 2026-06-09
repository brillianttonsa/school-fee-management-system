import { MapPin } from 'lucide-react';

interface AddressStepProps {
  form: any;
  set: (field: string, value: any) => void;
  inputCls: string;
  Field: React.ComponentType<any>;
  SectionTitle: React.ComponentType<any>;
}

export const AddressStep = ({ form, set, inputCls, Field, SectionTitle }: AddressStepProps) => (
  <div className="space-y-5">
    <SectionTitle icon={MapPin} title="Address Details" />
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
      <Field label="City / District" required>
        <input 
          className={inputCls} 
          value={form.city}
          onChange={(e) => set('city', e.target.value)} 
          placeholder="e.g. Dar es Salaam" 
        />
      </Field>
      <Field label="Postal Code" optional>
        <input 
          className={inputCls} 
          value={form.postalCode || ''}
          onChange={(e) => set('postalCode', e.target.value)} 
          placeholder="e.g. 11000" 
        />
      </Field>
    </div>
    <Field label="Street Address" required>
      <textarea 
        className={inputCls} 
        rows={3} 
        value={form.streetAddress}
        onChange={(e) => set('streetAddress', e.target.value)}
        placeholder="House number, street, area details…" 
      />
    </Field>
  </div>
);