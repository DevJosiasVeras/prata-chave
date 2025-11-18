'use client'

import { useEffect } from 'react'
import { Button } from '@/components/ui/button'
 
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])
 
  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 min-h-[50vh]">
      <h2 className="text-xl font-semibold">Erro no Dashboard</h2>
      <Button onClick={() => reset()}>Tentar novamente</Button>
    </div>
  )
}

