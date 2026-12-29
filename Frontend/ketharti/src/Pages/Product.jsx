import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import '@fontsource/marcellus/latin-400.css'
import '@fontsource-variable/hanken-grotesk/wght.css'
import 'lenis/dist/lenis.css'
import '../kv-pages.css'
import { calm, lenis, pageMotion, refreshTriggers } from '../fx.js'
import { categories, img } from '../data/site.js'
import PageHead from '../components/PageHead.jsx'
import Filters from '../components/Filters.jsx'
import { useSeo } from '../hooks/useSeo.js'

export default function Product() {
  const [params, setParams] = useSearchParams()
  const line = params.get('line')
  const shown = categories.filter((c) => !line || c.id === line)
  const pick = (id) => setParams(id ? { line: id } : {}, { replace: true })
  const root = useRef()
  const drawer = useRef()
  const [item, setItem] = useState(null)

  useSeo({
    title: 'Products | Ketharti Ventures Pvt. Ltd.',
    description:
      'Explore our export range across five categories: packaging material, spices and vegetables, agriculture products, biodegradable products, and handicrafts.',
    path: '/products',
  })

  useLayoutEffect(() => {
    const stopMotion = pageMotion(root.current)
    return stopMotion
  }, [])

  useEffect(() => {
    return refreshTriggers()
  }, [])

  const quick = (p, lineName) => {
    setItem({ ...p, line: lineName })
    lenis?.stop()
    drawer.current.showModal()
  }

  useLayoutEffect(() => {
    if (calm) return
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.cards').forEach((g) =>
        gsap.from(g.children, {
          y: 36,
          opacity: 0,
          stagger: 0.06,
          duration: 0.75,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: g, start: 'top 88%', once: true },
        }),
      )
      gsap.utils.toArray('.banner img').forEach((im) =>
        gsap.fromTo(im, { yPercent: -14 }, { yPercent: 14, ease: 'none', scrollTrigger: { trigger: im.parentNode, scrub: true } }),
      )
    }, root)
    ScrollTrigger.refresh()
    return () => ctx.revert()
  }, [line])

  return (
    <div ref={root} className="kv-page">
      <PageHead image="turmeric" title="Our products" text="Explore our export range across five categories. Contact our desk for specifications and a custom quotation." />
      <Filters label="Filter by product line">
        <button aria-pressed={shown.length > 1} onClick={() => pick(null)}>All lines</button>
        {categories.map((c) => (
          <button key={c.id} aria-pressed={line === c.id} onClick={() => pick(c.id)}>{c.short}</button>
        ))}
      </Filters>
      {shown.map((c) => (
        <section key={c.id} className="section line">
          <div className="wrap">
            <div className="banner"><img src={img(c.image)} alt="" decoding="async" /><div><h2>{c.name}</h2><p>{c.summary}</p></div></div>
            <div className="cards cards-3">
              {c.products.map((p) => (
                <article key={p.name} className="card tilt">
                  <figure>
                    <img src={img(p.image)} alt={p.name} loading="lazy" decoding="async" />
                    <button className="peek" onClick={() => quick(p, c.name)} aria-label={`Quick view: ${p.name}`}>Quick view</button>
                  </figure>
                  <h3>{p.name}</h3>
                  <p>{p.detail}</p>
                  <Link className="text-link" to={`/contact?product=${encodeURIComponent(p.name)}`}>Enquire about this</Link>
                </article>
              ))}
            </div>
          </div>
        </section>
      ))}
      <dialog
        ref={drawer}
        className="drawer"
        data-lenis-prevent
        onClose={() => { setItem(null); lenis?.start() }}
        onClick={(e) => e.target === drawer.current && drawer.current.close()}
      >
        {item && (
          <div>
            <button className="close" onClick={() => drawer.current.close()}>Close</button>
            <img src={img(item.image)} alt={item.name} />
            <h2>{item.name}</h2>
            <p>{item.detail}</p>
            <dl>
              <div><dt>Product line</dt><dd>{item.line}</dd></div>
            </dl>
            <Link className="btn btn-navy" to={`/contact?product=${encodeURIComponent(item.name)}`}><span>Enquire about this</span></Link>
          </div>
        )}
      </dialog>
    </div>
  )
}
