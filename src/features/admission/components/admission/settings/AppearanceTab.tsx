import { Palette, Sun, Moon, Monitor, CheckCircle } from 'lucide-react';
import { Section } from './Section';
import { Toggle } from './Toggle';

interface AppearanceTabProps {
  theme: 'light' | 'dark' | 'system';
  setTheme: (t: 'light' | 'dark' | 'system') => void;
  colorScheme: 'indigo' | 'blue' | 'emerald' | 'violet';
  setColorScheme: (c: 'indigo' | 'blue' | 'emerald' | 'violet') => void;
  compactMode: boolean;
  setCompactMode: (v: boolean) => void;
}

export const AppearanceTab = ({ theme, setTheme, colorScheme, setColorScheme, compactMode, setCompactMode }: AppearanceTabProps) => {
  const schemeColors: Record<string, string> = {
    indigo:  'bg-indigo-600',
    blue:    'bg-blue-600',
    emerald: 'bg-emerald-600',
    violet:  'bg-violet-600',
  };

  return (
    <Section icon={Palette} title="Appearance" description="Customise how the interface looks" color="amber">
      <div className="space-y-6">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-3">Theme</p>
          <div className="grid grid-cols-3 gap-3">
            {([
              { key: 'light',  label: 'Light',  icon: Sun },
              { key: 'dark',   label: 'Dark',   icon: Moon },
              { key: 'system', label: 'System', icon: Monitor },
            ] as const).map(({ key, label, icon: Icon }) => (
              <button
                key={key}
                type="button"
                onClick={() => setTheme(key)}
                className={`flex flex-col items-center gap-2 py-4 rounded-xl border-2 text-sm font-semibold transition-all ${
                  theme === key
                    ? 'border-indigo-500 bg-indigo-50 text-indigo-700'
                    : 'border-slate-200 text-slate-600 hover:border-slate-300'
                }`}
              >
                <Icon size={20} />
                {label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-3">Accent Color</p>
          <div className="flex gap-3">
            {(['indigo','blue','emerald','violet'] as const).map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setColorScheme(c)}
                className={`w-10 h-10 rounded-xl ${schemeColors[c]} flex items-center justify-center transition-all ${
                  colorScheme === c ? 'ring-2 ring-offset-2 ring-slate-400 scale-110' : 'opacity-60 hover:opacity-90'
                }`}
              >
                {colorScheme === c && <CheckCircle size={16} className="text-white" />}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between py-3 border-t border-slate-100">
          <div>
            <p className="text-sm font-semibold text-slate-700">Compact Mode</p>
            <p className="text-xs text-slate-400 mt-0.5">Reduce spacing to fit more content on screen</p>
          </div>
          <Toggle checked={compactMode} onChange={setCompactMode} />
        </div>
      </div>
    </Section>
  );
};