import Link from "next/link"
import { prisma } from "@/lib/prisma"
import { Button } from "@/components/ui/button"
import { ProductCard } from "@/components/catalog/ProductCard"
import { auth } from "@/lib/auth/auth"

export async function CatalogoDestaque() {
  const products = await prisma.product.findMany({
    where: { destaque: true, ativo: true },
    take: 4,
  })
  const session = await auth()

  return (
    <section className="py-16 bg-secondary/5">
      <div className="container space-y-8">
        <div className="flex flex-col md:flex-row justify-between items-end md:items-end gap-4">
          <div className="space-y-2">
            <h2 className="font-serif text-3xl md:text-4xl font-semibold tracking-wide uppercase">Destaques</h2>
            <p className="text-muted-foreground">As peças mais desejadas do momento</p>
          </div>
          <Button asChild variant="outline">
            <Link href="/catalogo">Ver coleção completa</Link>
          </Button>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {products.map(product => (
            <ProductCard key={product.id} product={product} user={session?.user} />
          ))}
        </div>
      </div>
    </section>
  )
}

