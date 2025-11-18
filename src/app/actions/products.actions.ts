'use server'

import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"
import { z } from "zod"
import { createSafeActionClient } from "next-safe-action"
import { Material } from "@prisma/client"

const action = createSafeActionClient()

const productSchema = z.object({
  id: z.string().optional(),
  sku: z.string().optional(),
  nome: z.string().min(2),
  descricao: z.string().optional(),
  material: z.nativeEnum(Material),
  categoria: z.string(),
  precoUnitario: z.coerce.number().min(0),
  precoVarejoSugerido: z.coerce.number().min(0),
  precoAtacadoTier1: z.coerce.number().min(0),
  precoAtacadoTier2: z.coerce.number().min(0),
  estoqueMinimo: z.coerce.number().int().min(0),
  estoqueAtual: z.coerce.number().int().min(0),
  imagemUrl: z.string().url().optional().or(z.literal('')),
  ativo: z.boolean().default(true),
  destaque: z.boolean().default(false),
})

export const createProductAction = action
  .schema(productSchema)
  .action(async ({ parsedInput }) => {
    const data = { ...parsedInput }
    if (!data.sku) {
      data.sku = `PROD-${Date.now()}`
    }
    
    const { id, ...createData } = data
    
    await prisma.product.create({
      data: createData,
    })
    revalidatePath("/dashboard/produtos")
    return { success: true }
  })

export const updateProductAction = action
  .schema(productSchema.required({ id: true }))
  .action(async ({ parsedInput }) => {
    const { id, ...updateData } = parsedInput
    await prisma.product.update({
      where: { id },
      data: updateData,
    })
    revalidatePath("/dashboard/produtos")
    return { success: true }
  })

export const deleteProductAction = action
  .schema(z.object({ id: z.string() }))
  .action(async ({ parsedInput: { id } }) => {
    await prisma.product.delete({ where: { id } })
    revalidatePath("/dashboard/produtos")
    return { success: true }
  })

