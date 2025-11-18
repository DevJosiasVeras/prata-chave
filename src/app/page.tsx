import { Hero } from "@/components/sections/Hero";
import { Beneficios } from "@/components/sections/Beneficios";
import { Categorias } from "@/components/sections/Categorias";
import { Depoimentos } from "@/components/sections/Depoimentos";
import { CatalogoDestaque } from "@/components/sections/CatalogoDestaque";
import { AvaliacoesClientes } from "@/components/sections/AvaliacoesClientes";
import { Suspense } from "react";

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen">
      <Hero />
      <Beneficios />
      <Categorias />
      <Depoimentos />
      <Suspense fallback={<div className="py-24 text-center">Carregando destaques...</div>}>
        <CatalogoDestaque />
      </Suspense>
      <AvaliacoesClientes />
    </main>
  );
}
