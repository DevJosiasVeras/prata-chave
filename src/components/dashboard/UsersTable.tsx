'use client'

import { User } from "@prisma/client"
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
import { updateUserStatusAction, updateUserRoleAction } from "@/app/actions/users.actions"
import { toast } from "sonner"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { MoreHorizontal } from "lucide-react"

interface UsersTableProps {
  users: User[]
}

export function UsersTable({ users }: UsersTableProps) {
  const handleStatusChange = async (userId: string, status: 'ATIVO' | 'REJEITADO') => {
    const res = await updateUserStatusAction({ userId, status })
    if (res?.data?.success) toast.success("Status atualizado")
    else toast.error("Erro ao atualizar status")
  }

  const handleRoleChange = async (userId: string, role: 'ADMIN' | 'REVENDEDOR' | 'VAREJISTA') => {
    const res = await updateUserRoleAction({ userId, role })
    if (res?.data?.success) toast.success("Role atualizada")
    else toast.error("Erro ao atualizar role")
  }

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Nome</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Role</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Ações</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {users.map((user) => (
            <TableRow key={user.id}>
              <TableCell className="font-medium">{user.name}</TableCell>
              <TableCell>{user.email}</TableCell>
              <TableCell>
                <Badge variant={user.role === 'ADMIN' ? 'default' : 'secondary'}>
                  {user.role}
                </Badge>
              </TableCell>
              <TableCell>
                <Badge variant={
                  user.status === 'ATIVO' ? 'default' : 
                  user.status === 'PENDENTE' ? 'outline' : 'destructive'
                }>
                  {user.status}
                </Badge>
              </TableCell>
              <TableCell className="text-right">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="h-8 w-8 p-0">
                      <span className="sr-only">Abrir menu</span>
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => handleRoleChange(user.id, 'REVENDEDOR')}>
                      Mudar para Revendedor
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => handleRoleChange(user.id, 'VAREJISTA')}>
                      Mudar para Varejista
                    </DropdownMenuItem>
                    {user.status === 'PENDENTE' && (
                      <>
                        <DropdownMenuItem onClick={() => handleStatusChange(user.id, 'ATIVO')}>
                          Aprovar Cadastro
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleStatusChange(user.id, 'REJEITADO')}>
                          Rejeitar Cadastro
                        </DropdownMenuItem>
                      </>
                    )}
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}

