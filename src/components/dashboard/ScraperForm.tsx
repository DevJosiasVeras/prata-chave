'use client'

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useState } from "react"
import { toast } from "sonner"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"

export function ScraperForm() {
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    
    setTimeout(() => {
      toast.info("Funcionalidade em desenvolvimento. Backend preparado.")
      setIsLoading(false)
    }, 1000)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Importar Produtos</CardTitle>
        <CardDescription>Importe produtos de fornecedores externos via URL.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="url">URL do Fornecedor</Label>
            <Input id="url" placeholder="https://..." disabled />
          </div>
          <div className="space-y-2">
            <Label htmlFor="pages">Número de Páginas</Label>
            <Input id="pages" type="number" min={1} defaultValue={1} disabled />
          </div>
          <Button type="submit" disabled={isLoading}>
            {isLoading ? "Importando..." : "Importar (Em Breve)"}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}

