import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";
import type { Produto } from "@/lib/fake-api";

interface ProductGridProps {
  produtos: Produto[];
  onSelect: (id: string) => void;
  loading?: boolean;
}

export function ProductGrid({ produtos, onSelect, loading }: ProductGridProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {produtos.map((p, i) => (
        <Card
          key={p.id}
          className="gradient-card border-border/50 hover:border-primary/30 transition-all duration-300 group hover:scale-[1.02] opacity-0 animate-fade-in"
          style={{ animationDelay: `${i * 50}ms`, animationFillMode: "forwards" }}
        >
          <CardContent className="p-5">
            <div className="text-4xl mb-3 transition-transform duration-300 group-hover:scale-110">{p.imagem}</div>
            <h3 className="font-semibold text-foreground">{p.nome}</h3>
            <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{p.descricao}</p>
            <div className="flex items-center justify-between mt-4">
              <span className="text-primary font-bold">
                R$ {p.preco.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
              </span>
              <Button
                size="sm"
                variant="outline"
                className="border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground transition-all"
                onClick={() => onSelect(p.id)}
                disabled={loading}
              >
                <Search className="h-3.5 w-3.5 mr-1" />
                Buscar
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
