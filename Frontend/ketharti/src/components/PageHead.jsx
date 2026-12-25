import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import '@fontsource/marcellus/latin-400.css'
import '@fontsource-variable/hanken-grotesk/wght.css'
import '../kv-pages.css'
import Mark from './Mark.jsx'
import { img } from '../data/site.js'
import { calm } from '../fx.js'

gsap.registerPlugin(ScrollTrigger)

export default function PageHead({
  title,
  text,
  image,
  src,
  standalone = false,
  className = '',
  style,
  children,
}) {
  const sectionRef = useRef(null)
  const resolvedSrc = src ?? img(image)

  useLayoutEffect(() => {
    const el = sectionRef.current
    if (!standalone || !el) return

    let glowRaf = 0
    let lastGlow = null
    const onMove = (e) => {
      if (e.pointerType !== 'mouse') return
      lastGlow = { x: e.clientX, y: e.clientY }
      if (glowRaf) return
      glowRaf = requestAnimationFrame(() => {
        glowRaf = 0
        if (!lastGlow) return
        const r = el.getBoundingClientRect()
        el.style.setProperty('--gx', `${lastGlow.x - r.x}px`)
        el.style.setProperty('--gy', `${lastGlow.y - r.y}px`)
      })
    }
    el.addEventListener('pointermove', onMove, { passive: true })

    if (calm) {
      return () => {
        if (glowRaf) cancelAnimationFrame(glowRaf)
        el.removeEventListener('pointermove', onMove)
      }
    }

    const ctx = gsap.context(() => {
      gsap.from('h1', {
        y: 24,
        opacity: 0,
        duration: 0.85,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      })
      gsap.to('.pagehead > img', {
        yPercent: 14,
        scale: 1.1,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true },
      })
      gsap.to('.watermark', {
        rotate: 120,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true },
      })
    }, el)

    return () => {
      ctx.revert()
      if (glowRaf) cancelAnimationFrame(glowRaf)
      el.removeEventListener('pointermove', onMove)
    }
  }, [standalone])

  const section = (
    <section ref={sectionRef} className={`pagehead ${className}`.trim()} style={style}>
      <img src={resolvedSrc} alt="" decoding="async" />
      <Mark className="watermark" />
      <div className="wrap">
        <h1>{title}</h1>
        <p>{text}</p>
        {children}
      </div>
    </section>
  )

  return standalone ? <div className="kv-page">{section}</div> : section
}
