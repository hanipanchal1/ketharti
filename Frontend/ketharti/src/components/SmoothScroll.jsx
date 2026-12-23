import { useEffect, useLayoutEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { initGlobalSmooth, lenis, refreshTriggers, resetScroll } from '../fx.js'

/**
 * Mounts the single global Lenis smooth-scroll instance for the entire site,
 * drives the ultra-thin antique-gold scroll progress bar without React re-renders,
 * and handles crisp scroll resets + ScrollTrigger refreshes on route changes.
 */
export default function SmoothScroll() {
  const progressRef = useRef(null)
  const { pathname } = useLocation()
  const isFirstRender = useRef(true)

  useLayoutEffect(() => {
    const stop = initGlobalSmooth({
      onScroll: ({ progress }) => {
        if (progressRef.current) {
          progressRef.current.style.transform = `scaleX(${progress ?? 0})`
        }
      },
    })
    return stop
  }, [])

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false
      const stopRefresh = refreshTriggers()
      return stopRefresh
    }

    if (progressRef.current) {
      progressRef.current.style.transform = 'scaleX(0)'
    }
    const stopReset = resetScroll()
    const stopRefresh = refreshTriggers()
    return () => {
      stopReset()
      stopRefresh()
    }
  }, [pathname])

  // Ensure Lenis recalculates bounds if fonts or images finish loading dynamically.
  useEffect(() => {
    const onResize = () => lenis?.resize()
    window.addEventListener('load', onResize, { once: true })
    return () => window.removeEventListener('load', onResize)
  }, [])

  return <div ref={progressRef} className="kv-scroll-progress" aria-hidden="true" />
}
