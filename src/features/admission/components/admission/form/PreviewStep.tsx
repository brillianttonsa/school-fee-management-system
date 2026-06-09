import { Eye } from 'lucide-react';

interface PreviewStepProps {
  form: any;
  SectionTitle: React.ComponentType<any>;
  PreviewSection: React.ComponentType<any>;
  PreviewRow: React.ComponentType<any>;
}

export const PreviewStep = ({ form, SectionTitle, PreviewSection, PreviewRow }: PreviewStepProps) => (
  <div className="space-y-5">
    <SectionTitle icon={Eye} title="Review & Confirm" />
    <p className="text-sm text-slate-500 -mt-4 mb-2">Review all details carefully before submitting.</p>
    
    <PreviewSection title="Student Information" color="indigo">
      <PreviewRow label="Full Name" value={`${form.firstName} ${form.lastName}`} />
      <PreviewRow label="Gender" value={form.gender} />
      <PreviewRow label="Date of Birth" value={form.dateOfBirth ? new Date(form.dateOfBirth).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : ''} />
    </PreviewSection>
    
    <PreviewSection title="Academic Placement" color="violet">
      <PreviewRow label="Class Level" value={form.classLevel.replace('-', ' ')} />
      <PreviewRow label="Student Type" value={form.studentType === 'day' ? 'Day Scholar' : 'Boarding'} />
    </PreviewSection>
    
    <PreviewSection title="Address" color="blue">
      <PreviewRow label="City / District" value={form.city} />
      <PreviewRow label="Postal Code" value={form.postalCode} />
      <PreviewRow label="Street Address" value={form.streetAddress} />
    </PreviewSection>
    
    {form.guardians.map((g: any, i: number) => (
      <PreviewSection key={g.id} title={g.isPrimary ? 'Primary Guardian' : `Guardian ${i + 1}`} color="emerald">
        <PreviewRow label="Name" value={g.name} />
        <PreviewRow label="Relationship" value={g.relationship} />
        <PreviewRow label="Primary Phone" value={g.primaryPhone} />
        {g.secondaryPhone && <PreviewRow label="Secondary Phone" value={g.secondaryPhone} />}
        <PreviewRow label="Email" value={g.email} />
        {g.address && <PreviewRow label="Address" value={g.address} />}
      </PreviewSection>
    ))}
  </div>
);