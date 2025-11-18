import { PrismaClient } from '@prisma/client'
import { hash } from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  const password = await hash('Admin123!', 12)

  const admin = await prisma.user.upsert({
    where: { email: 'admin@pratachave.com' },
    update: {},
    create: {
      email: 'admin@pratachave.com',
      name: 'Admin Prata Chave',
      password,
      role: 'ADMIN',
      status: 'ATIVO',
    },
  })

  const revendedor = await prisma.user.upsert({
    where: { email: 'revendedor@teste.com' },
    update: {},
    create: {
      email: 'revendedor@teste.com',
      name: 'Revendedor Teste',
      password,
      role: 'REVENDEDOR',
      status: 'ATIVO',
      cpfCnpj: '12.345.678/0001-90'
    },
  })

  const varejista = await prisma.user.upsert({
    where: { email: 'varejista@teste.com' },
    update: {},
    create: {
      email: 'varejista@teste.com',
      name: 'Varejista Teste',
      password,
      role: 'VAREJISTA',
      status: 'ATIVO',
    },
  })

  // Produtos
  const products = [
    {
      sku: 'AN-OURO-001',
      nome: 'Anel Solitário Ouro 18k',
      descricao: 'Anel clássico solitário em ouro 18k com pedra zircônia.',
      material: 'OURO_18K',
      categoria: 'Anéis',
      precoUnitario: 1200.00,
      precoVarejoSugerido: 2500.00,
      precoAtacadoTier1: 1200.00,
      precoAtacadoTier2: 1100.00,
      estoqueAtual: 10,
      imagemUrl: '/placeholder-ring.png',
      destaque: true,
    },
    {
      sku: 'AN-PRATA-001',
      nome: 'Aliança Prata 925 Batida',
      descricao: 'Aliança em prata 925 com acabamento batido artesanal.',
      material: 'PRATA_925',
      categoria: 'Alianças',
      precoUnitario: 150.00,
      precoVarejoSugerido: 300.00,
      precoAtacadoTier1: 150.00,
      precoAtacadoTier2: 130.00,
      estoqueAtual: 50,
      imagemUrl: '/placeholder-ring.png',
      destaque: true,
    },
    {
      sku: 'AN-ACO-001',
      nome: 'Anel Aço Inox Minimalista',
      descricao: 'Anel em aço inoxidável cirúrgico, design minimalista.',
      material: 'ACO_INOX',
      categoria: 'Anéis',
      precoUnitario: 50.00,
      precoVarejoSugerido: 120.00,
      precoAtacadoTier1: 50.00,
      precoAtacadoTier2: 40.00,
      estoqueAtual: 100,
      imagemUrl: '/placeholder-ring.png',
    },
  ]

  for (const p of products) {
    await prisma.product.upsert({
      where: { sku: p.sku },
      update: {},
      create: {
        ...p,
        material: p.material as any
      },
    })
  }

  console.log({ admin, revendedor, varejista })
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })

