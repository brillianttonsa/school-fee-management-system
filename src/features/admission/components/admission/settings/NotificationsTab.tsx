import { Bell, Mail } from 'lucide-react';
import { Section } from './Section';
import { RowSetting } from './RowSetting';

interface NotificationsTabProps {
  data: any;
  onChange: React.Dispatch<React.SetStateAction<any>>;
}

export const NotificationsTab = ({ data, onChange }: NotificationsTabProps) => (
  <>
    <Section icon={Bell} title="In-App Notifications" description="Control which events trigger notifications" color="violet">
      <RowSetting label="New Student Admitted" description="Alert when a new student record is created" checked={data.newAdmission} onChange={(v) => onChange((p: any) => ({ ...p, newAdmission: v }))} />
      <RowSetting label="Status Changes" description="Alert when a student's status is updated" checked={data.statusChange} onChange={(v) => onChange((p: any) => ({ ...p, statusChange: v }))} />
      <RowSetting label="Weekly Summary Report" description="Receive a summary every Monday morning" checked={data.weeklyReport} onChange={(v) => onChange((p: any) => ({ ...p, weeklyReport: v }))} />
    </Section>

    <div className="mt-5">
      <Section icon={Mail} title="Email & SMS Alerts" description="External notification channels" color="emerald">
        <RowSetting label="Email Alerts" description="Send important alerts to your email" checked={data.emailAlerts} onChange={(v) => onChange((p: any) => ({ ...p, emailAlerts: v }))} />
        <RowSetting label="SMS Alerts" description="Send critical alerts via SMS" checked={data.smsAlerts} onChange={(v) => onChange((p: any) => ({ ...p, smsAlerts: v }))} />
        <RowSetting label="Guardian Admission Email" description="Auto-email guardian when student is admitted" checked={data.guardianEmail} onChange={(v) => onChange((p: any) => ({ ...p, guardianEmail: v }))} />
      </Section>
    </div>
  </>
);