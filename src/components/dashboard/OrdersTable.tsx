'use client'

import { Order, OrderStatus, User, OrderItem, Product } from "@prisma/client"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { updateOrderStatusAction } from "@/app/actions/orders.actions"
import { toast } from "sonner"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { MoreHorizontal, Eye } from "lucide-react"
import { formatPrice } from "@/lib/formatters"
import { useState } from "react"
import { OrderDetailsDialog } from "./OrderDetailsDialog"

type OrderWithUser = Order & { 
  user: User
  items: (OrderItem & { product: Product })[]
}

interface OrdersTableProps {
  orders: OrderWithUser[]
}

export function OrdersTable({ orders }: OrdersTableProps) {
  const [selectedOrder, setSelectedOrder] = useState<OrderWithUser | null>(null)
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  const handleStatusChange = async (id: string, status: OrderStatus) => {
    const res = await updateOrderStatusAction({ id, status })
    if (res?.data?.success) toast.success("Status atualizado")
    else toast.error("Erro ao atualizar status")
  }

  const getStatusColor = (status: OrderStatus) => {
    switch(status) {
      case 'PENDENTE': return 'outline'
      case 'ENVIADO': return 'default'
      case 'CANCELADO': return 'destructive'
      default: return 'secondary'
    }
  }

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>ID</TableHead>
            <TableHead>Cliente</TableHead>
            <TableHead>Data</TableHead>
            <TableHead>Valor Total</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Ações</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {orders.map((order) => (
            <TableRow key={order.id}>
              <TableCell className="font-medium text-xs">{order.id.substring(0, 8)}...</TableCell>
              <TableCell>{order.user.name} <span className="text-xs text-muted-foreground">({order.user.role})</span></TableCell>
              <TableCell>{new Date(order.createdAt).toLocaleDateString()}</TableCell>
              <TableCell>{formatPrice(Number(order.valorTotal))}</TableCell>
              <TableCell>
                <Badge variant={getStatusColor(order.status)}>
                  {order.status}
                </Badge>
              </TableCell>
              <TableCell className="text-right space-x-2">
                <Button 
                  variant="ghost" 
                  size="icon" 
                  onClick={() => { setSelectedOrder(order); setIsDialogOpen(true) }}
                  title="Ver Detalhes"
                >
                  <Eye className="h-4 w-4" />
                </Button>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="h-8 w-8 p-0">
                      <span className="sr-only">Abrir menu</span>
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => handleStatusChange(order.id, 'PENDENTE')}>
                      Marcar como Pendente
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => handleStatusChange(order.id, 'ENVIADO')}>
                      Marcar como Enviado
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => handleStatusChange(order.id, 'CANCELADO')}>
                      Marcar como Cancelado
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <OrderDetailsDialog 
        open={isDialogOpen} 
        onOpenChange={setIsDialogOpen} 
        order={selectedOrder} 
      />
    </div>
  )
}
