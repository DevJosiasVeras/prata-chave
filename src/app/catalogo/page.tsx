import { prisma } from "@/lib/prisma"
import { CatalogoClient } from "@/components/catalog/CatalogoClient"
import { auth } from "@/lib/auth/auth"
import { Material } from "@prisma/client"

interface PageProps {
  searchParams: Promise<{
    material?: string
    categoria?: string
    ordem?: string
    search?: string
  }>
}

export default async function CatalogoPage(props: PageProps) {
  const searchParams = await props.searchParams
  const userSession = await auth()

  // Build filters
  const where: any = { ativo: true }
  if (searchParams.material) where.material = searchParams.material as Material
  if (searchParams.categoria) where.categoria = searchParams.categoria
  if (searchParams.search) where.nome = { contains: searchParams.search, mode: 'insensitive' }

  // Order
  let orderBy: any = { createdAt: 'desc' }
  if (searchParams.ordem === 'price_asc') orderBy = { precoVarejoSugerido: 'asc' }
  if (searchParams.ordem === 'price_desc') orderBy = { precoVarejoSugerido: 'desc' }

  const products = await prisma.product.findMany({
    where,
    orderBy,
  })

  // Get categories for filter
  const categories = await prisma.product.findMany({
    select: { categoria: true },
    distinct: ['categoria'],
    where: { ativo: true }
  }).then(res => res.map(r => r.categoria))

  return (
    <div className="container py-8">
      <h1 className="font-serif text-3xl font-semibold mb-8">Catálogo Completo</h1>
      <CatalogoClient 
        initialProducts={products} 
        categories={categories} 
        user={userSession?.user} 
      />
    </div>
  )
}

