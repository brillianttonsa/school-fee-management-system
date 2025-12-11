import { CreditCard, GraduationCap, BarChart2, Clipboard, LucideIcon } from "lucide-react";

export interface Step {
  icon: LucideIcon;
  title: string;
  color: string;
  description: string;
}

export const steps: Step[] = [
  {
    icon: GraduationCap,
    title: "Register Students",
    color: "text-blue-500",
    description: "Easily enroll new students into the system via digital forms.",
  },
  {
    icon: CreditCard,
    title: "Assign Fees",
    color: "text-green-500",
    description: "Set up various fee structures and assign them to classes or individuals.",
  },
  {
    icon: Clipboard,
    title: "Track Payments",
    color: "text-yellow-600",
    description: "Monitor payments in real-time, sending automated reminders for balances.",
  },
  {
    icon: BarChart2,
    title: "Generate Reports",
    color: "text-purple-600",
    description: "Instantly create financial summaries and enrollment reports for key stakeholders.",
  },
];
