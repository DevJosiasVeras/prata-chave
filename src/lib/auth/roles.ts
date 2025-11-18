import { User } from "next-auth"
import { Role } from "@prisma/client"

export function isAdmin(user?: User) {
  return user?.role === Role.ADMIN
}

export function isRevendedor(user?: User) {
  return user?.role === Role.REVENDEDOR
}

export function isVarejista(user?: User) {
  return user?.role === Role.VAREJISTA || !user?.role
}

export function getPriceForUser(product: any, user?: User | null) {
  if (!user) return null // "Consulte"
  
  if (user.role === Role.REVENDEDOR) {
    return product.precoAtacadoTier1
  }
  
  // VAREJISTA e ADMIN (na loja pública) veem preço de varejo
  return product.precoVarejoSugerido
}

