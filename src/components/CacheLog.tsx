import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Terminal } from "lucide-react";

export interface LogEntry {
  id: number;
  timestamp: string;
  produtoId: string;
  status: "HIT" | "MISS" | "CLEAR";
  tempoMs: number;
}

interface CacheLogProps {
  logs: LogEntry[];
}

export function CacheLog({ logs }: CacheLogProps) {
  const statusColor = {
    HIT: "text-cache-hit",
    MISS: "text-cache-miss",
    CLEAR: "text-cache-pending",
  };

  return (
    <Card className="gradient-card border-border/50">
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-medium flex items-center gap-2 text-muted-foreground">
          <Terminal className="h-4 w-4" />
          Console de Cache
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[280px] font-mono text-xs">
          {logs.length === 0 && (
            <p className="text-muted-foreground/50 text-center py-8">Nenhuma requisição ainda...</p>
          )}
          {logs.map((log) => (
            <div key={log.id} className="flex items-center gap-3 py-1.5 border-b border-border/30 last:border-0">
              <span className="text-muted-foreground/60 w-16 shrink-0">{log.timestamp}</span>
              <span className={`font-bold w-12 ${statusColor[log.status]}`}>
                {log.status === "HIT" ? "✅ HIT" : log.status === "MISS" ? "❌ MISS" : "🗑️ CLR"}
              </span>
              <span className="text-muted-foreground">ID:{log.produtoId}</span>
              <span className="ml-auto text-muted-foreground">
                {log.tempoMs}ms
              </span>
            </div>
          ))}
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
