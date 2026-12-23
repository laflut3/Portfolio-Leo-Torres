import { type RefObject, useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function usePortfolioAnimation(
  pageRef: RefObject<HTMLDivElement | null>,
  enabled = true,
  path = '',
  reducedMotion = false,
) {
  useLayoutEffect(() => {
    if (!pageRef.current || !enabled) return

    const progress = document.querySelector<HTMLElement>(
      '#portfolio-scroll-progress',
    )
    const updateProgress = () => {
      if (!progress) return
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight
      const ratio = maxScroll > 0 ? window.scrollY / maxScroll : 0
      progress.style.transform = `scaleX(${Math.max(0, Math.min(1, ratio))})`
    }

    updateProgress()
    window.addEventListener('scroll', updateProgress, { passive: true })

    const context = gsap.context(() => {
      if (reducedMotion) {
        gsap.set('[data-reveal]', {
          clearProps: 'all',
        })
        return
      }

      const revealItems = gsap.utils.toArray<HTMLElement>('[data-reveal]')

      revealItems.forEach((item, index) => {
        gsap.fromTo(
          item,
          { autoAlpha: 0, filter: 'blur(4px)', y: 18 },
          {
            autoAlpha: 1,
            filter: 'blur(0px)',
            y: 0,
            duration: 0.68,
            delay: Math.min(index % 4, 3) * 0.045,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 88%',
              once: true,
            },
          },
        )
      })
    }, pageRef)

    return () => {
      window.removeEventListener('scroll', updateProgress)
      context.revert()
    }
  }, [pageRef, enabled, path, reducedMotion])
}
