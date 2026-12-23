import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react'
import { Outlet, useLocation } from '@tanstack/react-router'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { ScrollSmoother as ScrollSmootherType } from 'gsap/ScrollSmoother'
import { Footer } from '@/components/layout/Footer'
import { Header } from '@/components/layout/Header'
import { IntroOverlay } from '@/components/layout/IntroOverlay'
import { usePortfolioAnimation } from '@/hooks/usePortfolioAnimation'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { type Locale, useTranslation } from '@/i18n'

export function PortfolioLayout({ locale }: { locale: Locale }) {
  const pageRef = useRef<HTMLDivElement>(null)
  const smoothWrapperRef = useRef<HTMLDivElement>(null)
  const smoothContentRef = useRef<HTMLDivElement>(null)
  const smootherRef = useRef<InstanceType<typeof ScrollSmootherType> | null>(
    null,
  )
  const [introComplete, setIntroComplete] = useState(false)
  const location = useLocation()
  const { copy } = useTranslation()
  const reducedMotion = useReducedMotion()

  useLayoutEffect(() => {
    if (reducedMotion || !smoothWrapperRef.current || !smoothContentRef.current)
      return

    let active = true
    let smoother: InstanceType<typeof ScrollSmootherType> | null = null

    void import('gsap/ScrollSmoother').then(({ ScrollSmoother }) => {
      if (!active) return
      gsap.registerPlugin(ScrollTrigger, ScrollSmoother)
      smoother = ScrollSmoother.create({
        wrapper: smoothWrapperRef.current!,
        content: smoothContentRef.current!,
        smooth: 1.15,
        smoothTouch: 0.12,
        effects: false,
      })
      smootherRef.current = smoother
    })

    return () => {
      active = false
      smoother?.kill()
      if (smootherRef.current === smoother) smootherRef.current = null
    }
  }, [reducedMotion])

  const previousPath = useRef(location.pathname)
  useEffect(() => {
    if (previousPath.current === location.pathname) return
    previousPath.current = location.pathname

    const smoother = smootherRef.current
    if (reducedMotion || !smoother) {
      window.scrollTo({ top: 0, behavior: 'instant' })
      return
    }

    smoother.scrollTo(0, true)
  }, [location.pathname, reducedMotion])

  useEffect(() => {
    document.documentElement.lang = copy.htmlLang
  }, [copy.htmlLang])

  const handleIntroComplete = useCallback(() => setIntroComplete(true), [])
  usePortfolioAnimation(
    pageRef,
    introComplete,
    location.pathname,
    reducedMotion,
  )

  return (
    <div
      ref={pageRef}
      className="relative min-h-svh overflow-x-clip bg-[var(--portfolio-bg-a)] text-foreground"
    >
      <div
        id="portfolio-scroll-progress"
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-50 h-0.5 origin-left scale-x-0 bg-[var(--portfolio-accent)]"
      />
      <Header locale={locale} />
      <div ref={smoothWrapperRef} className="portfolio-scroll-wrapper">
        <div ref={smoothContentRef} className="portfolio-scroll-content">
          <main className="relative mx-auto w-[min(1480px,calc(100%_-_48px))] max-md:w-[min(100%_-_28px,1480px)]">
            <Outlet />
          </main>
          <Footer />
        </div>
      </div>
      {!introComplete && <IntroOverlay onComplete={handleIntroComplete} />}
    </div>
  )
}
