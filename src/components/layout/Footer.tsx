import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t bg-background py-12">
      <div className="container grid grid-cols-1 gap-8 md:grid-cols-3">
        <div>
          <h3 className="font-serif text-xl font-semibold tracking-wide uppercase mb-4">
            Prata Chave
          </h3>
          <p className="text-muted-foreground text-sm">
            Joias em Ouro 18k, Prata 925 e Aço Inox de Alta Qualidade.
            Especialistas em revenda e atacado.
          </p>
        </div>
        <div>
          <h4 className="font-medium mb-4">Links Rápidos</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link href="/catalogo" className="hover:text-primary">Catálogo</Link></li>
            <li><Link href="/login" className="hover:text-primary">Área do Cliente</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-medium mb-4">Contato</h4>
          <p className="text-sm text-muted-foreground mb-2">
            WhatsApp: (11) 99999-9999
          </p>
          <p className="text-sm text-muted-foreground">
            Email: contato@pratachave.com
          </p>
        </div>
      </div>
      <div className="container mt-12 pt-8 border-t text-center text-sm text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} Prata Chave. Todos os direitos reservados.</p>
      </div>
    </footer>
  )
}

