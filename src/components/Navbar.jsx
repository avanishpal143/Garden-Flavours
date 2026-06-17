import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const navLinks = [
  { label: 'Our Story',   href: '#chapter-2' },
  { label: 'The Garden',  href: '#chapter-3' },
  { label: 'Collection',  href: '#chapter-5' },
  { label: 'Experience',  href: '#chapter-6' },
  { label: 'Contact',     href: '#chapter-8' },
]

// Dark background sections — nav uses cream text
const DARK_IDS = ['chapter-1', 'jar-3d']

function scrollToId(id) {
  const el = document.querySelector(id)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}

export default function Navbar() {
  const navRef = useRef(null)
  const [hidden, setHidden]     = useState(false)
  const [isDark, setIsDark]     = useState(true)   // hero starts dark
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const lastY = useRef(0)

  // Hide on scroll-down, show on scroll-up
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 60)
      if (y < 80) {
        setHidden(false)
      } else {
        setHidden(y > lastY.current + 6)
      }
      lastY.current = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Detect which section is in view to toggle dark/light
  useEffect(() => {
    const darkEls = DARK_IDS.map(id => document.getElementById(id)).filter(Boolean)
    if (!darkEls.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        const anyDark = entries.some(e => e.isIntersecting)
        setIsDark(anyDark)
      },
      { threshold: 0.15 }
    )
    darkEls.forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  // Close menu on resize
  useEffect(() => {
    const onResize = () => { if (window.innerWidth > 768) setMenuOpen(false) }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const textColor   = isDark && !scrolled ? 'rgba(248,245,238,0.9)'  : 'var(--text)'
  const mutedColor  = isDark && !scrolled ? 'rgba(248,245,238,0.45)' : 'var(--text-muted)'
  const borderColor = isDark && !scrolled ? 'rgba(198,168,107,0.18)' : 'rgba(198,168,107,0.25)'

  return (
    <>
      <motion.header
        ref={navRef}
        animate={{ y: hidden && !menuOpen ? '-100%' : '0%' }}
        transition={{ duration: 0.45, ease: [0.4, 0, 0.2, 1] }}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 200,
          // Glass effect on scroll, transparent on hero
          background: scrolled
            ? 'rgba(248,245,238,0.88)'
            : isDark
              ? 'rgba(10,26,16,0.0)'
              : 'transparent',
          backdropFilter: scrolled ? 'blur(18px) saturate(1.4)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(18px) saturate(1.4)' : 'none',
          borderBottom: scrolled ? `1px solid ${borderColor}` : '1px solid transparent',
          transition: 'background 0.5s ease, border-color 0.5s ease, backdrop-filter 0.5s ease',
        }}
      >
        <div style={{
          maxWidth: '1440px',
          margin: '0 auto',
          padding: '0 clamp(20px, 5vw, 60px)',
          height: '68px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
          {/* ── Logo ── */}
          <motion.a
            href="#chapter-1"
            onClick={e => { e.preventDefault(); scrollToId('#chapter-1') }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              textDecoration: 'none',
              flexShrink: 0,
            }}
            whileHover={{ opacity: 0.8 }}
            transition={{ duration: 0.2 }}
          >
            <span style={{
              fontSize: '1.4rem',
              filter: 'drop-shadow(0 2px 8px rgba(0,0,0,0.3))',
            }}>🌿</span>
            <span style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '1.08rem',
              fontWeight: 400,
              letterSpacing: '0.14em',
              color: textColor,
              textTransform: 'uppercase',
              transition: 'color 0.5s ease',
            }}>
              Garden Flavours
            </span>
          </motion.a>

          {/* ── Desktop nav links ── */}
          <nav
            aria-label="Main navigation"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 'clamp(20px, 3vw, 40px)',
            }}
            className="desktop-nav"
          >
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={e => { e.preventDefault(); scrollToId(link.href) }}
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.78rem',
                  fontWeight: 400,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: mutedColor,
                  textDecoration: 'none',
                  position: 'relative',
                  paddingBottom: '3px',
                  transition: 'color 0.3s ease',
                }}
                onMouseEnter={e => { e.currentTarget.style.color = textColor }}
                onMouseLeave={e => { e.currentTarget.style.color = mutedColor }}
              >
                {link.label}
                {/* Underline */}
                <span style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  height: '1px',
                  background: 'var(--gold)',
                  transform: 'scaleX(0)',
                  transformOrigin: 'left',
                  transition: 'transform 0.3s ease',
                }}
                  className="nav-underline"
                />
              </a>
            ))}

            {/* CTA */}
            <motion.a
              href="#chapter-8"
              onClick={e => { e.preventDefault(); scrollToId('#chapter-8') }}
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.97 }}
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.72rem',
                fontWeight: 500,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: isDark && !scrolled ? 'var(--cream)' : 'var(--cream)',
                textDecoration: 'none',
                background: 'var(--green-primary)',
                padding: '9px 22px',
                border: 'none',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                transition: 'background 0.3s ease',
                position: 'relative',
                overflow: 'hidden',
              }}
              onMouseEnter={e => { e.currentTarget.style.background = 'var(--gold)' }}
              onMouseLeave={e => { e.currentTarget.style.background = 'var(--green-primary)' }}
            >
              Order Now
            </motion.a>
          </nav>

          {/* ── Mobile hamburger ── */}
          <button
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(v => !v)}
            style={{
              display: 'none',
              flexDirection: 'column',
              gap: '5px',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '4px',
              zIndex: 201,
            }}
            className="hamburger-btn"
          >
            {[0, 1, 2].map(i => (
              <motion.span
                key={i}
                animate={
                  menuOpen
                    ? i === 0 ? { rotate: 45, y: 7 }
                    : i === 1 ? { opacity: 0, scaleX: 0 }
                    : { rotate: -45, y: -7 }
                    : { rotate: 0, y: 0, opacity: 1, scaleX: 1 }
                }
                transition={{ duration: 0.25 }}
                style={{
                  display: 'block',
                  width: '22px',
                  height: '1.5px',
                  background: textColor,
                  transformOrigin: 'center',
                  transition: 'background 0.4s',
                }}
              />
            ))}
          </button>
        </div>
      </motion.header>

      {/* ── Mobile menu overlay ── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 190,
              background: 'rgba(248,245,238,0.97)',
              backdropFilter: 'blur(20px)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
            }}
          >
            {/* Logo in mobile menu */}
            <div style={{ position: 'absolute', top: '24px', left: '24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '1.3rem' }}>🌿</span>
              <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1rem', letterSpacing: '0.12em', color: 'var(--text)', textTransform: 'uppercase' }}>
                Garden Flavours
              </span>
            </div>

            {[...navLinks, { label: 'Order Now', href: '#chapter-8' }].map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                onClick={e => { e.preventDefault(); scrollToId(link.href); setMenuOpen(false) }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: 'clamp(2rem, 7vw, 3rem)',
                  fontWeight: 300,
                  color: i === navLinks.length ? 'var(--green-primary)' : 'var(--text)',
                  textDecoration: 'none',
                  letterSpacing: '0.04em',
                  lineHeight: 1.3,
                  fontStyle: i === navLinks.length ? 'italic' : 'normal',
                  padding: '6px 0',
                }}
                onMouseEnter={e => { e.currentTarget.style.color = 'var(--green-primary)' }}
                onMouseLeave={e => { e.currentTarget.style.color = i === navLinks.length ? 'var(--green-primary)' : 'var(--text)' }}
              >
                {link.label}
              </motion.a>
            ))}

            <div style={{ position: 'absolute', bottom: '32px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
              <span className="gold-line" style={{ display: 'block' }} />
              <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.72rem', color: 'var(--text-muted)', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
                Ludhiana, Punjab
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Inline responsive styles */}
      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .hamburger-btn { display: flex !important; }
        }
        a:hover .nav-underline { transform: scaleX(1) !important; }
      `}</style>
    </>
  )
}
