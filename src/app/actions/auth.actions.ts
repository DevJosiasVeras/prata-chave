'use server'

import { signIn, signOut } from "@/lib/auth/auth"
import { z } from "zod"
import { createSafeActionClient } from "next-safe-action"
import { AuthError } from "next-auth"

const action = createSafeActionClient()

export const loginAction = action
  .schema(z.object({
    email: z.string().email(),
    password: z.string().min(6)
  }))
  .action(async ({ parsedInput: { email, password } }) => {
    try {
      await signIn("credentials", {
        email,
        password,
        redirect: false,
      })
      return { success: true }
    } catch (error) {
      if (error instanceof AuthError) {
        switch (error.type) {
          case "CredentialsSignin":
            return { success: false, error: "Credenciais inválidas." }
          default:
            return { success: false, error: "Erro ao fazer login." }
        }
      }
      throw error
    }
  })

export async function logoutAction() {
  await signOut({ redirectTo: '/' })
}

