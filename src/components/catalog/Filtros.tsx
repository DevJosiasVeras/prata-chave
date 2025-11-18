'use client'

import { useRouter, useSearchParams } from "next/navigation"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Button } from "@/components/ui/button"

interface FiltrosProps {
  categories: string[]
}

export function Filtros({ categories }: FiltrosProps) {
  const router = useRouter()
  const searchParams = useSearchParams()

  const updateFilter = (key: string, value: string | null) => {
    const params = new URLSearchParams(searchParams.toString())
    if (value) {
      params.set(key, value)
    } else {
      params.delete(key)
    }
    router.push(`/catalogo?${params.toString()}`)
  }

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <h3 className="font-medium">Materiais</h3>
        <div className="space-y-2">
          {['OURO_18K', 'PRATA_925', 'ACO_INOX'].map((mat) => (
            <div key={mat} className="flex items-center space-x-2">
              <Checkbox 
                id={mat} 
                checked={searchParams.get('material') === mat}
                onCheckedChange={(checked) => updateFilter('material', checked ? mat : null)}
              />
              <Label htmlFor={mat} className="text-sm font-normal capitalize">
                {mat.replace('_', ' ').toLowerCase()}
              </Label>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="font-medium">Categoria</h3>
        <Select 
          value={searchParams.get('categoria') || "all"} 
          onValueChange={(val) => updateFilter('categoria', val === "all" ? null : val)}
        >
          <SelectTrigger>
            <SelectValue placeholder="Selecione..." />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todas</SelectItem>
            {categories.map(c => (
              <SelectItem key={c} value={c}>{c}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-4">
        <h3 className="font-medium">Ordenação</h3>
        <Select 
          value={searchParams.get('ordem') || "default"} 
          onValueChange={(val) => updateFilter('ordem', val)}
        >
          <SelectTrigger>
            <SelectValue placeholder="Padrão" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="default">Mais Recentes</SelectItem>
            <SelectItem value="price_asc">Menor Preço</SelectItem>
            <SelectItem value="price_desc">Maior Preço</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {searchParams.toString() && (
        <Button variant="ghost" className="w-full" onClick={() => router.push('/catalogo')}>
          Limpar Filtros
        </Button>
      )}
    </div>
  )
}

