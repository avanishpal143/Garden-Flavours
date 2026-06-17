import { useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const footerLinks = {
  'Our Products': [
    { label: 'Traditional Pickles', href: '#chapter-5' },
    { label: 'Signature Chutneys', href: '#chapter-5' },
    { label: 'Homemade Condiments', href: '#chapter-5' },
    { label: 'Seasonal Specialties', href: '#chapter-5' },
    { label: 'Gift Packs', href: '#chapter-8' },
  ],
  'Our Story': [
    { label: 'The Memory', href: '#chapter-1' },
    { label: 'The Garden', href: '#chapter-3' },
    { label: 'The Craft', href: '#chapter-4' },
    { label: 'The Experience', href: '#chapter-6' },
    { label: 'Family Table', href: '#chapter-7' },
  ],
  'Connect': [
    { label: 'Contact Us', href: '#chapter-8' },
    { label: 'Order Now', href: '#chapter-8' },
    { label: 'Bulk Orders', href: '#chapter-8' },
    { label: 'FAQ', href: '#faq' },
  ],
}

function scrollToId(href) {
  const el = document.querySelector(href)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}

// SVG social icons
const SocialIcon = ({ name }) => {
  const paths = {
    instagram: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
      </svg>
    ),
    facebook: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
    whatsapp: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      </svg>
    ),
  }
  return paths[name] || null
}

export default function Footer() {
  const footerRef = useRef(null)
  const topRef    = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Stagger column reveals
      const cols = footerRef.current?.querySelectorAll('.footer-col')
      if (cols?.length) {
        gsap.fromTo(cols,
          { opacity: 0, y: 28 },
          {
            opacity: 1, y: 0,
            duration: 0.9,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: { trigger: footerRef.current, start: 'top 88%', once: true },
          }
        )
      }
    }, footerRef)
    return () => ctx.revert()
  }, [])

  return (
    <footer
      ref={footerRef}
      style={{
        background: 'linear-gradient(165deg, #0a1a10 0%, #0d2218 55%, #091510 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Radial glow */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: `
          radial-gradient(ellipse 70% 60% at 20% 80%, rgba(15,107,67,0.14) 0%, transparent 65%),
          radial-gradient(ellipse 50% 50% at 85% 20%, rgba(198,168,107,0.07) 0%, transparent 55%)
        `,
        pointerEvents: 'none',
      }} />

      {/* Top statement band */}
      <div
        ref={topRef}
        style={{
          borderBottom: '1px solid rgba(198,168,107,0.1)',
          padding: 'clamp(56px, 9vw, 100px) clamp(24px, 6vw, 80px)',
          position: 'relative',
          zIndex: 1,
        }}
      >
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 360px), 1fr))',
          gap: 'clamp(36px, 5vw, 64px)',
          alignItems: 'center',
        }}>
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Logo */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '28px' }}>
              <span style={{ fontSize: '2rem', filter: 'drop-shadow(0 4px 12px rgba(0,0,0,0.4))' }}>🌿</span>
              <div>
                <div style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.3rem',
                  fontWeight: 400,
                  letterSpacing: '0.14em',
                  color: 'var(--cream)',
                  textTransform: 'uppercase',
                  lineHeight: 1.1,
                }}>
                  Garden Flavours
                </div>
                <div style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.62rem',
                  fontWeight: 300,
                  letterSpacing: '0.2em',
                  color: 'rgba(198,168,107,0.6)',
                  textTransform: 'uppercase',
                  marginTop: '3px',
                }}>
                  Ludhiana, Punjab
                </div>
              </div>
            </div>

            <p style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(1.4rem, 3vw, 2rem)',
              fontWeight: 300,
              fontStyle: 'italic',
              color: 'rgba(248,245,238,0.75)',
              lineHeight: 1.4,
              maxWidth: '380px',
            }}>
              "Every jar is a story.<br />Every taste, a memory."
            </p>

            <span style={{
              display: 'block',
              width: '40px',
              height: '1px',
              background: 'rgba(198,168,107,0.6)',
              marginTop: '28px',
            }} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            <p style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '0.9rem',
              fontWeight: 300,
              color: 'rgba(248,245,238,0.45)',
              lineHeight: 1.9,
              maxWidth: '380px',
              marginBottom: '32px',
            }}>
              Handcrafted pickles, chutneys, and condiments made with
              time-tested recipes and genuine care. Bringing authentic
              flavours back to tables across India.
            </p>

            <motion.a
              href="#chapter-8"
              onClick={e => { e.preventDefault(); scrollToId('#chapter-8') }}
              whileHover={{ y: -1 }}
              className="cta-btn"
              style={{ display: 'inline-flex', textDecoration: 'none' }}
            >
              <span>Order Now</span>
              <span>→</span>
            </motion.a>
          </motion.div>
        </div>
      </div>

      {/* Main footer grid */}
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: 'clamp(48px, 7vw, 80px) clamp(24px, 6vw, 80px)',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 160px), 1fr))',
        gap: 'clamp(36px, 5vw, 56px)',
        position: 'relative',
        zIndex: 1,
        borderBottom: '1px solid rgba(198,168,107,0.08)',
      }}>
        {Object.entries(footerLinks).map(([section, links], si) => (
          <div
            key={section}
            className="footer-col"
            style={{ opacity: 0 }}
          >
            <h4 style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '0.65rem',
              fontWeight: 600,
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              color: 'rgba(198,168,107,0.7)',
              marginBottom: '20px',
            }}>
              {section}
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={e => { e.preventDefault(); scrollToId(link.href) }}
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: '0.84rem',
                      fontWeight: 300,
                      color: 'rgba(248,245,238,0.42)',
                      textDecoration: 'none',
                      transition: 'color 0.25s ease',
                      display: 'inline-block',
                    }}
                    onMouseEnter={e => { e.currentTarget.style.color = 'rgba(248,245,238,0.85)' }}
                    onMouseLeave={e => { e.currentTarget.style.color = 'rgba(248,245,238,0.42)' }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}

        {/* Contact column */}
        <div className="footer-col" style={{ opacity: 0 }}>
          <h4 style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '0.65rem',
            fontWeight: 600,
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
            color: 'rgba(198,168,107,0.7)',
            marginBottom: '20px',
          }}>
            Find Us
          </h4>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <div style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.62rem',
                fontWeight: 600,
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: 'rgba(198,168,107,0.5)',
                marginBottom: '5px',
              }}>
                Address
              </div>
              <p style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.8rem',
                fontWeight: 300,
                color: 'rgba(248,245,238,0.38)',
                lineHeight: 1.7,
              }}>
                5602/5A, Laxmi Nagar Street 6,<br />
                Jassian Road, Ludhiana,<br />
                Punjab 141001
              </p>
            </div>

            <div>
              <div style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.62rem',
                fontWeight: 600,
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: 'rgba(198,168,107,0.5)',
                marginBottom: '5px',
              }}>
                Email
              </div>
              <a
                href="mailto:poonam@gardenflavours.com"
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.8rem',
                  fontWeight: 300,
                  color: 'rgba(248,245,238,0.38)',
                  textDecoration: 'none',
                  transition: 'color 0.25s ease',
                  display: 'block',
                }}
                onMouseEnter={e => { e.currentTarget.style.color = 'rgba(198,168,107,0.8)' }}
                onMouseLeave={e => { e.currentTarget.style.color = 'rgba(248,245,238,0.38)' }}
              >
                poonam@gardenflavours.com
              </a>
            </div>

            {/* Social links */}
            <div style={{ marginTop: '8px' }}>
              <div style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.62rem',
                fontWeight: 600,
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: 'rgba(198,168,107,0.5)',
                marginBottom: '12px',
              }}>
                Social
              </div>
              <div style={{ display: 'flex', gap: '10px' }}>
                {[
                  { name: 'instagram', href: '#', label: 'Instagram' },
                  { name: 'facebook',  href: '#', label: 'Facebook' },
                  { name: 'whatsapp', href: 'https://wa.me/', label: 'WhatsApp' },
                ].map(s => (
                  <motion.a
                    key={s.name}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    whileHover={{ y: -2, color: 'rgba(198,168,107,0.9)' }}
                    style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '50%',
                      border: '1px solid rgba(198,168,107,0.18)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'rgba(248,245,238,0.35)',
                      transition: 'border-color 0.3s, color 0.3s, background 0.3s',
                      textDecoration: 'none',
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.borderColor = 'rgba(198,168,107,0.5)'
                      e.currentTarget.style.background  = 'rgba(198,168,107,0.08)'
                      e.currentTarget.style.color = 'rgba(198,168,107,0.9)'
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.borderColor = 'rgba(198,168,107,0.18)'
                      e.currentTarget.style.background  = 'transparent'
                      e.currentTarget.style.color = 'rgba(248,245,238,0.35)'
                    }}
                  >
                    <SocialIcon name={s.name} />
                  </motion.a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: 'clamp(20px, 3vw, 28px) clamp(24px, 6vw, 80px)',
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '12px',
        position: 'relative',
        zIndex: 1,
      }}>
        <p style={{
          fontFamily: 'var(--font-sans)',
          fontSize: '0.7rem',
          fontWeight: 300,
          color: 'rgba(248,245,238,0.22)',
          letterSpacing: '0.04em',
        }}>
          © {new Date().getFullYear()} Garden Flavours. All rights reserved.
        </p>

        <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
          {['Privacy Policy', 'Terms of Use'].map(link => (
            <a
              key={link}
              href="#"
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.68rem',
                fontWeight: 300,
                color: 'rgba(248,245,238,0.22)',
                textDecoration: 'none',
                transition: 'color 0.25s',
              }}
              onMouseEnter={e => { e.currentTarget.style.color = 'rgba(198,168,107,0.6)' }}
              onMouseLeave={e => { e.currentTarget.style.color = 'rgba(248,245,238,0.22)' }}
            >
              {link}
            </a>
          ))}
          <span style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '0.68rem',
            fontWeight: 300,
            color: 'rgba(248,245,238,0.2)',
          }}>
            Designed &amp; Developed by{' '}
            <a
              href="https://devlofox.com"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: 'rgba(198,168,107,0.55)',
                textDecoration: 'none',
                transition: 'color 0.25s',
              }}
              onMouseEnter={e => { e.currentTarget.style.color = 'rgba(198,168,107,0.9)' }}
              onMouseLeave={e => { e.currentTarget.style.color = 'rgba(198,168,107,0.55)' }}
            >
              Devlofox
            </a>
          </span>
        </div>
      </div>

      {/* Back to top */}
      <motion.button
        onClick={() => document.getElementById('chapter-1')?.scrollIntoView({ behavior: 'smooth' })}
        aria-label="Back to top"
        whileHover={{ y: -3 }}
        whileTap={{ scale: 0.95 }}
        style={{
          position: 'absolute',
          bottom: '32px',
          right: 'clamp(24px, 5vw, 60px)',
          width: '44px',
          height: '44px',
          borderRadius: '50%',
          border: '1px solid rgba(198,168,107,0.25)',
          background: 'rgba(198,168,107,0.08)',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 5,
          color: 'rgba(198,168,107,0.6)',
          transition: 'border-color 0.3s, background 0.3s',
        }}
        onMouseEnter={e => {
          e.currentTarget.style.borderColor = 'rgba(198,168,107,0.5)'
          e.currentTarget.style.background  = 'rgba(198,168,107,0.14)'
        }}
        onMouseLeave={e => {
          e.currentTarget.style.borderColor = 'rgba(198,168,107,0.25)'
          e.currentTarget.style.background  = 'rgba(198,168,107,0.08)'
        }}
      >
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path d="M7 12V2M2 7l5-5 5 5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </motion.button>
    </footer>
  )
}
