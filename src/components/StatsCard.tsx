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

const glowStyles = {
  default: "glow-green border-primary/30",
  success: "glow-blue border-cache-hit/30",
  danger: "glow-pink border-cache-miss/30",
  warning: "border-cache-pending/30",
};

const bgStyles = {
  default: "bg-primary/10 text-primary",
  success: "bg-cache-hit/10 text-cache-hit",
  danger: "bg-cache-miss/10 text-cache-miss",
  warning: "bg-cache-pending/10 text-cache-pending",
};

export function StatsCard({ title, value, icon: Icon, variant = "default", index = 0 }: StatsCardProps) {
  return (
    <Card
      className={`glass-panel border-t-2 relative overflow-hidden hover:-translate-y-1 transition-all duration-300 opacity-0 animate-fade-in ${glowStyles[variant]}`}
      style={{ animationDelay: `${index * 100}ms`, animationFillMode: "forwards" }}
    >
      <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
        <Icon className="h-24 w-24" />
      </div>
      <CardContent className="p-6 relative z-10">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs font-semibold text-white/50 uppercase tracking-widest">{title}</p>
            <p className={`text-4xl font-extrabold mt-2 tracking-tight drop-shadow-md ${variantStyles[variant]}`}>{value}</p>
          </div>
          <div className={`p-3.5 rounded-2xl ${bgStyles[variant]} shadow-inner backdrop-blur-md`}>
            <Icon className="h-6 w-6" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
