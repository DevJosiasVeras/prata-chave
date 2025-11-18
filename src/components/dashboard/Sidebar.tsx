'use client'

import Link from "next/link"
import { usePathname } from "next/navigation"
import { LayoutDashboard, Users, Package, ShoppingBag, Download, LogOut } from "lucide-react"
import { Button } from "@/components/ui/button"
import { logoutAction } from "@/app/actions/auth.actions"

const navItems = [
  { href: "/dashboard", label: "Visão Geral", icon: LayoutDashboard },
  { href: "/dashboard/usuarios", label: "Usuários", icon: Users },
  { href: "/dashboard/produtos", label: "Produtos", icon: Package },
  { href: "/dashboard/pedidos", label: "Pedidos", icon: ShoppingBag },
  { href: "/dashboard/scraper", label: "Importar", icon: Download },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-64 bg-background border-r flex flex-col hidden md:flex">
      <div className="h-16 flex items-center px-6 border-b">
        <Link href="/dashboard" className="font-serif text-xl font-bold tracking-wide">
          PRATA ADMIN
        </Link>
      </div>
      
      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link key={item.href} href={item.href}>
              <Button 
                variant={isActive ? "secondary" : "ghost"} 
                className="w-full justify-start"
              >
                <item.icon className="mr-2 h-4 w-4" />
                {item.label}
              </Button>
            </Link>
          )
        })}
      </nav>

      <div className="p-4 border-t">
         <form action={logoutAction}>
            <Button variant="outline" className="w-full justify-start" type="submit">
               <LogOut className="mr-2 h-4 w-4" />
               Sair
            </Button>
         </form>
      </div>
    </aside>
  )
}

