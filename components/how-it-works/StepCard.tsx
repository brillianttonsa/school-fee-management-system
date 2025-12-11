import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface StepCardProps {
  icon: LucideIcon;
  title: string;
  color: string;
  description: string;
}

export function StepCard({ icon: Icon, title, color, description }: StepCardProps) {
  return (
    <Card className="flex flex-col items-center text-center transition-transform duration-300 hover:scale-[1.03] hover:shadow-lg">
      <CardHeader className="flex items-center justify-center pb-2 pt-6">
        <Icon className={`w-10 h-10 ${color} mb-2`} />
      </CardHeader>
      <CardContent className="flex flex-col items-center">
        <CardTitle className="text-lg font-semibold mb-2">{title}</CardTitle>
        <p className="text-sm">{description}</p>
      </CardContent>
    </Card>
  );
}
