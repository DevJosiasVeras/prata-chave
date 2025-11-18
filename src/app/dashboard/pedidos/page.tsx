import { prisma } from "@/lib/prisma"
import { OrdersTable } from "@/components/dashboard/OrdersTable"

export default async function OrdersPage() {
  const orders = await prisma.order.findMany({
    include: { 
      user: true,
      items: {
        include: {
          product: true
        }
      }
    },
    orderBy: { createdAt: 'desc' }
  })

  return (
    <div className="space-y-8">
      <h1 className="font-serif text-3xl font-semibold">Pedidos</h1>
      <OrdersTable orders={orders} />
    </div>
  )
}
