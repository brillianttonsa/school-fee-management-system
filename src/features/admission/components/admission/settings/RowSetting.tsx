import { Toggle } from './Toggle';

interface RowSettingProps {
  label: string;
  description: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}

export const RowSetting = ({ label, description, checked, onChange }: RowSettingProps) => (
  <div className="flex items-center justify-between py-3 border-b border-slate-50 last:border-0">
    <div className="pr-4">
      <p className="text-sm font-semibold text-slate-700">{label}</p>
      <p className="text-xs text-slate-400 mt-0.5">{description}</p>
    </div>
    <Toggle checked={checked} onChange={onChange} />
  </div>
);