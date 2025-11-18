'use client'

import { useGLTF } from "@react-three/drei"
import { useRef } from "react"
import { Group } from "three"
import gsap from "gsap"
import useIsomorphicLayoutEffect from "@/lib/gsap/useIsomorphicLayoutEffect"

export function RingModel() {
  const { scene } = useGLTF("/anel3d.glb")
  const ref = useRef<Group>(null)

  useIsomorphicLayoutEffect(() => {
    if (!ref.current) return
    
    // Intro animation
    gsap.from(ref.current.scale, {
      x: 0, y: 0, z: 0,
      duration: 1.5,
      ease: "elastic.out(1, 0.5)"
    })
    
    gsap.to(ref.current.rotation, {
      y: Math.PI * 2,
      duration: 20,
      repeat: -1,
      ease: "none"
    })
  }, [])

  return <primitive object={scene} ref={ref} scale={1.5} position={[0, -0.5, 0]} />
}

useGLTF.preload("/anel3d.glb")

