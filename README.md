# 🚀 Cache Booster — Redis Cache Dashboard

Dashboard interativo para demonstração do **padrão Cache-Aside** com simulação de Redis. Permite cadastrar produtos, buscar por ID e visualizar em tempo real as métricas de **cache hit/miss**, tempo de resposta e logs de operação.

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3-06B6D4?logo=tailwindcss&logoColor=white)

---

## 📋 Funcionalidades

- **Autenticação** — Login e cadastro de usuários com persistência via `localStorage`
- **Cadastro de Produtos** — Formulário para adicionar novos produtos ao catálogo
- **Busca com Cache** — Busca por ID simulando o padrão Cache-Aside (cache → banco de dados)
- **Métricas em Tempo Real** — Cards de stats com cache hits, misses, hit rate e tempo de resposta
- **Gráfico de Performance** — Visualização gráfica do tempo de resposta por consulta (Recharts)
- **Log de Operações** — Histórico detalhado de cada consulta com status (HIT/MISS/CLEAR)
- **Limpar Cache** — Botão para invalidar todas as entradas do cache simulado
- **Interface Responsiva** — Layout adaptável para desktop e mobile

## 🏗️ Arquitetura

```
┌──────────────┐     ┌──────────────────┐     ┌──────────────┐
│   Frontend   │ ──▶ │  Cache (in-mem)  │ ──▶ │  Fake DB     │
│  React SPA   │     │  TTL 60s         │     │  delay 2000ms│
└──────────────┘     └──────────────────┘     └──────────────┘
```

**Padrão Cache-Aside:**
1. Busca primeiro no cache (simulando Redis)
2. Se **HIT** → retorna imediatamente (~5ms)
3. Se **MISS** → busca no "banco" (delay de 2000ms) → armazena no cache → retorna

## 🛠️ Tech Stack

| Camada       | Tecnologia                          |
|--------------|-------------------------------------|
| Framework    | React 18 + TypeScript               |
| Build Tool   | Vite 5                              |
| Estilização  | Tailwind CSS 3 + shadcn/ui          |
| Roteamento   | React Router DOM 6                  |
| State        | React Query (TanStack)              |
| Gráficos     | Recharts                            |
| Testes       | Vitest + Testing Library + Playwright|

## 📁 Estrutura do Projeto

```
cache-booster-main/
├── src/
│   ├── components/
│   │   ├── ui/              # Componentes shadcn/ui
│   │   ├── AddProductForm.tsx
│   │   ├── CacheLog.tsx
│   │   ├── PerformanceChart.tsx
│   │   ├── ProductGrid.tsx
│   │   └── StatsCard.tsx
│   ├── hooks/
│   │   └── use-auth.ts
│   ├── lib/
│   │   └── fake-api.ts      # Simulação do cache e banco de dados
│   ├── pages/
│   │   ├── Index.tsx         # Dashboard principal
│   │   ├── Login.tsx
│   │   ├── Cadastro.tsx
│   │   └── NotFound.tsx
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── vite.config.ts
├── tailwind.config.ts
└── package.json
```

## 🚀 Como Executar

```bash
# 1. Instalar dependências
npm install

# 2. Iniciar servidor de desenvolvimento
npm run dev
```

O app estará disponível em **http://localhost:8080**

## 📦 Scripts Disponíveis

| Comando          | Descrição                              |
|------------------|----------------------------------------|
| `npm run dev`    | Inicia o servidor de desenvolvimento   |
| `npm run build`  | Gera build de produção                 |
| `npm run preview`| Preview do build de produção           |
| `npm run test`   | Executa testes unitários (Vitest)      |
| `npm run lint`   | Executa linting com ESLint             |

## 👤 Autor

**Luan Hayalla**

---

> Desenvolvido como projeto acadêmico para demonstração de estratégias de caching com o padrão Cache-Aside.
