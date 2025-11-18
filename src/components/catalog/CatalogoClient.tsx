'use client'

import { Product } from "@prisma/client"
import { ProductCard } from "./ProductCard"
import { Filtros } from "./Filtros"

interface CatalogoClientProps {
  initialProducts: Product[]
  categories: string[]
  user?: any
}

export function CatalogoClient({ initialProducts, categories, user }: CatalogoClientProps) {
  return (
    <div className="flex flex-col md:flex-row gap-8">
      <aside className="w-full md:w-64 shrink-0">
        <Filtros categories={categories} />
      </aside>
      <div className="flex-1">
        {initialProducts.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground">
            Nenhum produto encontrado.
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
            {initialProducts.map(p => (
              <ProductCard key={p.id} product={p} user={user} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

