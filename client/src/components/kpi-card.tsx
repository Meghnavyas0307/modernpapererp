import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface KPICardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  subtitle?: string;
  testId?: string;
}

export function KPICard({ title, value, icon: Icon, trend, subtitle, testId }: KPICardProps) {
  return (
    <Card data-testid={testId} className="glass-card border-0 bg-gradient-to-br from-white/95 to-white/80 dark:from-slate-900/90 dark:to-slate-800/80 backdrop-blur-xl hover:shadow-xl transition-all duration-300 hover:scale-105 animate-fade-in">
      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-3">
        <CardTitle className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          {title}
        </CardTitle>
        <div className="p-2 rounded-lg bg-gradient-to-br from-blue-500/20 to-purple-500/20">
          <Icon className="h-5 w-5 text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600" />
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-4xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-teal-600 text-transparent bg-clip-text" data-testid={`${testId}-value`}>{value}</div>
        {trend && (
          <p className={`text-xs font-medium mt-2 flex items-center gap-1 ${trend.isPositive ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
            <span>{trend.isPositive ? '↑' : '↓'}</span>
            {Math.abs(trend.value)}% from last month
          </p>
        )}
        {subtitle && (
          <p className="text-xs text-muted-foreground mt-2">{subtitle}</p>
        )}
      </CardContent>
    </Card>
  );
}
