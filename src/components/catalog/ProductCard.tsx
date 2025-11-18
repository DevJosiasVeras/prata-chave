import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { getPriceForUser } from "@/lib/auth/roles"
import { formatPrice } from "@/lib/formatters"
import { User } from "next-auth"
import { Product } from "@prisma/client"

interface ProductCardProps {
  product: Product
  user?: User | null
}

export function ProductCard({ product, user }: ProductCardProps) {
  const price = getPriceForUser(product, user)
  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP || ""
  
  // Link para whatsapp
  const message = `Olá, tenho interesse no produto ${product.nome} (Ref: ${product.sku}).`
  const waLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`

  return (
    <Card className="overflow-hidden h-full flex flex-col border-none shadow-sm hover:shadow-md transition-shadow">
      <div className="aspect-square relative bg-secondary/20">
        {product.imagemUrl ? (
           <Image 
             src={product.imagemUrl} 
             alt={product.nome} 
             fill 
             className="object-cover transition-transform hover:scale-105"
           />
        ) : (
          <div className="flex h-full items-center justify-center text-muted-foreground text-xs">
            Sem imagem
          </div>
        )}
      </div>
      <CardContent className="p-4 flex-1 space-y-2">
        <div className="text-xs text-muted-foreground uppercase tracking-wider">{product.material.replace('_', ' ')}</div>
        <h3 className="font-medium line-clamp-2 text-sm min-h-[2.5rem]">{product.nome}</h3>
        <div className="font-serif text-lg font-semibold text-primary">
          {price ? formatPrice(Number(price)) : "Consulte"}
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button asChild className="w-full" variant="secondary" size="sm">
          <a href={waLink} target="_blank" rel="noopener noreferrer">
            Falar no WhatsApp
          </a>
        </Button>
      </CardFooter>
    </Card>
  )
}

