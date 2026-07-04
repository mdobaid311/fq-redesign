import { Suspense, useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Navbar } from './Navbar'
import { Footer } from './Footer'
import { Preloader } from './Preloader'
import { RouteTransition } from './RouteTransition'
import { ErrorBoundary } from './ErrorBoundary'
import { Cursor } from '@/components/ui/Cursor'
import { ScrollProgress } from '@/components/ui/ScrollProgress'
import { useSmoothScroll } from '@/hooks/useSmoothScroll'
import { ScrollTrigger } from '@/lib/gsap'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    const lenis = (window as any).__lenis
    if (lenis) lenis.scrollTo(0, { immediate: true })
    else window.scrollTo(0, 0)
    // let the new page mount, then recalc pinned/scrub triggers
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 220)
    return () => clearTimeout(id)
  }, [pathname])
  return null
}

export function Layout() {
  useSmoothScroll()

  useEffect(() => {
    // Recalculate triggers once images/fonts settle on first load
    const onLoad = () => ScrollTrigger.refresh()
    window.addEventListener('load', onLoad)
    document.fonts?.ready.then(() => ScrollTrigger.refresh())
    return () => window.removeEventListener('load', onLoad)
  }, [])

  return (
    <div className="relative min-h-screen bg-ink-950">
      <Preloader />
      <RouteTransition />
      <ScrollToTop />
      <ScrollProgress />
      <Cursor />
      <Navbar />
      <main>
        <ErrorBoundary>
          {/* Lazy route chunks resolve under the RouteTransition curtain;
              the dark fallback prevents any white flash on slow networks. */}
          <Suspense fallback={<div className="min-h-screen bg-ink-950" />}>
            <Outlet />
          </Suspense>
        </ErrorBoundary>
      </main>
      <Footer />
    </div>
  )
}
