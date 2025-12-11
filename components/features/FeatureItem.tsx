import { LucideIcon } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

interface FeatureItemProps {
  icon: LucideIcon;
  title: string;
  color: string;
  description: string;
}

export function FeatureItem({ icon: Icon, title, color, description }: FeatureItemProps) {
  return (
    <Card className="transition-shadow duration-300 hover:shadow-xl">
      <CardHeader>
        <Icon className={`w-8 h-8 ${color}`} />
        
      </CardHeader>

      <CardContent>
        <CardTitle className="text-lg text-center">{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardContent>
    </Card>
  );
}
