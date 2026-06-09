import { useState } from 'react';
import { Lock, Shield, Eye, EyeOff, AlertCircle } from 'lucide-react';
import { Section } from './Section';
import { Field, inputCls } from './Field';
import { RowSetting } from './RowSetting';

interface SecurityTabProps {
  security: any;
  setSecurity: React.Dispatch<React.SetStateAction<any>>;
  passwords: any;
  setPasswords: React.Dispatch<React.SetStateAction<any>>;
}

export const SecurityTab = ({ security, setSecurity, passwords, setPasswords }: SecurityTabProps) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <>
      <Section icon={Lock} title="Change Password" description="Update your login password" color="rose">
        <div className="space-y-4 max-w-sm">
          <Field label="Current Password">
            <div className="relative">
              <input
                className={inputCls}
                type={showPassword ? 'text' : 'password'}
                value={passwords.current}
                onChange={(e) => setPasswords((p: any) => ({ ...p, current: e.target.value }))}
                placeholder="Enter current password"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
          </Field>
          <Field label="New Password">
            <input className={inputCls} type="password" value={passwords.next}
              onChange={(e) => setPasswords((p: any) => ({ ...p, next: e.target.value }))}
              placeholder="Min. 8 characters" />
          </Field>
          <Field label="Confirm New Password">
            <input className={inputCls} type="password" value={passwords.confirm}
              onChange={(e) => setPasswords((p: any) => ({ ...p, confirm: e.target.value }))}
              placeholder="Repeat new password" />
          </Field>
          {passwords.next && passwords.confirm && passwords.next !== passwords.confirm && (
            <div className="flex items-center gap-2 text-rose-600 text-xs font-medium">
              <AlertCircle size={13} /> Passwords do not match
            </div>
          )}
          <button
            type="button"
            disabled={!passwords.current || !passwords.next || passwords.next !== passwords.confirm}
            className="px-5 py-2.5 bg-rose-600 hover:bg-rose-700 text-white text-sm font-semibold rounded-xl transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          >
            Update Password
          </button>
        </div>
      </Section>

      <div className="mt-5">
        <Section icon={Shield} title="Security Options" description="Manage account security features" color="violet">
          <RowSetting label="Two-Factor Authentication" description="Require a verification code on login" checked={security.twoFactor} onChange={(v) => setSecurity((p: any) => ({ ...p, twoFactor: v }))} />
          <RowSetting label="Auto Session Timeout" description="Log out after 30 minutes of inactivity" checked={security.sessionTimeout} onChange={(v) => setSecurity((p: any) => ({ ...p, sessionTimeout: v }))} />
          <RowSetting label="Activity Log" description="Track all login and data change events" checked={security.activityLog} onChange={(v) => setSecurity((p: any) => ({ ...p, activityLog: v }))} />
        </Section>
      </div>
    </>
  );
};