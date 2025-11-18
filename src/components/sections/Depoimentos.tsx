import { Card, CardContent } from "@/components/ui/card"
import { Quote } from "lucide-react"

const testimonials = [
  {
    text: "A qualidade das peças é impressionante. Meus clientes amaram!",
    author: "Maria Silva",
    role: "Revendedora",
    location: "São Paulo, SP"
  },
  {
    text: "Atendimento excelente e entrega super rápida. Recomendo.",
    author: "João Souza",
    role: "Cliente",
    location: "Rio de Janeiro, RJ"
  },
  {
    text: "As alianças são perfeitas, acabamento impecável.",
    author: "Ana Costa",
    role: "Cliente",
    location: "Belo Horizonte, MG"
  }
]

export function Depoimentos() {
  return (
    <section className="py-16 bg-zinc-50 dark:bg-zinc-900">
      <div className="container text-center space-y-12">
        <h2 className="font-serif text-3xl md:text-4xl font-semibold tracking-wide uppercase">O que dizem nossos clientes</h2>
        <div className="grid gap-8 md:grid-cols-3">
          {testimonials.map((t, i) => (
             <Card key={i} className="border-none shadow-md bg-background">
               <CardContent className="pt-8 pb-8 px-6 space-y-4">
                 <Quote className="h-8 w-8 text-primary/20 mx-auto" />
                 <p className="text-muted-foreground italic">"{t.text}"</p>
                 <div>
                   <p className="font-semibold">{t.author}</p>
                   <p className="text-xs text-muted-foreground">{t.role} - {t.location}</p>
                 </div>
               </CardContent>
             </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

