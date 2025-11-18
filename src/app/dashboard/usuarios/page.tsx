import { prisma } from "@/lib/prisma"
import { UsersTable } from "@/components/dashboard/UsersTable"
import { NewUserDialog } from "@/components/dashboard/NewUserDialog"

export default async function UsersPage() {
  const users = await prisma.user.findMany({ orderBy: { createdAt: 'desc' } })

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="font-serif text-3xl font-semibold">Usuários</h1>
        <NewUserDialog />
      </div>
      
      <UsersTable users={users} />
    </div>
  )
}
