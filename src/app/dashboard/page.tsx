import { prisma } from "@/lib/prisma"
import { MetricCard } from "@/components/dashboard/MetricCard"
import { Users, Package, ShoppingBag, Download } from "lucide-react"

export default async function DashboardPage() {
  const [userCount, productCount, orderCount, scrapedCount] = await Promise.all([
    prisma.user.count(),
    prisma.product.count(),
    prisma.order.count(),
    prisma.scrapedProduct.count(),
  ])

  return (
    <div className="space-y-8">
      <h1 className="font-serif text-3xl font-semibold">Visão Geral</h1>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <MetricCard 
          title="Total de Usuários" 
          value={userCount} 
          icon={Users} 
        />
        <MetricCard 
          title="Produtos Cadastrados" 
          value={productCount} 
          icon={Package} 
        />
        <MetricCard 
          title="Pedidos Realizados" 
          value={orderCount} 
          icon={ShoppingBag} 
        />
        <MetricCard 
          title="Produtos Importados" 
          value={scrapedCount} 
          icon={Download}
          description="Via Scraper" 
        />
      </div>
    </div>
  )
}

