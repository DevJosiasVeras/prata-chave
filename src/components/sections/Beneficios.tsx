import { CheckCircle, Truck, Shield } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const benefits = [
  {
    icon: Shield,
    title: "Garantia e Qualidade",
    description: "Todas as joias possuem certificação e garantia vitalícia do metal."
  },
  {
    icon: Truck,
    title: "Envio para todo Brasil",
    description: "Logística rápida e segura com rastreamento completo do seu pedido."
  },
  {
    icon: CheckCircle,
    title: "Condições para Revenda",
    description: "Preços especiais e suporte exclusivo para revendedores parceiros."
  }
]

export function Beneficios() {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container">
        <div className="grid gap-8 md:grid-cols-3">
          {benefits.map((item, i) => (
            <Card key={i} className="border-none shadow-none bg-secondary/10">
              <CardContent className="flex flex-col items-center text-center pt-6 p-6 gap-4">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <item.icon className="h-6 w-6" />
                </div>
                <h3 className="font-serif text-xl font-semibold">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

