import { LoginForm } from "@/components/auth/LoginForm"
import { auth } from "@/lib/auth/auth"
import { redirect } from "next/navigation"

export default async function LoginPage() {
  const session = await auth()
  if (session) {
    if (session.user?.role === "ADMIN") redirect("/dashboard")
    redirect("/catalogo")
  }

  return (
    <main className="min-h-screen flex items-center justify-center p-4 bg-secondary/20">
      <LoginForm />
    </main>
  )
}

