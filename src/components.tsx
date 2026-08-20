import { FormEvent, ReactNode, useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { company } from './data'

export function Arrow() { return <span aria-hidden="true" className="arrow">↗</span> }

export function ContactButton({ children = 'Ota yhteyttä', className = '' }: { children?: ReactNode, className?: string }) {
  return <button className={`button ${className}`} onClick={() => window.dispatchEvent(new Event('open-contact'))}>{children} <Arrow /></button>
}

export function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  useEffect(() => { setOpen(false) }, [location.pathname])
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 28)
    update(); window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])
  const nav = <nav aria-label="Päänavigaatio"><NavLink to="/">Etusivu</NavLink><NavLink to="/palvelut">Palvelut</NavLink><NavLink to="/yhteystiedot">Yhteystiedot</NavLink></nav>
  return <header className={`site-header ${scrolled || location.pathname !== '/' ? 'is-solid' : ''}`}>
    <div className="header-inner">
      <Link className="brand" to="/" aria-label="BenMar Oy, etusivu">Ben<span>Mar</span><small>Oy</small></Link>
      <div className="desktop-nav">{nav}</div>
      <div className="header-action"><ContactButton /><button className="menu-toggle" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}><span>{open ? 'Sulje' : 'Valikko'}</span><i /><i /></button></div>
    </div>
    <div id="mobile-menu" className={`mobile-panel ${open ? 'is-open' : ''}`}>{nav}<ContactButton /></div>
  </header>
}

export function Footer() {
  return <footer className="footer"><div className="footer-main"><Link className="brand footer-brand" to="/">Ben<span>Mar</span><small>Oy</small></Link><p>Tilitoimisto Tampereella</p><div className="footer-links"><a href={`tel:${company.phoneHref}`}>{company.phone}</a><a href={`mailto:${company.email}`}>{company.email}</a></div><address>{company.street}<br />{company.postal}</address></div><div className="footer-bottom"><span>© {new Date().getFullYear()} BenMar Oy</span><span>Y-tunnus {company.businessId}</span></div><p className="disclaimer">Tämä on itsenäisesti laadittu verkkosivuluonnos, eikä se ole yrityksen virallinen verkkosivusto.</p></footer>
}

export function Reveal({ children, className = '' }: { children: ReactNode, className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const node = ref.current
    if (!node) return
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { node.classList.add('revealed'); observer.disconnect() } }, { threshold: .12 })
    observer.observe(node); return () => observer.disconnect()
  }, [])
  return <div ref={ref} className={`reveal ${className}`}>{children}</div>
}

const focusable = 'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'

export function ContactModal() {
  const [open, setOpen] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const dialog = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLElement | null>(null)
  const close = () => setOpen(false)
  useEffect(() => {
    const openModal = () => { trigger.current = document.activeElement as HTMLElement; setSubmitted(false); setErrors({}); setOpen(true) }
    window.addEventListener('open-contact', openModal); return () => window.removeEventListener('open-contact', openModal)
  }, [])
  useEffect(() => {
    if (!open) { trigger.current?.focus(); return }
    document.body.classList.add('modal-open')
    const first = dialog.current?.querySelector<HTMLElement>('input, textarea, button')
    const timer = window.setTimeout(() => first?.focus(), 80)
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close()
      if (event.key === 'Tab' && dialog.current) {
        const items = Array.from(dialog.current.querySelectorAll<HTMLElement>(focusable))
        if (!items.length) return
        const firstItem = items[0], lastItem = items.at(-1)!
        if (event.shiftKey && document.activeElement === firstItem) { event.preventDefault(); lastItem.focus() }
        if (!event.shiftKey && document.activeElement === lastItem) { event.preventDefault(); firstItem.focus() }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => { document.body.classList.remove('modal-open'); document.removeEventListener('keydown', onKey); window.clearTimeout(timer) }
  }, [open])
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const next: Record<string, string> = {}
    if (!data.get('name')) next.name = 'Kirjoita nimesi.'
    const email = String(data.get('email') || '')
    if (!email) next.email = 'Kirjoita sähköpostiosoitteesi.'
    else if (!/^\S+@\S+\.\S+$/.test(email)) next.email = 'Tarkista sähköpostiosoite.'
    if (!data.get('message')) next.message = 'Kirjoita viestisi.'
    setErrors(next)
    if (!Object.keys(next).length) setSubmitted(true)
  }
  if (!open) return null
  return <div className="modal-backdrop" role="presentation" onMouseDown={(e) => { if (e.target === e.currentTarget) close() }}><div className="contact-modal" ref={dialog} role="dialog" aria-modal="true" aria-labelledby="contact-title">
    <button className="modal-close" onClick={close} aria-label="Sulje yhteydenottolomake">×</button>
    {submitted ? <div className="success"><div className="check">✓</div><h2 id="contact-title">Yhteydenotto lähetetty</h2><p>Tämä on verkkosivuluonnoksen toimiva demoversio. Viestiä ei tallennettu tai välitetty eteenpäin.</p><button className="button button-dark" onClick={close}>Sulje <Arrow /></button></div> : <><h2 id="contact-title">Kerro, miten voimme olla avuksi.</h2><p className="modal-note">Yhteydenottolomake on tämän verkkosivuluonnoksen demo.</p><form noValidate onSubmit={submit}><div className="form-row"><Field label="Nimi" name="name" error={errors.name} autoComplete="name" /><Field label="Sähköposti" name="email" error={errors.email} type="email" autoComplete="email" /></div><div className="form-row"><Field label="Puhelinnumero" name="phone" type="tel" autoComplete="tel" /><Field label="Yritys" name="business" autoComplete="organization" /></div><Field label="Viesti" name="message" error={errors.message} multiline /><button className="button button-dark" type="submit">Lähetä yhteydenotto <Arrow /></button></form></>}
  </div></div>
}

function Field({ label, name, type = 'text', error, multiline = false, autoComplete }: { label: string, name: string, type?: string, error?: string, multiline?: boolean, autoComplete?: string }) {
  const id = `contact-${name}`
  return <label className={`field ${error ? 'has-error' : ''}`} htmlFor={id}><span>{label}{['name', 'email', 'message'].includes(name) && <b aria-hidden="true"> *</b>}</span>{multiline ? <textarea id={id} name={name} rows={4} aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : undefined} /> : <input id={id} name={name} type={type} autoComplete={autoComplete} inputMode={type === 'tel' ? 'tel' : type === 'email' ? 'email' : 'text'} aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : undefined} />}{error && <em id={`${id}-error`}>{error}</em>}</label>
}
