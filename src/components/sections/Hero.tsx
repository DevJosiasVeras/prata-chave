'use client'

import Link from "next/link"
import { Button } from "@/components/ui/button"
import dynamic from "next/dynamic"
import { useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import useIsomorphicLayoutEffect from "@/lib/gsap/useIsomorphicLayoutEffect"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

const Canvas3D = dynamic(() => import("@/components/3d/Canvas3D").then(mod => mod.Canvas3D), { ssr: false })

export function Hero() {
  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP || ""
  const containerRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLDivElement>(null)
  const benefitsRef = useRef<HTMLDivElement>(null)

  useIsomorphicLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=200%", 
          scrub: true,
          pin: true,
        }
      })

      // 1. Title fades out
      tl.to(textRef.current, { opacity: 0, y: -50, duration: 1 })

      // 2. Benefits fade in (while ring is still center)
      tl.fromTo(benefitsRef.current, 
        { opacity: 0, scale: 0.8 }, 
        { opacity: 1, scale: 1, duration: 1 }
      )
      
      // 3. Hold for a bit
      tl.to({}, { duration: 0.5 })

      // 4. Benefits fade out
      tl.to(benefitsRef.current, { opacity: 0, scale: 1.2, duration: 0.5 })

      // 5. Ring moves to side/fades out
      tl.to(ringRef.current, { x: "50%", scale: 0.5, opacity: 0, duration: 1 })

    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={containerRef} className="relative h-screen w-full overflow-hidden bg-gradient-to-b from-background to-secondary/20">
      <div ref={ringRef} className="absolute inset-0 z-0 flex items-center justify-center">
         <Canvas3D />
      </div>
      
      {/* Benefits Overlay (Hidden initially) */}
      <div ref={benefitsRef} className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none opacity-0">
         <div className="grid grid-cols-1 md:grid-cols-2 gap-x-40 gap-y-20 md:gap-60 text-center">
            <div className="bg-background/80 backdrop-blur-sm p-4 rounded-xl border border-border/50">
              <h3 className="text-xl font-serif text-primary">Ouro 18k</h3>
              <p className="text-sm text-muted-foreground">Certificado</p>
            </div>
            <div className="bg-background/80 backdrop-blur-sm p-4 rounded-xl border border-border/50">
              <h3 className="text-xl font-serif text-primary">Prata 925</h3>
              <p className="text-sm text-muted-foreground">Legítima</p>
            </div>
            <div className="bg-background/80 backdrop-blur-sm p-4 rounded-xl border border-border/50">
               <h3 className="text-xl font-serif text-primary">Aço Inox</h3>
               <p className="text-sm text-muted-foreground">Durabilidade</p>
            </div>
            <div className="bg-background/80 backdrop-blur-sm p-4 rounded-xl border border-border/50">
               <h3 className="text-xl font-serif text-primary">Atacado</h3>
               <p className="text-sm text-muted-foreground">Para Revenda</p>
            </div>
         </div>
      </div>

      <div ref={textRef} className="container relative z-10 flex h-full flex-col items-center justify-center text-center pointer-events-none">
        <div className="pointer-events-auto max-w-3xl space-y-6">
          <h1 className="font-serif text-5xl md:text-7xl font-semibold tracking-wide uppercase animate-in fade-in slide-in-from-bottom-4 duration-1000">
            Prata Chave
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
            Joias em Ouro 18k, Prata 925 e Aço Inox de Alta Qualidade
          </p>
          <div className="animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-400">
             <Button asChild size="lg" className="rounded-full px-8 text-base">
               <Link href={`https://wa.me/${whatsappNumber}`} target="_blank">
                 Falar no WhatsApp
               </Link>
             </Button>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-center z-10">
        <span className="text-sm text-muted-foreground block mb-2">Role para explorar</span>
        <div className="w-px h-8 bg-muted-foreground mx-auto"></div>
      </div>
    </section>
  )
}
