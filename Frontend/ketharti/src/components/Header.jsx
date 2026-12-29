import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Brand } from './Mark.jsx'
import { categories, company, img } from '../data/site.js'
import { lenis } from '../fx.js'

const links = [['/', 'Home'], ['/products', 'Products'], ['/gallery', 'Gallery'], ['/about', 'About'], ['/certificates', 'Certificates'], ['/contact', 'Contact us']]

export default function Header() {
  const [open, setOpen] = useState(false), [solid, setSolid] = useState(false), [pic, setPic] = useState('turmeric')
  const { pathname, search } = useLocation()
  const [prevLoc, setPrevLoc] = useState(`${pathname}${search}`)
  if (`${pathname}${search}` !== prevLoc) {
    setPrevLoc(`${pathname}${search}`)
    if (open) setOpen(false)
  }
  const menu = useRef(), ink = useRef(), [shut, setShut] = useState(false)
  useEffect(() => {
    // Step aside once the footer takes over the screen.
    const foot = document.querySelector('.footer')
    if (!foot) return
    const io = new IntersectionObserver(([e]) => document.body.classList.toggle('at-footer', e.isIntersecting), { rootMargin: '0px 0px -60% 0px' })
    io.observe(foot)
    return () => {
      io.disconnect()
      document.body.classList.remove('at-footer')
    }
  }, [])
  const glide = (el) => {
    if (!menu.current || !ink.current) return
    el ??= menu.current.querySelector(':scope > .active, .drop > .active')
    if (!el) {
      ink.current.style.width = '0px'
      return
    }
    const a = el.getBoundingClientRect(), b = menu.current.getBoundingClientRect()
    Object.assign(ink.current.style, { width: `${a.width}px`, transform: `translateX(${a.x - b.x}px)` })
  }
  useEffect(() => { glide(); document.fonts.ready.then(() => glide()); const r = () => glide(); addEventListener('resize', r); return () => removeEventListener('resize', r) }, [pathname])
  useEffect(() => { open ? lenis?.stop() : lenis?.start(); document.body.style.overflow = open ? 'hidden' : ''; return () => { document.body.style.overflow = '' } }, [open])
  useEffect(() => {
    const on = () => setSolid(scrollY > 30)
    on()
    addEventListener('scroll', on, { passive: true })
    return () => removeEventListener('scroll', on)
  }, [])
  return (
    <header className={`kv-chrome header${solid ? ' solid' : ''}${open ? ' open' : ''}`}>
      <div className="bar">
        <Link to="/" aria-label="Ketharti Ventures Pvt. Ltd., home"><Brand /></Link>
        <nav className="inline" ref={menu} onMouseOver={(e) => { const a = e.target.closest('a'); if (a && !a.closest('.mega')) glide(a) }} onMouseLeave={() => glide()}>
          <i className="ink" ref={ink} />
          {links.map(([to, label]) => to === '/products' ? (
            <div className={shut ? 'drop shut' : 'drop'} key={to} onMouseLeave={() => setShut(false)} onClick={() => { setShut(true); document.activeElement?.blur?.() }}>
              <NavLink to={to}>{label}</NavLink>
              <div className="mega">
                {categories.map((c) => <Link key={c.id} to={`/products?line=${c.id}`}><img src={img(c.image)} alt="" /><span>{c.name}</span></Link>)}
              </div>
            </div>
          ) : <NavLink key={to} to={to} end>{label}</NavLink>)}
        </nav>
        <Link to="/contact" className="btn btn-gold quote"><span>Request a quote</span></Link>
        <button className="burger" aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}><i /><i /></button>
      </div>
      <div className="overlay" inert={!open} data-lenis-prevent>
        <nav>
          {links.map(([to, label], i) => (
            <NavLink key={to} to={to} end style={{ '--i': i }} onMouseEnter={() => setPic(categories[i % categories.length].image)}>{label}</NavLink>
          ))}
          <a href={`mailto:${company.email}`} className="mail">{company.email}</a>
        </nav>
        <img src={img(pic)} alt="" />
      </div>
    </header>
  )
}
