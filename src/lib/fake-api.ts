// Simulates a backend with Redis cache behavior entirely in the browser
// This mirrors the Cache-Aside pattern: check cache → fetch from DB → store in cache

export interface Produto {
  id: string;
  nome: string;
  preco: number;
  categoria: string;
  imagem: string;
  descricao: string;
}

// Fake database with simulated delay
const produtos: Produto[] = [
  {
    id: "1",
    nome: "Notebook Gamer",
    preco: 5499.99,
    categoria: "Eletrônicos",
    imagem: "💻",
    descricao: "Notebook com RTX 4060, 16GB RAM, SSD 512GB",
  },
  {
    id: "2",
    nome: "Smartphone Pro",
    preco: 3299.0,
    categoria: "Eletrônicos",
    imagem: "📱",
    descricao: "Tela AMOLED 6.7\", 256GB, Câmera 108MP",
  },
  {
    id: "3",
    nome: "Headset Wireless",
    preco: 449.9,
    categoria: "Acessórios",
    imagem: "🎧",
    descricao: "Bluetooth 5.3, ANC, 40h bateria",
  },
  {
    id: "4",
    nome: "Monitor 4K",
    preco: 2899.0,
    categoria: "Periféricos",
    imagem: "🖥️",
    descricao: "32\" IPS, 144Hz, HDR600, USB-C",
  },
  {
    id: "5",
    nome: "Teclado Mecânico",
    preco: 599.9,
    categoria: "Periféricos",
    imagem: "⌨️",
    descricao: "Switch Red, RGB, Hot-swap, PBT keycaps",
  },
  {
    id: "6",
    nome: "Webcam 4K",
    preco: 799.0,
    categoria: "Acessórios",
    imagem: "📷",
    descricao: "Autofoco, microfone dual, 60fps",
  },
  {
    id: "7",
    nome: "Mouse Gamer RGB",
    preco: 299.9,
    categoria: "Periféricos",
    imagem: "🖱️",
    descricao: "Sensor 25600 DPI, 6 botões, iluminação RGB",
  },
  {
    id: "8",
    nome: "SSD NVMe 1TB",
    preco: 459.0,
    categoria: "Componentes",
    imagem: "💾",
    descricao: "Leitura 7000MB/s, Gen4, com heatsink",
  },
  {
    id: "9",
    nome: "Cadeira Gamer",
    preco: 1899.0,
    categoria: "Mobiliário",
    imagem: "🪑",
    descricao: "Reclinável 180°, apoio lombar, braço 4D",
  },
  {
    id: "10",
    nome: "Placa de Vídeo RTX 4070",
    preco: 3599.0,
    categoria: "Componentes",
    imagem: "🎮",
    descricao: "12GB GDDR6X, Ray Tracing, DLSS 3",
  },
  {
    id: "11",
    nome: "Caixa de Som Bluetooth",
    preco: 349.9,
    categoria: "Acessórios",
    imagem: "🔊",
    descricao: "30W, à prova d'água IP67, 20h bateria",
  },
  {
    id: "12",
    nome: "Tablet 10 polegadas",
    preco: 1999.0,
    categoria: "Eletrônicos",
    imagem: "📟",
    descricao: "Tela 2K, 128GB, caneta stylus inclusa",
  },
  {
    id: "13",
    nome: "Roteador Wi-Fi 6",
    preco: 649.0,
    categoria: "Rede",
    imagem: "📡",
    descricao: "AX3000, Mesh, cobertura 200m²",
  },
  {
    id: "14",
    nome: "Impressora Multifuncional",
    preco: 1199.0,
    categoria: "Periféricos",
    imagem: "🖨️",
    descricao: "Jato de tinta, Wi-Fi, duplex automático",
  },
  {
    id: "15",
    nome: "Power Bank 20000mAh",
    preco: 189.9,
    categoria: "Acessórios",
    imagem: "🔋",
    descricao: "Carregamento rápido 65W, USB-C, display LED",
  },
];

let nextId = produtos.length + 1;

export function adicionarProduto(data: Omit<Produto, "id">): Produto {
  const produto: Produto = { ...data, id: String(nextId++) };
  produtos.push(produto);
  return produto;
}

const cache = new Map<string, { data: string; expiresAt: number }>();

const DB_DELAY_MS = 2000;

export interface RequestResult {
  produto: Produto | null;
  tempoMs: number;
  cacheStatus: "HIT" | "MISS";
  fonte: "cache" | "banco";
}

export function listarProdutos(): Produto[] {
  return produtos;
}

export async function buscarProduto(id: string): Promise<RequestResult> {
  const start = performance.now();
  const cacheKey = `produto:${id}`;

  // 1. Check cache
  const cached = cache.get(cacheKey);
  if (cached && cached.expiresAt > Date.now()) {
    const tempoMs = Math.round(performance.now() - start);
    return {
      produto: JSON.parse(cached.data),
      tempoMs,
      cacheStatus: "HIT",
      fonte: "cache",
    };
  }

  // 2. Simulate slow DB query
  await new Promise((resolve) => setTimeout(resolve, DB_DELAY_MS));
  const produto = produtos.find((p) => p.id === id) || null;

  // 3. Store in cache (TTL 60s)
  if (produto) {
    cache.set(cacheKey, {
      data: JSON.stringify(produto),
      expiresAt: Date.now() + 60_000,
    });
  }

  const tempoMs = Math.round(performance.now() - start);
  return {
    produto,
    tempoMs,
    cacheStatus: "MISS",
    fonte: "banco",
  };
}

export function limparCache(id?: string): number {
  if (id) {
    const deleted = cache.delete(`produto:${id}`);
    return deleted ? 1 : 0;
  }
  const size = cache.size;
  cache.clear();
  return size;
}

export function getCacheStats() {
  let active = 0;
  let expired = 0;
  const now = Date.now();
  cache.forEach((v) => {
    if (v.expiresAt > now) active++;
    else expired++;
  });
  return { total: cache.size, active, expired };
}
