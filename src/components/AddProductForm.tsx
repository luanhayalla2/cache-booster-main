import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Plus } from "lucide-react";
import { adicionarProduto } from "@/lib/fake-api";
import { useToast } from "@/hooks/use-toast";

const EMOJIS = ["💻", "📱", "🎧", "🖥️", "⌨️", "📷", "🖱️", "💾", "🪑", "🎮", "🔊", "📟", "📡", "🖨️", "🔋", "🎒", "📦", "🛒"];

interface AddProductFormProps {
  onAdded: () => void;
}

export function AddProductForm({ onAdded }: AddProductFormProps) {
  const [nome, setNome] = useState("");
  const [preco, setPreco] = useState("");
  const [categoria, setCategoria] = useState("");
  const [descricao, setDescricao] = useState("");
  const [emoji, setEmoji] = useState("📦");
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nome || !preco || !categoria) {
      toast({ title: "Preencha todos os campos obrigatórios", variant: "destructive" });
      return;
    }

    adicionarProduto({
      nome,
      preco: parseFloat(preco),
      categoria,
      descricao,
      imagem: emoji,
    });

    toast({ title: `✅ Produto "${nome}" cadastrado!` });
    setNome("");
    setPreco("");
    setCategoria("");
    setDescricao("");
    setEmoji("📦");
    onAdded();
  };

  return (
    <Card className="gradient-card border-border/50 animate-fade-in">
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-medium flex items-center gap-2 text-muted-foreground">
          <Plus className="h-4 w-4" />
          Cadastrar Novo Produto
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label className="text-xs">Nome *</Label>
              <Input value={nome} onChange={(e) => setNome(e.target.value)} placeholder="Ex: Mouse Gamer" className="bg-secondary/30 border-border/50 h-9 text-sm" />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs">Preço (R$) *</Label>
              <Input type="number" step="0.01" value={preco} onChange={(e) => setPreco(e.target.value)} placeholder="0.00" className="bg-secondary/30 border-border/50 h-9 text-sm" />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs">Categoria *</Label>
              <Input value={categoria} onChange={(e) => setCategoria(e.target.value)} placeholder="Ex: Periféricos" className="bg-secondary/30 border-border/50 h-9 text-sm" />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs">Ícone</Label>
              <div className="flex flex-wrap gap-1">
                {EMOJIS.slice(0, 10).map((e) => (
                  <button
                    key={e}
                    type="button"
                    onClick={() => setEmoji(e)}
                    className={`w-8 h-8 rounded-md text-base flex items-center justify-center transition-all ${emoji === e ? "bg-primary/20 ring-1 ring-primary scale-110" : "bg-secondary/30 hover:bg-secondary/50"}`}
                  >
                    {e}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs">Descrição</Label>
            <Input value={descricao} onChange={(e) => setDescricao(e.target.value)} placeholder="Descrição do produto" className="bg-secondary/30 border-border/50 h-9 text-sm" />
          </div>
          <Button type="submit" size="sm" className="w-full">
            <Plus className="h-4 w-4 mr-1.5" />
            Cadastrar Produto
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
