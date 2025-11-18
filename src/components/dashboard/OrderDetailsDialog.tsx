'use client'

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { formatPrice } from "@/lib/formatters"
import { Order, OrderItem, Product, User } from "@prisma/client"

type OrderWithDetails = Order & {
  user: User
  items: (OrderItem & { product: Product })[]
}

interface OrderDetailsDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  order: OrderWithDetails | null
}

export function OrderDetailsDialog({ open, onOpenChange, order }: OrderDetailsDialogProps) {
  if (!order) return null

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle>Detalhes do Pedido #{order.id.substring(0, 8)}</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <h4 className="font-medium text-sm text-muted-foreground">Cliente</h4>
              <p>{order.user.name}</p>
              <p className="text-sm text-muted-foreground">{order.user.email}</p>
              <p className="text-sm text-muted-foreground">{order.user.role}</p>
            </div>
            <div>
              <h4 className="font-medium text-sm text-muted-foreground">Informações</h4>
              <p>Data: {new Date(order.createdAt).toLocaleDateString()}</p>
              <p>Status: {order.status}</p>
              <p>Total: {formatPrice(Number(order.valorTotal))}</p>
            </div>
          </div>

          <div className="border rounded-md">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Produto</TableHead>
                  <TableHead className="text-right">Qtd</TableHead>
                  <TableHead className="text-right">Preço Unit.</TableHead>
                  <TableHead className="text-right">Total</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {order.items.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell>{item.product.nome}</TableCell>
                    <TableCell className="text-right">{item.quantidade}</TableCell>
                    <TableCell className="text-right">{formatPrice(Number(item.precoUnitario))}</TableCell>
                    <TableCell className="text-right">
                      {formatPrice(Number(item.precoUnitario) * item.quantidade)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {order.observacoes && (
            <div>
               <h4 className="font-medium text-sm text-muted-foreground">Observações</h4>
               <p className="text-sm">{order.observacoes}</p>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}

