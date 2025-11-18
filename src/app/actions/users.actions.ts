'use server'

import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"
import { z } from "zod"
import { createSafeActionClient } from "next-safe-action"
import { hash } from "bcryptjs"
import { Role, Status } from "@prisma/client"

const action = createSafeActionClient()

export const updateUserStatusAction = action
  .schema(z.object({ userId: z.string(), status: z.nativeEnum(Status) }))
  .action(async ({ parsedInput: { userId, status } }) => {
    await prisma.user.update({
      where: { id: userId },
      data: { status },
    })
    revalidatePath("/dashboard/usuarios")
    return { success: true }
  })

export const updateUserRoleAction = action
  .schema(z.object({ userId: z.string(), role: z.nativeEnum(Role) }))
  .action(async ({ parsedInput: { userId, role } }) => {
    await prisma.user.update({
      where: { id: userId },
      data: { role },
    })
    revalidatePath("/dashboard/usuarios")
    return { success: true }
  })

const createUserSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
  role: z.nativeEnum(Role),
  cpfCnpj: z.string().optional(),
})

export const createUserAction = action
  .schema(createUserSchema)
  .action(async ({ parsedInput }) => {
    const hashedPassword = await hash(parsedInput.password, 12)
    await prisma.user.create({
      data: {
        ...parsedInput,
        password: hashedPassword,
        status: Status.ATIVO,
      },
    })
    revalidatePath("/dashboard/usuarios")
    return { success: true }
  })

