import { BarChart2, Clipboard, GraduationCap, CreditCard, LucideIcon } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";


interface Feature {
  icon: LucideIcon;
  title: string;
  color: string; 
  description: string;
}

const featureData: Feature[] = [
  {
    icon: GraduationCap,
    title: "Centralized Student Data",
    color: "text-blue-600",
    description: "Digital forms, instant record creation, and a unified view eliminate paperwork and data errors.",
  },
  {
    icon: CreditCard,
    title: "Automated Fee Collection",
    color: "text-green-600",
    description: "Set recurring fees, auto-generate invoices, and securely accept online and installment payments.",
  },
  {
    icon: Clipboard,
    title: "Regulatory Compliance",
    color: "text-yellow-600",
    description: "Maintain a complete, immutable audit trail of all transactions and system changes for easy compliance.",
  },
  {
    icon: BarChart2,
    title: "Insightful Analytics",
    color: "text-purple-600",
    description: "Visualize key performance metrics on customizable dashboards to guide strategic resource allocation.",
  },
];

export function Features() {
    return (
        <section id="features" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 bg-white">
            <div className="text-center mb-16">
                {/* Consistent heading style */}
                <h2 className="text-4xl font-extrabold tracking-tight text-gray-900 mb-4">
                    Powerful Features. Simple Interface.
                </h2>
                <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                    A system designed to simplify every administrative task, backed by robust technology.
                </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {featureData.map((feature, index) => (
                    <Card key={`feature-${index}`} className="transition-shadow duration-300 hover:shadow-xl">
                        <CardHeader className="flex flex-row items-center space-x-4">
                            <feature.icon className={`w-8 h-8 ${feature.color}`} />
                            <CardTitle className="text-lg">{feature.title}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <CardDescription>{feature.description}</CardDescription>
                        </CardContent>
                    </Card>
                ))}
            </div>

            
        </section>
    );
}