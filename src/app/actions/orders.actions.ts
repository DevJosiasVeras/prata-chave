'use server'

import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"
import { z } from "zod"
import { createSafeActionClient } from "next-safe-action"
import { OrderStatus } from "@prisma/client"

const action = createSafeActionClient()

export const updateOrderStatusAction = action
  .schema(z.object({ id: z.string(), status: z.nativeEnum(OrderStatus) }))
  .action(async ({ parsedInput: { id, status } }) => {
    await prisma.order.update({
      where: { id },
      data: { status },
    })
    revalidatePath("/dashboard/pedidos")
    return { success: true }
  })

