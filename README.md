# Prata Chave - E-commerce de Joias

E-commerce completo para venda de joias em Ouro 18k, Prata 925 e Aço Inox, com sistema de gestão administrativa, catálogo público e integração com WhatsApp.

## 🚀 Tecnologias

- **Next.js 15** (App Router, Server Components)
- **NextAuth.js v5** (Autenticação)
- **Prisma** (ORM)
- **PostgreSQL** (Banco de dados)
- **Three.js + React Three Fiber** (Visualização 3D)
- **GSAP** (Animações)
- **Tailwind CSS** (Estilização)
- **shadcn/ui** (Componentes UI)
- **Zod** (Validação)
- **next-safe-action** (Server Actions type-safe)

## 📋 Pré-requisitos

- Node.js 18+ 
- PostgreSQL 14+
- npm ou yarn

## 🔧 Configuração Inicial

### 1. Instalar Dependências

```bash
npm install
```

### 2. Configurar Variáveis de Ambiente

Copie o arquivo `.env.example` para `.env`:

```bash
cp .env.example .env
```

Edite o arquivo `.env` com suas configurações:

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/pratachave"

# NextAuth.js
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="sua-chave-secreta-aqui"

# WhatsApp
NEXT_PUBLIC_WHATSAPP="5511999999999"

# Google Analytics / Tag Manager (opcional)
NEXT_PUBLIC_GTM_ID="GTM-XXXXXX"
NEXT_PUBLIC_GTAG_ID="G-XXXXXXXXXX"
```

**Importante:**
- Substitua `user:password` pelas credenciais do seu PostgreSQL
- Gere uma `NEXTAUTH_SECRET` segura usando:
  ```bash
  openssl rand -base64 32
  ```
- Ajuste o número do WhatsApp conforme necessário

### 3. Configurar Banco de Dados

Crie o banco de dados PostgreSQL:

```bash
createdb pratachave
```

Execute as migrations:

```bash
npx prisma migrate dev --name init
```

Execute o seed para popular dados iniciais:

```bash
npx prisma db seed
```

### 4. Iniciar o Servidor de Desenvolvimento

```bash
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000) no navegador.

## 👤 Credenciais de Acesso

Após executar o seed, você pode fazer login com:

- **Admin:**
  - Email: `admin@pratachave.com`
  - Senha: `Admin123!`

- **Revendedor (teste):**
  - Email: `revendedor@teste.com`
  - Senha: `Admin123!`

- **Varejista (teste):**
  - Email: `varejista@teste.com`
  - Senha: `Admin123!`

## 📁 Estrutura do Projeto

```
pratachave/
├── prisma/
│   ├── schema.prisma      # Schema do banco de dados
│   └── seed.ts            # Dados iniciais
├── src/
│   ├── app/
│   │   ├── actions/       # Server Actions
│   │   ├── api/           # API Routes
│   │   ├── catalogo/      # Página pública de catálogo
│   │   ├── dashboard/     # Dashboard administrativo
│   │   ├── login/         # Página de login
│   │   └── page.tsx      # Landing page
│   ├── components/
│   │   ├── 3d/           # Componentes 3D (Three.js)
│   │   ├── auth/        # Componentes de autenticação
│   │   ├── catalog/     # Componentes do catálogo
│   │   ├── dashboard/   # Componentes do dashboard
│   │   ├── layout/      # Header, Footer
│   │   ├── sections/    # Seções da landing page
│   │   └── ui/          # Componentes shadcn/ui
│   ├── lib/
│   │   ├── auth/        # Configuração NextAuth
│   │   ├── prisma.ts    # Cliente Prisma
│   │   └── utils.ts     # Utilitários
│   └── middleware.ts    # Proteção de rotas
└── public/              # Arquivos estáticos
```

## 🎯 Funcionalidades

### Público
- ✅ Landing page com hero 3D interativo
- ✅ Catálogo de produtos com filtros
- ✅ Preços dinâmicos por tipo de usuário
- ✅ Integração com WhatsApp

### Dashboard (Admin)
- ✅ Visão geral com métricas
- ✅ Gestão de usuários (aprovação de revendedores)
- ✅ CRUD completo de produtos
- ✅ Gestão de pedidos
- ✅ Estrutura do scraper (preparada para implementação)

## 🔐 Roles e Permissões

- **ADMIN**: Acesso completo ao dashboard
- **REVENDEDOR**: Preços de atacado, requer aprovação
- **VAREJISTA**: Preços de varejo sugerido

## 🛠️ Comandos Úteis

```bash
# Desenvolvimento
npm run dev

# Build de produção
npm run build

# Iniciar produção
npm start

# Lint
npm run lint

# Prisma Studio (visualizar dados)
npx prisma studio

# Gerar Prisma Client
npx prisma generate
```

## 📝 Próximos Passos

- [ ] Implementar lógica do scraper
- [ ] Adicionar upload de imagens (Cloudinary/S3)
- [ ] Implementar sistema de favoritos
- [ ] Adicionar testes automatizados
- [ ] Implementar notificações por email

## 📄 Licença

Este projeto é privado e proprietário.
