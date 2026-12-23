import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)
ScrollTrigger.config({ ignoreMobileResize: true })

export const calm =
  typeof window !== 'undefined' &&
  matchMedia('(prefers-reduced-motion: reduce)').matches

export let lenis = null
let globalActive = false

// Luxury exponential ease-out: crisp initial response, weighted silk deceleration.
const luxuryEase = (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))

/**
 * Starts the single global Lenis instance + GSAP ticker sync + pointer glow/tilt.
 * Designed to be mounted ONCE at app root (SmoothScroll.jsx) so every route shares
 * one continuous, stutter-free smooth scroll engine.
 */
export function initGlobalSmooth({ onScroll } = {}) {
  if (globalActive) return () => {}
  globalActive = true

  // rAF-throttled gold light that follows the pointer on dark sections (zero layout thrashing).
  let glowRaf = 0
  let lastGlow = null
  const glow = (e) => {
    if (e.pointerType !== 'mouse') return
    const s = e.target.closest?.('.pagehead, .footer, .cs, .showcase, .navy')
    if (!s) return
    lastGlow = { s, x: e.clientX, y: e.clientY }
    if (glowRaf) return
    glowRaf = requestAnimationFrame(() => {
      glowRaf = 0
      if (!lastGlow) return
      const r = lastGlow.s.getBoundingClientRect()
      lastGlow.s.style.setProperty('--gx', `${lastGlow.x - r.x}px`)
      lastGlow.s.style.setProperty('--gy', `${lastGlow.y - r.y}px`)
    })
  }
  addEventListener('pointermove', glow, { passive: true })

  if (calm) {
    return () => {
      if (glowRaf) cancelAnimationFrame(glowRaf)
      removeEventListener('pointermove', glow)
      globalActive = false
    }
  }

  lenis = new Lenis({
    duration: 1.15,
    easing: luxuryEase,
    orientation: 'vertical',
    gestureOrientation: 'vertical',
    smoothWheel: true,
    wheelMultiplier: 0.9,
    touchMultiplier: 1.35,
    syncTouch: false,
    autoResize: true,
    infinite: false,
  })

  const handleLenisScroll = (e) => {
    ScrollTrigger.update()
    onScroll?.(e)
  }
  lenis.on('scroll', handleLenisScroll)

  const tick = (t) => lenis?.raf(t * 1000)
  gsap.ticker.add(tick)
  // Official Lenis + GSAP setting for frame-accurate pins & parallax with zero jumps.
  gsap.ticker.lagSmoothing(0)

  // rAF-throttled card tilt for .tilt cards across any page.
  let tiltRaf = 0
  let lastTilt = null
  const tilt = (e) => {
    if (e.pointerType !== 'mouse') return
    const c = e.target.closest?.('.tilt')
    if (!c) return
    lastTilt = { c, x: e.clientX, y: e.clientY }
    if (tiltRaf) return
    tiltRaf = requestAnimationFrame(() => {
      tiltRaf = 0
      if (!lastTilt) return
      const { c: card, x: cx, y: cy } = lastTilt
      const r = card.getBoundingClientRect()
      const x = (cx - r.x) / r.width
      const y = (cy - r.y) / r.height
      card.style.setProperty('--x', x * 100 + '%')
      card.style.setProperty('--y', y * 100 + '%')
      card.style.transform = `perspective(900px) rotateX(${(0.5 - y) * 7}deg) rotateY(${(x - 0.5) * 7}deg)`
    })
  }
  const flat = (e) => {
    const c = e.target.closest?.('.tilt')
    if (c && !c.contains(e.relatedTarget)) c.style.transform = ''
  }
  addEventListener('pointermove', tilt, { passive: true })
  addEventListener('pointerout', flat, { passive: true })

  return () => {
    if (glowRaf) cancelAnimationFrame(glowRaf)
    if (tiltRaf) cancelAnimationFrame(tiltRaf)
    removeEventListener('pointermove', glow)
    removeEventListener('pointermove', tilt)
    removeEventListener('pointerout', flat)
    lenis?.off('scroll', handleLenisScroll)
    gsap.ticker.remove(tick)
    gsap.ticker.lagSmoothing(500, 33)
    lenis?.destroy()
    lenis = null
    globalActive = false
  }
}

/**
 * Kept for compatibility with Home.jsx / Creatificate.jsx.
 * Delegates to the single global Lenis instance when already active.
 */
export function startSmooth() {
  if (globalActive) return () => {}
  return initGlobalSmooth()
}

export function resetScroll() {
  lenis?.stop()
  window.scrollTo(0, 0)
  document.documentElement.scrollTop = 0
  document.body.scrollTop = 0
  lenis?.scrollTo(0, { immediate: true, force: true })
  lenis?.start()
  const id = requestAnimationFrame(() => {
    window.scrollTo(0, 0)
    lenis?.scrollTo(0, { immediate: true, force: true })
  })
  return () => cancelAnimationFrame(id)
}

// Scroll effects shared by Ketharti Venture pages, scoped to rootEl so other pages stay untouched.
export function pageMotion(rootEl) {
  if (calm || !rootEl) return () => {}
  const ctx = gsap.context(() => {
    gsap.from('h1', {
      y: 24,
      opacity: 0,
      duration: 0.85,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
    })
    gsap.utils.toArray('h2:not(.hero-lines h2, .cs h2, dialog h2)').forEach((el) =>
      gsap.from(el, {
        y: 24,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: el, start: 'top 90%', once: true },
      })
    )
    gsap.utils.toArray('.card figure, .split figure').forEach((el) => {
      gsap.from(el, {
        y: 22,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: el, start: 'top 92%', once: true },
      })
      const im = el.querySelector('img')
      if (im)
        gsap.fromTo(
          im,
          { scale: 1.14, yPercent: -4 },
          { scale: 1.08, yPercent: 4, ease: 'none', scrollTrigger: { trigger: el, scrub: true } }
        )
    })
    gsap.utils.toArray('[data-count]').forEach((el) =>
      gsap.from(el, {
        textContent: 0,
        duration: 1.3,
        snap: { textContent: 1 },
        scrollTrigger: { trigger: el, start: 'top 92%', once: true },
      })
    )
    if (rootEl.querySelector('.pagehead'))
      gsap.to('.pagehead > img', {
        yPercent: 14,
        scale: 1.1,
        ease: 'none',
        scrollTrigger: { trigger: '.pagehead', start: 'top top', end: 'bottom top', scrub: true },
      })
    if (rootEl.querySelector('.watermark'))
      gsap.to('.watermark', {
        rotate: 120,
        ease: 'none',
        scrollTrigger: { trigger: '.pagehead', start: 'top top', end: 'bottom top', scrub: true },
      })
  }, rootEl)
  return () => ctx.revert()
}

export function refreshTriggers() {
  const fix = () => {
    lenis?.resize()
    ScrollTrigger.sort()
    ScrollTrigger.refresh()
  }
  const t = setTimeout(fix, 220)
  document.fonts?.ready?.then(fix)
  return () => clearTimeout(t)
}
