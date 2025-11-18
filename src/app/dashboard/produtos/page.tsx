import { prisma } from "@/lib/prisma"
import { ProductsTable } from "@/components/dashboard/ProductsTable"

export default async function ProductsPage() {
  const products = await prisma.product.findMany({ orderBy: { createdAt: 'desc' } })

  return (
    <div className="space-y-8">
      <h1 className="font-serif text-3xl font-semibold">Produtos</h1>
      <ProductsTable products={products} />
    </div>
  )
}

