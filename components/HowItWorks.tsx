import { CreditCard, GraduationCap, BarChart2, Clipboard, LucideIcon } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface Step {
  icon: LucideIcon;
  title: string;
  color: string;
  description: string;
}

const steps: Step[] = [
  {
    icon: GraduationCap,
    title: "Register Students",
    color: "text-blue-500",
    description: "Easily enroll new students into the system via digital forms."
  },
  {
    icon: CreditCard,
    title: "Assign Fees",
    color: "text-green-500",
    description: "Set up various fee structures and assign them to classes or individuals."
  },
  {
    icon: Clipboard,
    title: "Track Payments",
    color: "text-yellow-600",
    description: "Monitor payments in real-time, sending automated reminders for balances."
  },
  {
    icon: BarChart2,
    title: "Generate Reports",
    color: "text-purple-600",
    description: "Instantly create financial summaries and enrollment reports for key stakeholders."
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-gray-50 py-20 sm:py-24 border-b border-t">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl font-extrabold tracking-tight text-gray-900 mb-4">
          The Simple 4-Step Workflow
        </h2>
        <p className="text-xl mb-16 max-w-2xl mx-auto">
            Get up and running instantly. Our process is designed for maximum efficiency.
        </p>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <Card 
              key={`step-${index}`} 
              className="flex flex-col items-center text-center transition-transform duration-300 hover:scale-[1.03] hover:shadow-lg"
            >
              <CardHeader className="flex items-center justify-center pb-2 pt-6">
                <step.icon className={`w-10 h-10 ${step.color} mb-2`} />
              </CardHeader>
              <CardContent className="flex flex-col items-center">
                {/* Use shadcn CardTitle for consistent typography */}
                <CardTitle className="text-lg font-semibold mb-2">{step.title}</CardTitle>
                <p className="text-sm">{step.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}