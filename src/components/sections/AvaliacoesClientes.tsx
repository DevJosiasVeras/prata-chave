import { Star } from "lucide-react"

const reviews = [
  { name: "Carla M.", rating: 5, text: "Amei meu anel!", city: "Curitiba, PR" },
  { name: "Pedro H.", rating: 5, text: "Ótimo para revenda.", city: "Salvador, BA" },
  { name: "Luana S.", rating: 4, text: "Muito bonito, chegou rápido.", city: "Porto Alegre, RS" },
  { name: "Marcos T.", rating: 5, text: "Qualidade top.", city: "Recife, PE" },
]

export function AvaliacoesClientes() {
  return (
    <section className="py-16 border-t">
      <div className="container space-y-8">
        <h3 className="font-serif text-2xl font-semibold">Últimas Avaliações</h3>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
           {reviews.map((r, i) => (
             <div key={i} className="space-y-2 p-4 rounded-lg bg-secondary/10">
               <div className="flex text-amber-400">
                 {[...Array(5)].map((_, j) => (
                   <Star key={j} className={`h-4 w-4 ${j < r.rating ? 'fill-current' : 'text-muted'}`} />
                 ))}
               </div>
               <p className="font-medium text-sm">{r.name} <span className="text-xs font-normal text-muted-foreground">- {r.city}</span></p>
               <p className="text-sm text-muted-foreground">{r.text}</p>
             </div>
           ))}
        </div>
      </div>
    </section>
  )
}

