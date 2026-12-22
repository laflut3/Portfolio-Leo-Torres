import { lazy, Suspense, useEffect } from 'react'
import { useReducedMotion } from '@/hooks/useReducedMotion'

const IntroArtifact = lazy(async () => {
  const module = await import('@/components/visuals/IntroArtifact')
  return { default: module.IntroArtifact }
})

export function IntroOverlay({ onComplete }: { onComplete: () => void }) {
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (reducedMotion) {
      onComplete()
      return
    }
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onComplete()
    }
    const timeout = window.setTimeout(onComplete, 5000)
    window.addEventListener('keydown', escape)
    return () => {
      window.clearTimeout(timeout)
      window.removeEventListener('keydown', escape)
    }
  }, [onComplete, reducedMotion])

  if (reducedMotion) return null

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-50 overflow-hidden bg-[var(--portfolio-bg-a)]"
    >
      <Suspense fallback={null}>
        <IntroArtifact onComplete={onComplete} />
      </Suspense>
    </div>
  )
}
