import { useState } from 'react';
import { School, User, Bell, Palette, Shield, CheckCircle, Save } from 'lucide-react';

// Modular Component Custom Component Imports
import { TabButton } from '../components/admission/settings/TabButton';
import { SchoolTab } from '../components/admission/settings/SchoolTab';
import { AccountTab } from '../components/admission/settings/AccountTab';
import { NotificationsTab } from '../components/admission/settings/NotificationsTab';
import { AppearanceTab } from '../components/admission/settings/AppearanceTab';
import { SecurityTab } from '../components/admission/settings/SecurityTab';

const TABS = [
  { key: 'school',        label: 'School Profile', icon: School },
  { key: 'account',       label: 'My Account',     icon: User },
  { key: 'notifications', label: 'Notifications',  icon: Bell },
  { key: 'appearance',    label: 'Appearance',     icon: Palette },
  { key: 'security',      label: 'Security',       icon: Shield },
];

export const Settings = () => {
  const [activeTab, setActiveTab] = useState('school');
  const [saved, setSaved] = useState(false);

  // Form State Containers
  const [school, setSchool] = useState({
    name: 'Greenfield Academy',
    email: 'info@greenfield.edu',
    phone: '+254 700 000 000',
    address: '1 Education Drive, Nairobi',
    website: 'www.greenfield.edu',
    motto: 'Knowledge is Power',
    admissionPrefix: 'ADM',
    currentYear: '2024',
  });

  const [account, setAccount] = useState({
    firstName: 'Admin', lastName: 'User',
    email: 'admin@greenfield.edu', phone: '+254 700 000 001', role: 'Administrator',
  });

  const [notif, setNotif] = useState({
    newAdmission: true, statusChange: true, weeklyReport: false,
    emailAlerts: true, smsAlerts: false, guardianEmail: true,
  });

  const [theme, setTheme] = useState<'light'|'dark'|'system'>('light');
  const [compactMode, setCompactMode] = useState(false);
  const [colorScheme, setColorScheme] = useState<'indigo'|'blue'|'emerald'|'violet'>('indigo');

  const [security, setSecurity] = useState({
    twoFactor: false, sessionTimeout: true, activityLog: true,
  });
  const [passwords, setPasswords] = useState({ current: '', next: '', confirm: '' });

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-xl font-bold text-slate-800">Settings</h1>
          <p className="text-sm text-slate-500 mt-0.5">Manage school profile, account and preferences</p>
        </div>
        <button
          onClick={handleSave}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all active:scale-95 w-fit shadow-sm cursor-pointer ${
            saved
              ? 'bg-emerald-600 text-white shadow-emerald-200'
              : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-200'
          }`}
        >
          {saved ? <><CheckCircle size={15} /> Saved!</> : <><Save size={15} /> Save Changes</>}
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Navigation Sidebar Rail */}
        <div className="w-full lg:w-52 flex-shrink-0">
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-2 space-y-1">
            {TABS.map((t) => (
              <TabButton
                key={t.key}
                label={t.label}
                icon={t.icon}
                active={activeTab === t.key}
                onClick={() => setActiveTab(t.key)}
              />
            ))}
          </div>
        </div>

        {/* Dynamic Context Workspace */}
        <div className="flex-1 min-w-0">
          {activeTab === 'school' && (
            <SchoolTab data={school} onChange={setSchool} />
          )}

          {activeTab === 'account' && (
            <AccountTab data={account} onChange={setAccount} />
          )}

          {activeTab === 'notifications' && (
            <NotificationsTab data={notif} onChange={setNotif} />
          )}

          {activeTab === 'appearance' && (
            <AppearanceTab
              theme={theme}
              setTheme={setTheme}
              colorScheme={colorScheme}
              setColorScheme={setColorScheme}
              compactMode={compactMode}
              setCompactMode={setCompactMode}
            />
          )}

          {activeTab === 'security' && (
            <SecurityTab
              security={security}
              setSecurity={setSecurity}
              passwords={passwords}
              setPasswords={setPasswords}
            />
          )}
        </div>
      </div>
    </div>
  );
};