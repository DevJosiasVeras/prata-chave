'use client'

import { Canvas } from "@react-three/fiber"
import { Environment, OrbitControls } from "@react-three/drei"
import { RingModel } from "./RingModel"
import { Suspense } from "react"

export function Canvas3D() {
  return (
    <Canvas shadows camera={{ position: [0, 1, 4], fov: 50 }} className="h-full w-full">
      <ambientLight intensity={0.5} />
      <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
      <Suspense fallback={null}>
        <RingModel />
        <Environment preset="city" />
      </Suspense>
      <OrbitControls enableZoom={false} enablePan={false} autoRotate={false} />
    </Canvas>
  )
}

