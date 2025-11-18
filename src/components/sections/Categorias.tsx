import Link from "next/link"

const categories = [
  {
    title: "Ouro 18k",
    description: "Elegância e valor eterno",
    material: "OURO_18K",
    color: "bg-[#D4AF37]/10"
  },
  {
    title: "Prata 925",
    description: "Brilho e sofisticação",
    material: "PRATA_925",
    color: "bg-zinc-100 dark:bg-zinc-800"
  },
  {
    title: "Aço Inox",
    description: "Durabilidade e estilo",
    material: "ACO_INOX",
    color: "bg-slate-200 dark:bg-slate-700"
  }
]

export function Categorias() {
  return (
    <section className="py-16">
      <div className="container space-y-8">
        <div className="text-center space-y-2">
          <h2 className="font-serif text-3xl md:text-4xl font-semibold tracking-wide uppercase">Nossas Coleções</h2>
          <p className="text-muted-foreground">Explore por material</p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {categories.map((cat) => (
            <Link key={cat.material} href={`/catalogo?material=${cat.material}`} className="group block">
              <div className={`aspect-[4/5] md:aspect-[3/4] relative overflow-hidden rounded-lg ${cat.color} flex items-center justify-center`}>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors" />
                <div className="text-center p-6">
                   <h3 className="font-serif text-2xl font-medium">{cat.title}</h3>
                   <p className="text-sm text-muted-foreground mt-2">{cat.description}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

