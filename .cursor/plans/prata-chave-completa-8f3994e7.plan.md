<!-- 8f3994e7-7cd9-4349-8014-4715fc4a0bca d951d6ec-46c9-4552-9f49-53bceb880c26 -->
# Plano de Implementação - Prata Chave

## Fase 1: Configuração e Dependências

### 1.1 Instalar dependências principais

Adicionar ao `package.json`:

- **Prisma**: `prisma`, `@prisma/client`
- **NextAuth.js v5**: `next-auth@beta`, `@auth/prisma-adapter`
- **Validação**: `zod`, `next-safe-action`
- **3D/Animação**: `three`, `@react-three/fiber`, `@react-three/drei`, `gsap`
- **UI Components**: `class-variance-authority`, `clsx`, `tailwind-merge`, `lucide-react`
- **Scraping**: `cheerio`, `axios` (estrutura apenas)
- **Dev**: `@types/three`

### 1.2 Configurar shadcn/ui

Inicializar shadcn/ui e instalar componentes necessários: button, card, input, label, table, dialog, dropdown-menu, select, toast, form, tabs, badge, avatar, separator.

### 1.3 Configurar Tailwind

Atualizar `globals.css` com:

- Variáveis CSS para tema dark elegante (tons de prata, dourado)
- Classes customizadas para fonte-cormorant e fonte-inter
- Configuração de cores: zinc/slate para dark, accent em dourado (#D4AF37), prata (#C0C0C0)

## Fase 2: Database com Prisma

### 2.1 Schema Prisma (`prisma/schema.prisma`)

Criar models:

**User**

- id, name, email, emailVerified, password, cpfCnpj, telefone
- role: enum `ADMIN | REVENDEDOR | VAREJISTA`
- status: enum `ATIVO | PENDENTE | REJEITADO`
- createdAt, updatedAt
- Relações: accounts, sessions, products (como favoritos), orders

**Account** (NextAuth)

- Para OAuth e credenciais

**Session** (NextAuth)

- Sessões de usuário

**Product**

- id, sku, nome, descricao
- material: enum `OURO_18K | PRATA_925 | ACO_INOX`
- categoria (string)
- precoUnitario, precoVarejoSugerido, precoAtacadoTier1, precoAtacadoTier2
- estoqueMinimo, estoqueAtual
- imagemUrl, ativo, destaque (boolean)
- createdAt, updatedAt

**Order**

- id, userId, status: enum `PENDENTE | ENVIADO | CANCELADO`
- valorTotal, observacoes, dataEnvioWhatsapp
- createdAt, updatedAt
- Relações: user, items

**OrderItem**

- id, orderId, productId, quantidade, precoUnitario
- Relações: order, product

**ScrapedProduct** (estrutura para futuro scraper)

- id, url, titulo, imagemUrl, precoOriginal, imported (boolean)
- createdAt

### 2.2 Migrations e seed

- Executar `npx prisma migrate dev --name init`
- Criar `prisma/seed.ts` com:
  - 1 usuário ADMIN (email: admin@pratachave.com, senha: Admin123!)
  - 5-10 produtos de exemplo em diferentes materiais
  - 2 usuários de teste (1 REVENDEDOR, 1 VAREJISTA)

## Fase 3: Autenticação com NextAuth.js v5

### 3.1 Configuração NextAuth

**`src/lib/auth/auth.config.ts`**

- Provider Credentials para email/senha
- Callbacks customizados para incluir role e status na session
- Pages customizadas: `/login`

**`src/lib/auth/auth.ts`**

- Exportar handlers e helpers: `signIn`, `signOut`, `auth`

**`src/middleware.ts`**

- Proteger rotas `/dashboard/**` (só ADMIN)
- Permitir acesso público a `/`, `/catalogo`, `/login`

### 3.2 Helpers de autorização

**`src/lib/auth/roles.ts`**

- `isAdmin(user)`, `isRevendedor(user)`, `isVarejista(user)`
- `requireAdmin()` para Server Actions
- `getPriceForUser(product, user)` - retorna preço baseado no role

## Fase 4: Componentes de Layout Global

### 4.1 Header público

**`src/components/layout/Header.tsx`** (Client Component)

- Logo Prata Chave (usar Cormorant Garamond)
- Menu: Início, Catálogo
- Se logado: Avatar + dropdown (Dashboard se ADMIN, Minha Conta, Logout)
- Se deslogado: botão "Entrar"
- Mobile responsive com menu hamburguer

### 4.2 Footer público

**`src/components/layout/Footer.tsx`** (Server Component)

- Informações da loja, redes sociais
- Links: Política de Privacidade, Termos de Uso
- Copyright

### 4.3 Atualizar `src/app/layout.tsx`

- Adicionar Google Tag Manager/GA4 usando `<Script>` do Next
- Ler variáveis: `NEXT_PUBLIC_GTM_ID`, `NEXT_PUBLIC_GTAG_ID`
- Envolver children com `<SessionProvider>` (se necessário)
- Adicionar `<Toaster>` do shadcn/ui

## Fase 5: Landing Page com Hero 3D

### 5.1 Hero com anel 3D

**`src/components/sections/Hero.tsx`** (Client Component)

- Container com h-screen, fundo dark gradiente
- Título: "PRATA CHAVE" (Cormorant, tracking-wide, uppercase)
- Subtítulo: "Joias em Ouro 18k, Prata 925 e Aço Inox de Alta Qualidade"
- CTA: botão "Falar no WhatsApp" (ler número do env: `NEXT_PUBLIC_WHATSAPP`)
- Integrar `<Canvas3D>` no centro

**`src/components/3d/Canvas3D.tsx`** (Client Component)

- `<Canvas>` do @react-three/fiber
- `<RingModel>` carregando `/anel3d.glb`
- Iluminação: ambiente + spot para brilho realista
- Camera controls: OrbitControls do drei

**`src/components/3d/RingModel.tsx`** (Client Component)

- Carregar modelo GLB usando `useGLTF` do drei
- Material: MeshStandardMaterial com metalness/roughness ajustados
- Ref para animação GSAP

**`src/components/3d/ScrollAnimation.tsx`** (Client Component)

- Hook `useGSAP` + ScrollTrigger
- Animação:

  1. Anel começa no centro (escala 1, rotação suave)
  2. Ao scroll, textos de benefícios aparecem (fade in) ao redor do anel
  3. Continua scroll, anel move para lateral direita + escala menor
  4. Fade out do anel, revelando seção de catálogo abaixo

### 5.2 Seção de Benefícios

**`src/components/sections/Beneficios.tsx`** (Server Component)

- Grid 3 colunas (mobile: 1 col)
- Cards com ícones (lucide-react): 
  - "Condições Especiais para Revendedores"
  - "Garantia e Certificação"
  - "Envio para Todo Brasil"

### 5.3 Seção de Categorias

**`src/components/sections/Categorias.tsx`** (Server Component)

- Grid 3 blocos: Ouro 18k, Prata 925, Aço Inox
- Cada bloco: imagem de fundo, título, descrição curta
- Link para `/catalogo?material=X`

### 5.4 Seção de Depoimentos

**`src/components/sections/Depoimentos.tsx`** (Server Component)

- Array de depoimentos hardcoded (3-4 items)
- Cada card: nome, cidade/estado, texto curto
- Carousel simples ou grid

### 5.5 Catálogo em Destaque (mini grid)

**`src/components/sections/CatalogoDestaque.tsx`** (Server Component)

- Buscar produtos com `destaque: true` do banco (usar Prisma)
- Grid 4 colunas (mobile: 2 cols)
- `<ProductCard>` reutilizável
- Botão "Ver Catálogo Completo" → `/catalogo`

### 5.6 Seção de Avaliações de Clientes

**`src/components/sections/AvaliacoesClientes.tsx`** (Server Component)

- Array de avaliações hardcoded (4-6 items)
- Cada card: nome, cidade/estado, nota (estrelas), comentário
- Layout em grid com cards elegantes

### 5.7 Página principal

**`src/app/page.tsx`** (Server Component)

- Importar e renderizar seções na ordem:

  1. Hero
  2. Beneficios
  3. Categorias
  4. Depoimentos
  5. CatalogoDestaque
  6. AvaliacoesClientes

- Envolver Hero com `<Suspense>` se necessário

## Fase 6: Catálogo Público

### 6.1 Página de catálogo

**`src/app/catalogo/page.tsx`** (Server Component)

- Receber searchParams: `material`, `categoria`, `ordem`
- Buscar produtos do Prisma com filtros
- Passar para `<CatalogoClient>`

**`src/components/catalog/CatalogoClient.tsx`** (Client Component)

- Layout: sidebar de filtros (desktop) ou modal (mobile) + grid de produtos
- State para filtros ativos
- Grid de `<ProductCard>`

### 6.2 Filtros

**`src/components/catalog/Filtros.tsx`** (Client Component)

- Checkboxes: Material (Ouro, Prata, Aço)
- Select: Categoria
- Select: Ordenação (Preço Crescente, Decrescente, Mais Vendidos)
- Aplicar filtros via query params

### 6.3 Card de produto

**`src/components/catalog/ProductCard.tsx`** (Server Component)

- Receber: product, user (via `auth()`)
- Imagem (next/image)
- Nome do produto
- Preço:
  - Se `!user` → "Consulte"
  - Se `VAREJISTA` → `precoVarejoSugerido`
  - Se `REVENDEDOR` → `precoAtacadoTier1`
  - Se `ADMIN` → mostrar todos os preços (tooltip)
- Botão: "Falar no WhatsApp sobre este produto"
  - Link: `https://wa.me/${NUMERO}?text=Olá, tenho interesse no produto ${product.nome}`

### 6.4 Modal/página de detalhes (opcional para MVP)

Criar estrutura básica de `src/app/catalogo/[id]/page.tsx` com mais detalhes do produto.

## Fase 7: Autenticação - Página de Login

### 7.1 Página de login

**`src/app/login/page.tsx`** (Server Component)

- Se já logado, redirecionar para `/` ou `/dashboard`
- Renderizar `<LoginForm>`

**`src/components/auth/LoginForm.tsx`** (Client Component)

- Formulário com email e senha (shadcn/ui)
- Validação com Zod
- Server Action `loginAction` usando next-safe-action
- Feedback de erro (toast)
- Link "Não tem conta? Cadastre-se" (futuro)

**`src/app/actions/auth.actions.ts`**

- `loginAction`: validar credenciais, chamar `signIn` do NextAuth
- `logoutAction`: chamar `signOut`

## Fase 8: Dashboard Administrativo (ADMIN only)

### 8.1 Layout do Dashboard

**`src/app/dashboard/layout.tsx`** (Server Component)

- Verificar se user é ADMIN (usar `auth()` e `requireAdmin()`)
- Se não, redirecionar para `/`
- Sidebar com navegação: Visão Geral, Usuários, Produtos, Pedidos, Scraper
- Header do dashboard com nome do admin e botão logout

**`src/components/dashboard/Sidebar.tsx`** (Client Component)

- Links: `/dashboard`, `/dashboard/usuarios`, `/dashboard/produtos`, `/dashboard/pedidos`, `/dashboard/scraper`
- Highlight do link ativo

### 8.2 Visão Geral

**`src/app/dashboard/page.tsx`** (Server Component)

- Buscar métricas do Prisma:
  - Total de usuários: `await prisma.user.count()`
  - Total de produtos: `await prisma.product.count()`
  - Total de pedidos: `await prisma.order.count()`
  - Total de ScrapedProducts: `await prisma.scrapedProduct.count()`
- Renderizar 4 cards (shadcn/ui) com números

**`src/components/dashboard/MetricCard.tsx`** (Server Component)

- Props: titulo, valor, icon
- Card do shadcn com visual clean

### 8.3 Gestão de Usuários

**`src/app/dashboard/usuarios/page.tsx`** (Server Component)

- Buscar usuários do Prisma
- Passar para `<UsersTable>`

**`src/components/dashboard/UsersTable.tsx`** (Client Component)

- Tabela (shadcn/ui) com colunas: Nome, Email, CPF/CNPJ, Role, Status
- Ações por linha:
  - Se `status === PENDENTE` e `role === REVENDEDOR`: botões "Aprovar" / "Rejeitar"
  - Dropdown para alterar role
- Server Actions: `aprovarRevendedor`, `rejeitarRevendedor`, `alterarRole`

**`src/components/dashboard/NewUserDialog.tsx`** (Client Component)

- Dialog (shadcn/ui) com formulário para criar novo revendedor
- Campos: nome, email, cpfCnpj, telefone, senha, role
- Server Action: `createUserAction`

**`src/app/actions/users.actions.ts`**

- `aprovarRevendedor(userId)`: mudar status para ATIVO
- `rejeitarRevendedor(userId)`: mudar status para REJEITADO
- `alterarRole(userId, newRole)`: atualizar role
- `createUserAction(data)`: criar usuário (validar com Zod)

### 8.4 Gestão de Produtos

**`src/app/dashboard/produtos/page.tsx`** (Server Component)

- Buscar produtos do Prisma
- Passar para `<ProductsTable>`

**`src/components/dashboard/ProductsTable.tsx`** (Client Component)

- Tabela com: SKU, Nome, Material, Categoria, Preço Varejo, Estoque, Ativo
- Botões: "Editar", "Excluir" (soft delete ou hard delete)
- Botão "Novo Produto" → abre `<ProductFormDialog>`

**`src/components/dashboard/ProductFormDialog.tsx`** (Client Component)

- Dialog com formulário completo:
  - sku, nome, descricao, material (select), categoria
  - precoUnitario, precoVarejoSugerido, precoAtacadoTier1, precoAtacadoTier2
  - estoqueMinimo, estoqueAtual, imagemUrl, ativo, destaque (checkboxes)
- Modo criar/editar (props: `product?`)
- Validação com Zod
- Server Actions: `createProductAction`, `updateProductAction`

**`src/app/actions/products.actions.ts`**

- `createProductAction(data)`: criar produto
- `updateProductAction(id, data)`: atualizar produto
- `deleteProductAction(id)`: deletar produto

### 8.5 Gestão de Pedidos

**`src/app/dashboard/pedidos/page.tsx`** (Server Component)

- Buscar pedidos do Prisma (incluir user e items)
- Passar para `<OrdersTable>`

**`src/components/dashboard/OrdersTable.tsx`** (Client Component)

- Tabela: ID, Cliente, Data, Status, Valor Total, Tipo Cliente (role)
- Botão "Ver Detalhes" → modal com items do pedido
- Botão "Alterar Status" → dropdown
- Server Action: `updateOrderStatusAction`

**`src/components/dashboard/OrderDetailsDialog.tsx`** (Client Component)

- Dialog mostrando items do pedido, observações, etc.

**`src/app/actions/orders.actions.ts`**

- `updateOrderStatusAction(id, status)`: mudar status
- (Futuro) `createOrderAction` se quiser criar pedidos manualmente

### 8.6 Scraper (estrutura apenas)

**`src/app/dashboard/scraper/page.tsx`** (Server Component)

- Renderizar `<ScraperForm>`

**`src/components/dashboard/ScraperForm.tsx`** (Client Component)

- Formulário: campos `url` (string) e `pages` (number)
- Botão "Importar" (disabled com mensagem "Em desenvolvimento")
- Texto explicativo sobre futura funcionalidade

**`src/app/api/scraper/route.ts`** (API Route - estrutura)

- POST handler que retorna `{ success: false, message: "Funcionalidade em desenvolvimento" }`
- Comentários indicando onde implementar cheerio/axios no futuro

**`src/lib/scraper/scraper.ts`** (estrutura)

- Função stub: `async function scrapeProducts(url: string, pages: number) {}`
- Comentários explicando lógica futura

## Fase 9: Utilitários e Helpers

### 9.1 GSAP Hook

**`src/lib/gsap/useIsomorphicLayoutEffect.ts`**

- Hook para usar `useLayoutEffect` no cliente e `useEffect` no servidor (SSR-safe)

### 9.2 Prisma Client

**`src/lib/prisma.ts`**

- Singleton do PrismaClient para evitar múltiplas instâncias em dev

### 9.3 Utilitários UI

**`src/lib/utils.ts`**

- `cn()`: helper do shadcn para merge de classes Tailwind

### 9.4 Formatadores

**`src/lib/formatters.ts`**

- `formatPrice(value)`: formatar para R$
- `formatCPFCNPJ(value)`: máscara
- `formatPhone(value)`: máscara

## Fase 10: Variáveis de Ambiente

### 10.1 Arquivo `.env.example`

Criar com:

```
DATABASE_URL="postgresql://user:password@localhost:5432/pratachave"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="generate-with-openssl-rand-base64-32"
NEXT_PUBLIC_WHATSAPP="5511999999999"
NEXT_PUBLIC_GTM_ID="GTM-XXXXXX"
NEXT_PUBLIC_GTAG_ID="G-XXXXXXXXXX"
```

### 10.2 Arquivo `.env`

Copiar de `.env.example` e preencher com valores reais (gitignored)

## Fase 11: Ajustes Finais e Polimento

### 11.1 Metadados e SEO

- Atualizar `metadata` em cada página (title, description, openGraph)
- Adicionar favicon e apple-touch-icon em `/public`

### 11.2 Loading States

- Adicionar `loading.tsx` nas rotas principais (`/catalogo`, `/dashboard/*`)
- Usar `<Suspense>` onde apropriado

### 11.3 Error Boundaries

- Adicionar `error.tsx` global e nos dashboards

### 11.4 Responsividade

- Revisar todas as páginas em mobile, tablet, desktop
- Garantir que o 3D funcione bem em mobile (pode desabilitar em telas pequenas)

### 11.5 Acessibilidade

- Garantir contraste adequado (usar ferramenta de análise)
- Adicionar atributos `aria-label` em botões e ícones
- Testar navegação por teclado

### 11.6 Performance

- Otimizar imagens com next/image
- Lazy load do modelo 3D
- Code splitting automático do Next.js

## Checklist de Conclusão

- [ ] Todas as dependências instaladas
- [ ] Prisma configurado, migrations rodadas, seed executado
- [ ] NextAuth.js funcionando (login/logout)
- [ ] Middleware protegendo rotas
- [ ] Landing page completa com hero 3D interativo
- [ ] Catálogo público com filtros e preços dinâmicos
- [ ] Dashboard admin com CRUD de usuários
- [ ] Dashboard admin com CRUD de produtos
- [ ] Dashboard admin com gestão de pedidos
- [ ] Estrutura do scraper preparada (sem implementação)
- [ ] Google Tag Manager/GA4 configurados
- [ ] Todas as páginas responsivas
- [ ] Testes manuais em todos os fluxos
- [ ] README atualizado com instruções de setup

### To-dos

- [ ] Instalar todas as dependências (Prisma, NextAuth, Three.js, GSAP, shadcn/ui, Zod, etc)