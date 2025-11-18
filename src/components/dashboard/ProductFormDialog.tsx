'use client'

import { Product, Material } from "@prisma/client"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { createProductAction, updateProductAction } from "@/app/actions/products.actions"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { toast } from "sonner"
import { useEffect } from "react"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"

const schema = z.object({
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

interface ProductFormDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  product?: Product | null
}

export function ProductFormDialog({ open, onOpenChange, product }: ProductFormDialogProps) {
  const form = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: {
      ativo: true,
      destaque: false,
      material: Material.OURO_18K,
    },
  })

  useEffect(() => {
    if (product) {
      form.reset({
        ...product,
        sku: product.sku || '',
        descricao: product.descricao || '',
        precoUnitario: Number(product.precoUnitario),
        precoVarejoSugerido: Number(product.precoVarejoSugerido),
        precoAtacadoTier1: Number(product.precoAtacadoTier1),
        precoAtacadoTier2: Number(product.precoAtacadoTier2),
        imagemUrl: product.imagemUrl || '',
      })
    } else {
      form.reset({
         ativo: true,
         destaque: false,
         material: Material.OURO_18K,
         nome: "",
         categoria: "",
         sku: "",
         precoUnitario: 0,
         precoVarejoSugerido: 0,
         precoAtacadoTier1: 0,
         precoAtacadoTier2: 0,
         estoqueAtual: 0,
         estoqueMinimo: 0,
         imagemUrl: "",
         descricao: ""
      })
    }
  }, [product, form])

  async function onSubmit(values: z.infer<typeof schema>) {
    const action = product ? updateProductAction : createProductAction
    // @ts-ignore
    const res = await action(values)
    
    if (res?.data?.success) {
      toast.success(product ? "Produto atualizado" : "Produto criado")
      onOpenChange(false)
    } else {
      toast.error("Erro ao salvar produto")
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{product ? "Editar Produto" : "Novo Produto"}</DialogTitle>
        </DialogHeader>
        
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="nome"
                render={({ field }) => (
                  <FormItem className="col-span-2">
                    <FormLabel>Nome</FormLabel>
                    <FormControl><Input {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="sku"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>SKU</FormLabel>
                    <FormControl><Input {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="material"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Material</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Selecione" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="OURO_18K">Ouro 18k</SelectItem>
                        <SelectItem value="PRATA_925">Prata 925</SelectItem>
                        <SelectItem value="ACO_INOX">Aço Inox</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="categoria"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Categoria</FormLabel>
                    <FormControl><Input {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="precoVarejoSugerido"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Preço Varejo</FormLabel>
                    <FormControl><Input type="number" step="0.01" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="precoAtacadoTier1"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Preço Atacado</FormLabel>
                    <FormControl><Input type="number" step="0.01" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="estoqueAtual"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Estoque</FormLabel>
                    <FormControl><Input type="number" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="imagemUrl"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>URL da Imagem</FormLabel>
                    <FormControl><Input {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="ativo"
                render={({ field }) => (
                  <FormItem className="flex items-center space-x-2 space-y-0">
                    <FormControl><Checkbox checked={field.value} onCheckedChange={field.onChange} /></FormControl>
                    <FormLabel>Ativo</FormLabel>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="destaque"
                render={({ field }) => (
                  <FormItem className="flex items-center space-x-2 space-y-0">
                    <FormControl><Checkbox checked={field.value} onCheckedChange={field.onChange} /></FormControl>
                    <FormLabel>Destaque</FormLabel>
                  </FormItem>
                )}
              />
            </div>
            
            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Cancelar</Button>
              <Button type="submit">Salvar</Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  )
}

