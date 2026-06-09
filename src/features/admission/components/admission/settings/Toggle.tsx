interface ToggleProps {
  checked: boolean;
  onChange: (v: boolean) => void;
}

export const Toggle = ({ checked, onChange }: ToggleProps) => (
  <button
    type="button"
    onClick={() => onChange(!checked)}
    className={`relative w-11 h-6 rounded-full transition-all duration-200 focus:outline-none ${
      checked ? 'bg-indigo-600' : 'bg-slate-200'
    }`}
  >
    <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow-sm transition-transform duration-200 ${
      checked ? 'translate-x-5' : 'translate-x-0'
    }`} />
  </button>
);