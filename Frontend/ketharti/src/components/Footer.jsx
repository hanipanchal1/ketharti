import { useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { company, categories } from '../data/site.js'
import { calm } from '../fx.js'
import { Brand } from './Mark.jsx'
import Wordmark from './Wordmark.jsx'
import FooterMark from './FooterMark.jsx'
import SocialLinks from './SocialLinks.jsx'

gsap.registerPlugin(ScrollTrigger)

export default function Footer() {
  const footRef = useRef(null)

  useLayoutEffect(() => {
    if (calm || !footRef.current) return
    const ctx = gsap.context(() => {
      gsap.from('.footer-word span', {
        yPercent: 35, opacity: 0, stagger: .045, duration: .75, ease: 'power3.out', clearProps: 'transform,opacity',
        scrollTrigger: { trigger: '.footer-word', start: 'top 95%', once: true },
      })
      gsap.from('.footer-emblem', {
        y: 24, opacity: 0, duration: .8, ease: 'power3.out', clearProps: 'transform,opacity',
        scrollTrigger: { trigger: '.footer-emblem', start: 'top 95%', once: true },
      })
    }, footRef)
    return () => ctx.revert()
  }, [])

  const onGlow = (e) => {
    if (e.pointerType !== 'mouse' || !footRef.current) return
    const r = footRef.current.getBoundingClientRect()
    footRef.current.style.setProperty('--gx', `${e.clientX - r.x}px`)
    footRef.current.style.setProperty('--gy', `${e.clientY - r.y}px`)
  }

  return (
    <footer ref={footRef} className="kv-chrome footer" onPointerMove={onGlow}>
      <div className="wrap footer-cta">
        <h2>Tell us what you need shipped.</h2>
        <Link to="/contact" className="btn btn-gold"><span>Request a quote</span></Link>
      </div>
      <div className="wrap footer-cols">
        <div>
          <Link to="/" className="footer-brand-link" aria-label={`${company.name}, home`}><Brand /></Link>
          <p>Born from Roots. Built for the World.</p>
        </div>
        <div>
          <h3>Products</h3>
          {categories.map((c) => <Link key={c.id} to={`/products?line=${c.id}`}>{c.name}</Link>)}
        </div>
        <div>
          <h3>Company</h3>
          <Link to="/about">About us</Link>
          <Link to="/gallery">Gallery</Link>
          <Link to="/certificates">Certificates</Link>
          <Link to="/contact">Contact us</Link>
        </div>
        <div>
          <h3>Reach us</h3>
          <a href={`mailto:${company.email}`}>{company.email}</a>
          <a href={`tel:${company.phone.replace(/\s/g, '')}`}>{company.phone}</a>
          <address>{company.address.map((l) => <span key={l}>{l}</span>)}</address>
          <SocialLinks variant="icons" heading="Follow us" />
        </div>
      </div>
      <div className="wrap footer-emblem">
        <FooterMark />
        <Wordmark />
      </div>
      <div className="wrap footer-base">
        <span>© {new Date().getFullYear()} {company.name} All rights reserved.</span>
        <span className="footer-credit">
          Crafted by{' '}
          <a href="https://www.kharsan.com/" target="_blank" rel="noopener noreferrer">
            Kharsan IT Solutions
          </a>
        </span>
      </div>
    </footer>
  )
}
