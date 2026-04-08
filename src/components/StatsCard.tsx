import { Card, CardContent } from "@/components/ui/card";
import { type LucideIcon } from "lucide-react";

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  variant?: "default" | "success" | "danger" | "warning";
  index?: number;
}

const variantStyles = {
  default: "text-foreground",
  success: "text-cache-hit",
  danger: "text-cache-miss",
  warning: "text-cache-pending",
};

export function StatsCard({ title, value, icon: Icon, variant = "default", index = 0 }: StatsCardProps) {
  return (
    <Card
      className="gradient-card border-border/50 hover:scale-[1.03] transition-transform duration-300 opacity-0 animate-fade-in"
      style={{ animationDelay: `${index * 100}ms`, animationFillMode: "forwards" }}
    >
      <CardContent className="p-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">{title}</p>
            <p className={`text-2xl font-bold mt-1 ${variantStyles[variant]}`}>{value}</p>
          </div>
          <div className="p-3 rounded-xl bg-secondary/50">
            <Icon className={`h-5 w-5 ${variantStyles[variant]}`} />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
