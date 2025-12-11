import { BarChart2, Clipboard, GraduationCap, CreditCard, LucideIcon } from "lucide-react";

export interface Feature {
  icon: LucideIcon;
  title: string;
  color: string;
  description: string;
}

export const featuresData: Feature[] = [
  {
    icon: GraduationCap,
    title: "Centralized Student Data",
    color: "text-blue-600",
    description:
      "Digital forms, instant record creation, and a unified view eliminate paperwork and data errors.",
  },
  {
    icon: CreditCard,
    title: "Automated Fee Collection",
    color: "text-green-600",
    description:
      "Set recurring fees, auto-generate invoices, and securely accept online and installment payments.",
  },
  {
    icon: Clipboard,
    title: "Regulatory Compliance",
    color: "text-yellow-600",
    description:
      "Maintain a complete, immutable audit trail of all transactions and system changes for easy compliance.",
  },
  {
    icon: BarChart2,
    title: "Insightful Analytics",
    color: "text-purple-600",
    description:
      "Visualize key performance metrics on customizable dashboards to guide strategic resource allocation.",
  },
];
