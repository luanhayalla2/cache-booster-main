import { useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { StatsCard } from "@/components/StatsCard";
import { ProductGrid } from "@/components/ProductGrid";
import { CacheLog, type LogEntry } from "@/components/CacheLog";
import { PerformanceChart } from "@/components/PerformanceChart";
import { AddProductForm } from "@/components/AddProductForm";
import { listarProdutos, buscarProduto, limparCache, getCacheStats } from "@/lib/fake-api";
import { Database, Zap, Clock, Trash2, Search, ServerCrash, LogOut, User } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/use-auth";

let logId = 0;

export default function Index() {
  const { user, logout } = useAuth();
  const [id, setId] = useState("");
  const [loading, setLoading] = useState(false);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [totalHits, setTotalHits] = useState(0);
  const [totalMisses, setTotalMisses] = useState(0);
  const [lastTime, setLastTime] = useState<number | null>(null);
  const { toast } = useToast();

  const [refreshKey, setRefreshKey] = useState(0);
  const produtos = listarProdutos();

  const handleBuscar = useCallback(async (produtoId: string) => {
    if (!produtoId.trim()) return;
    setLoading(true);

    const result = await buscarProduto(produtoId);

    const entry: LogEntry = {
      id: ++logId,
      timestamp: new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit", second: "2-digit" }),
      produtoId,
      status: result.cacheStatus,
      tempoMs: result.tempoMs,
    };

    setLogs((prev) => [entry, ...prev]);
    setLastTime(result.tempoMs);

    if (result.cacheStatus === "HIT") setTotalHits((h) => h + 1);
    else setTotalMisses((m) => m + 1);

    if (result.produto) {
      toast({
        title: `${result.cacheStatus === "HIT" ? "⚡ CACHE HIT" : "🗄️ CACHE MISS"} — ${result.tempoMs}ms`,
        description: `${result.produto.nome} (${result.fonte === "cache" ? "Redis" : "Banco de Dados"})`,
      });
    } else {
      toast({ title: "Produto não encontrado", variant: "destructive" });
    }

    setLoading(false);
  }, [toast]);

  const handleLimparCache = () => {
    const removed = limparCache();
    const entry: LogEntry = {
      id: ++logId,
      timestamp: new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit", second: "2-digit" }),
      produtoId: "*",
      status: "CLEAR",
      tempoMs: 0,
    };
    setLogs((prev) => [entry, ...prev]);
    toast({ title: `🗑️ Cache limpo (${removed} entradas removidas)` });
  };

  const cacheStats = getCacheStats();
  const hitRate = totalHits + totalMisses > 0 ? Math.round((totalHits / (totalHits + totalMisses)) * 100) : 0;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-background/60 backdrop-blur-xl shadow-lg">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-2xl bg-primary/20 glow-green border border-primary/30">
                <Database className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h1 className="text-2xl font-bold tracking-tight text-gradient dropdown-title">ProductCache Booster</h1>
                <p className="text-sm text-muted-foreground font-medium">Enterprise Performance Dashboard</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 px-4 py-2 rounded-full glass-panel text-sm font-medium border border-cache-hit/20 bg-cache-hit/10">
                <span className="h-2 w-2 rounded-full bg-cache-hit glow-blue animate-pulse" />
                <span className="text-cache-hit">Redis Live</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-full glass-panel text-sm border border-white/5">
                <User className="h-4 w-4 text-primary" />
                <span className="text-white/90">{user?.nome}</span>
              </div>
              <Button variant="outline" size="sm" onClick={logout} className="border-border/50 text-muted-foreground hover:text-cache-miss hover:border-cache-miss/30">
                <LogOut className="h-3.5 w-3.5 mr-1" />
                Sair
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatsCard title="Cache Hits" value={totalHits} icon={Zap} variant="success" index={0} />
          <StatsCard title="Cache Misses" value={totalMisses} icon={ServerCrash} variant="danger" index={1} />
          <StatsCard title="Hit Rate" value={`${hitRate}%`} icon={Database} variant={hitRate > 50 ? "success" : "warning"} index={2} />
          <StatsCard title="Último Tempo" value={lastTime !== null ? `${lastTime}ms` : "—"} icon={Clock} variant={lastTime !== null && lastTime < 100 ? "success" : "default"} index={3} />
        </div>

        {/* Search bar */}
        <div className="flex gap-2">
          <Input
            placeholder={`ID do produto (1-${produtos.length})`}
            value={id}
            onChange={(e) => setId(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleBuscar(id)}
            className="bg-card border-border/50 max-w-xs"
          />
          <Button onClick={() => handleBuscar(id)} disabled={loading || !id.trim()}>
            <Search className="h-4 w-4 mr-1.5" />
            {loading ? "Buscando..." : "Buscar"}
          </Button>
          <Button variant="outline" onClick={handleLimparCache} className="border-cache-miss/30 text-cache-miss hover:bg-cache-miss/10">
            <Trash2 className="h-4 w-4 mr-1.5" />
            Limpar Cache
          </Button>
        </div>

        {/* Add Product Form */}
        <AddProductForm onAdded={() => setRefreshKey((k) => k + 1)} />

        {/* Content wrapping in glass container could be nice, or just main bg */}
        {/* Products */}
        <div className="glass-panel rounded-2xl p-6 border border-white/5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-white/90 flex items-center gap-2">
              <Database className="h-5 w-5 text-primary" />
              Produtos em Banco
            </h2>
            <span className="px-3 py-1 rounded-full bg-primary/20 text-primary text-xs font-bold border border-primary/30">
              {produtos.length} Registros
            </span>
          </div>
          <ProductGrid key={refreshKey} produtos={produtos} onSelect={(pid) => { setId(pid); handleBuscar(pid); }} loading={loading} />
        </div>

        {/* Chart + Log */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <PerformanceChart logs={logs} />
          <CacheLog logs={logs} />
        </div>

        {/* Footer info */}
        <div className="text-center text-xs text-muted-foreground/50 py-4 space-y-1">
          <p>Padrão Cache-Aside · TTL 60s · Simulação de banco com 2000ms de delay</p>
          <p>Desenvolvido por Luan Hayalla</p>
        </div>
      </main>
    </div>
  );
}
