import { useEffect, useRef } from 'react'
import { startIntro } from '@/lib/intro-renderer'
import { useTranslation } from '@/i18n'

export function IntroArtifact({ onComplete }: { onComplete: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const { copy } = useTranslation()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const stop = startIntro(
      canvas,
      copy.intro.name,
      copy.intro.title,
      onComplete,
    )
    const finishWhenHidden = () => {
      if (document.hidden) {
        stop()
        onComplete()
      }
    }
    document.addEventListener('visibilitychange', finishWhenHidden)
    return () => {
      stop()
      document.removeEventListener('visibilitychange', finishWhenHidden)
    }
  }, [copy.intro.name, copy.intro.title, onComplete])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 size-full invert dark:invert-0"
    />
  )
}
