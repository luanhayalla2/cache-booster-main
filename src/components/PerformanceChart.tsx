import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from "recharts";
import { BarChart3 } from "lucide-react";
import type { LogEntry } from "@/components/CacheLog";

interface PerformanceChartProps {
  logs: LogEntry[];
}

export function PerformanceChart({ logs }: PerformanceChartProps) {
  const chartData = logs
    .filter((l) => l.status !== "CLEAR")
    .map((l, i) => ({
      req: `#${i + 1}`,
      tempo: l.tempoMs,
      status: l.status,
    }));

  return (
    <Card className="gradient-card border-border/50">
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-medium flex items-center gap-2 text-muted-foreground">
          <BarChart3 className="h-4 w-4" />
          Performance (ms)
        </CardTitle>
      </CardHeader>
      <CardContent>
        {chartData.length === 0 ? (
          <div className="h-[280px] flex items-center justify-center text-muted-foreground/50 text-sm">
            Faça requisições para ver o gráfico
          </div>
        ) : (
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(217 33% 18%)" />
              <XAxis dataKey="req" stroke="hsl(215 20% 55%)" fontSize={11} />
              <YAxis stroke="hsl(215 20% 55%)" fontSize={11} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(222 47% 9%)",
                  border: "1px solid hsl(217 33% 18%)",
                  borderRadius: "8px",
                  fontSize: 12,
                }}
                labelStyle={{ color: "hsl(210 40% 96%)" }}
              />
              <ReferenceLine y={100} stroke="hsl(142 71% 45%)" strokeDasharray="5 5" label={{ value: "Meta", fill: "hsl(142 71% 45%)", fontSize: 10 }} />
              <Line
                type="monotone"
                dataKey="tempo"
                stroke="hsl(199 89% 48%)"
                strokeWidth={2}
                dot={{ fill: "hsl(199 89% 48%)", r: 4 }}
                activeDot={{ r: 6, fill: "hsl(142 71% 45%)" }}
              />
            </LineChart>
          </ResponsiveContainer>
        )}
      </CardContent>
    </Card>
  );
}
